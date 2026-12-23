"""Offline Chinese speech recognition for the Cell Atlas desktop microphone."""
from functools import lru_cache
import json
import logging
import os
from pathlib import Path
import re
import threading

from vosk import KaldiRecognizer, Model, SetLogLevel

HERE = Path(__file__).resolve().parent
MODEL_DIR = Path(os.environ.get("LOCALAPPDATA") or Path.home()) / "CellAtlasVoiceModels" / "sensevoice-2024-07-17"
_init_lock = threading.Lock()
_decode_lock = threading.Lock()
_engine = None
# Only model names in an explicit navigation/teaching slot are eligible for
# phonetic normalization. Keep free questions, numbers and negation intact.
TERMS = ("原核细胞", "真核细胞", "线粒体", "叶绿体", "细胞核", "核糖体", "细胞膜",
         "细胞质膜", "细胞骨架", "内膜系统", "跨膜运输", "内质网", "溶酶体",
         "高尔基体", "细胞培养", "电子显微镜", "光学显微镜", "差速离心")
LAB_NAMES = ("有丝分裂", "显微镜观察", "细胞膜扩散", "膜扩散", "被动扩散", "渗透", "荧光能量转移", "荧光漂白恢复", "跨膜运输")
LAB_COMMAND = re.compile(
    r"(?P<prefix>.*?(?:打开|进入|看看|切到|切换到|做|体验|试试)(?:一下|一个|一项)?)"
    r"(?P<name>[\u4e00-\u9fff]{2,9}?)(?P<suffix>(?:实验|试验)?(?:吧|好吗)?[。！？.!?]?)$"
)
SLOT = re.compile(r"(打开|看一看|看看|看一下|看|换成|换到|切换到|切到|跳到|进入|讲讲|讲解|介绍)(?:一下)?([^，。！？,!?]{2,40})")
# A misheard name is an address only at the beginning of an utterance,
# alone or followed by a greeting or a request. Preserve names inside questions.
WAKE = re.compile(
    r"^(?P<greeting>(?:(?:你好|嗨|嘿|喂)[，,、！!\s]*)?)"
    r"(?:[贾佳嘉加甲假家古不顾][维威韦唯为][斯思丝四]|五为丝)"
    r"(?=[，,、。！？.!?\s]*(?:$|(?:你在吗|在吗|你好)[。！？.!?\s]*$|"
    r"[带代大]我|帮我|打开|我想|请|换成|切到|讲讲|详细讲|介绍))"
)

@lru_cache(maxsize=1)
def phonetic_names():
    try:
        from pypinyin import lazy_pinyin
    except ImportError:
        return {}, None
    names = {tuple(lazy_pinyin(term)): term for term in (*TERMS, *LAB_NAMES)}
    names.update({("zheng", "he", "xi", "bao"): "真核细胞",
                  ("ye", "li", "ti"): "叶绿体", ("he", "tang", "ting"): "核糖体"})
    return names, lazy_pinyin


@lru_cache(maxsize=1)
def command_vocabulary():
    _, pinyin = phonetic_names()
    if not pinyin:
        return {}, 0
    terms = (*LAB_NAMES, "显微镜观察实验", "有丝分裂实验", "细胞膜扩散实验",
             "物镜", "焦面偏移", "亲代染色体数", "染色体", "膜通透性", "通透性",
             "细胞外浓度", "外液浓度", "设为", "换成", "调到", "降到", "推进到",
             "前期", "中期", "后期", "末期", "调清楚", "帮我", "再帮我", "再把",
             "当前值", "对照", "微米", "实验", "打开", "可移动比例", "交换速度",
             "能量供应", "钠离子梯度", "抑制剂", "外液渗透浓度", "供体与受体距离",
             "纳米", "距离", "百分之", "讲讲结果", "加入", "取消", "外液浓度",
             "跨膜运输实验", "荧光漂白恢复实验", "荧光能量转移实验", "渗透实验")
    vocab = {command_sounds(pinyin(word)): word for word in terms}
    for heard, word in {"物金":"物镜", "清代染色提数":"亲代染色体数",
                        "通通姓":"通透性", "统投性":"通透性", "外焰浓度":"外液浓度",
                        "跨膜运输时应":"跨膜运输实验"}.items():
        vocab[command_sounds(pinyin(heard))] = word
    return vocab, max(map(len, vocab))

def command_sounds(syllables):
    # Common contrasts lost by ASR. The caller accepts only complete phrases
    # in the control vocabulary; the ordinary transcription stays available.
    return tuple(re.sub(r'^([scz])h', r'\1', s.removesuffix('g') if s.endswith('ing') else s)
                 for s in syllables)


def spoken_control_candidate(text):
    """Offer a second interpretation. Only the exact client command grammar may use it."""
    vocab, longest = command_vocabulary()
    if not vocab:
        return text
    _, pinyin = phonetic_names()
    def correct(match):
        chars = match[0]
        sounds = command_sounds(pinyin(chars))
        result = []
        i = 0
        while i < len(chars):
            for length in range(min(longest,len(chars)-i), 0, -1):
                replacement = vocab.get(tuple(sounds[i:i+length]))
                if replacement:
                    result.append(replacement)
                    i += length
                    break
            else:
                result.append(chars[i])
                i += 1
        return ''.join(result)
    candidate = re.sub(r'[\u4e00-\u9fff]+', correct, text)
    candidate = re.sub(r'(打开|进入|开)会无运输(?:时[因应]|实验)(?=把(?:能量供应|钠离子梯度))',
                       r'\1跨膜运输实验', candidate)
    candidate = re.sub(r'((?:加入|取消)抑制剂)在(?=讲讲结果)', r'\1再', candidate)
    candidate = re.sub(r'(?<=十)[大带在]把(?=钠离子梯度|能量供应)', '再把', candidate)
    # A spoken English acronym may survive only as a short Mandarin syllable.
    # Resolve it only when the named control independently identifies that lab.
    candidate = re.sub(r'(打开|进入)(?:发|法|弗拉普)实验(?=[，,吧把靶巴八]*(?:可移动比例|交换速度))',
                       r'\1FRAP实验', candidate)
    candidate = re.sub(r'(打开|进入)(?:凡|阀|弗雷特|弗瑞特)实验(?=[，,吧把靶巴八]*(?:距离|供体与受体距离))',
                       r'\1FRET实验', candidate)
    candidate = re.sub(r'[吧靶巴八](?=亲代染色体|染色体|焦面偏移|外液浓度|膜通透性|物镜|当前值|可移动比例|交换速度|钠离子梯度|能量供应|距离)', '把', candidate)
    candidate = re.sub(r'(调到|设为|换成)(?:时|石)(?=纳米)', r'\1十', candidate)
    return re.sub(r'(调到|设为|换成|降到)巴(?=再|[，。]|$)', r'\1八', candidate)

def course_transcript(text):
    text = WAKE.sub(r"\g<greeting>贾维斯", text.strip())
    text = re.sub(r"^(贾维斯[，, ]*)?[代大]我(?=看)", r"\1带我", text)
    names, pinyin = phonetic_names()
    if not pinyin:
        return text
    def term(word):
        if word in TERMS or word in LAB_NAMES:
            return word
        return names.get(tuple(pinyin(word)), word)
    lab = LAB_COMMAND.fullmatch(text)
    if lab:
        syllables = tuple(pinyin(lab['name']))
        suffix = lab['suffix'].replace('试验', '实验')
        # ASR can also misspell the spoken suffix shí yàn. Strip it only
        # if the remaining syllables identify an entire known lab name.
        if syllables[-2:] == ('shi', 'yan'):
            syllables = syllables[:-2]
            suffix = '实验' + suffix
        canonical = names.get(syllables)
        if canonical in LAB_NAMES:
            return lab['prefix'] + canonical + suffix
    def replace_slot(match):
        target = match[2]
        # Match the complete object, optionally a pair followed by a model suffix.
        parts = re.fullmatch(r"([\u4e00-\u9fff]{2,8}?)(?:(和|还是|或者)([\u4e00-\u9fff]{2,8}?))?((?:的)?(?:模型)?(?:吧|好吗)?)",target)
        if not parts:
            return match[0]
        start = match[0][:-len(target)]
        return start+term(parts[1])+(parts[2] or "")+(term(parts[3]) if parts[3] else "")+parts[4]
    return SLOT.sub(replace_slot,text)

def load_engine():
    global _engine
    with _init_lock:
        if _engine is not None:
            return _engine
        if (MODEL_DIR / "model.int8.onnx").is_file() and (MODEL_DIR / "tokens.txt").is_file():
            try:
                import numpy as np
                import sherpa_onnx
                recognizer = sherpa_onnx.OfflineRecognizer.from_sense_voice(
                    str(MODEL_DIR / "model.int8.onnx"), str(MODEL_DIR / "tokens.txt"),
                    language="zh", use_itn=False, num_threads=3)
                def decode(pcm):
                    samples = np.frombuffer(pcm,dtype="<i2").astype(np.float32) / 32768
                    peak = float(np.max(np.abs(samples)))
                    if peak < .0003:
                        return ""
                    samples *= min(32., .85/peak)
                    # Frame-aligned VAD leaves variable amounts of silence at either
                    # end. Give the decoder consistent context, including short words.
                    active = np.flatnonzero(np.abs(samples) > max(.0008, float(np.max(np.abs(samples))) * .004))
                    if not active.size:
                        return ""
                    samples = np.pad(samples[active[0]:active[-1]+1], (3200,4800))
                    stream = recognizer.create_stream()
                    stream.accept_waveform(16000,samples)
                    with _decode_lock:
                        recognizer.decode_stream(stream)
                    return stream.result.text.strip()
                _engine = decode
                return _engine
            except (ImportError, OSError, RuntimeError) as exc:
                logging.warning("SenseVoice unavailable, using Vosk: %s",type(exc).__name__)
        SetLogLevel(-1)
        model = Model(str(HERE / "vosk-model-small-cn-0.22"))
        def decode_vosk(pcm):
            recognizer = KaldiRecognizer(model,16000)
            parts = []
            for start in range(0,len(pcm),8000):
                if recognizer.AcceptWaveform(pcm[start:start+8000]):
                    parts.append(json.loads(recognizer.Result())["text"])
            parts.append(json.loads(recognizer.FinalResult())["text"])
            return "".join(parts).replace(" ","")
        _engine = decode_vosk
        return _engine

def transcribe(pcm):
    if len(pcm)<2 or len(pcm)%2:
        return ""
    return course_transcript(load_engine()(pcm))
