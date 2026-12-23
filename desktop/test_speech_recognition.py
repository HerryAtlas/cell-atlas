import unittest

from speech_recognition import course_transcript, spoken_control_candidate


class WakeNameTest(unittest.TestCase):
    def test_fallback_transport_commands(self):
        for heard in ("打开会无运输时应把能量供应调到百分之八十在把钠离子梯度调到百分之五十讲讲结果",
                      "打开会无运输时因把能量供应调到百分之八十大把钠离子梯度调到百分之五十讲讲结果",
                      "打开会无运输时因把能量供应调到百分之八十在把钠离子梯度调到百分之五十讲讲结果"):
            self.assertEqual(spoken_control_candidate(heard),"打开跨膜运输实验把能量供应调到百分之八十再把钠离子梯度调到百分之五十讲讲结果")
        self.assertEqual(spoken_control_candidate("加入一只鸡在讲讲结果"), "加入抑制剂再讲讲结果")

    def test_abbreviations_require_matching_experiment_controls(self):
        for raw, expected in {
            '打开发实验吧可移动比例调到百分之四十': '打开FRAP实验把可移动比例调到百分之四十',
            '打开凡石烟把距离掉到五纳米': '打开FRET实验把距离调到五纳米',
            '打开发实验把距离调到五纳米': '打开发实验把距离调到五纳米',
        }.items():
            self.assertEqual(spoken_control_candidate(raw),expected)

    def test_compound_control_candidate(self):
        heard = "打开有丝分裂实验靶轻代染色体输射为六条再推经到后气"
        self.assertEqual(spoken_control_candidate(heard), "打开有丝分裂实验把亲代染色体数设为六条再推进到后期")
        heard = "打开有丝分裂实验吧清代染色提宿射为六条再推筋道后气"
        self.assertEqual(spoken_control_candidate(heard), "打开有丝分裂实验把亲代染色体数设为六条再推进到后期")

    def test_spoken_lab_navigation(self):
        for heard, expected in {
            "贾维斯打开有四分裂实验": "贾维斯打开有丝分裂实验",
            "我想做一个细胞膜括三实验": "我想做一个细胞膜扩散实验",
            "我想做一个细报模括三十验": "我想做一个细胞膜扩散实验",
            "打开深透实验": "打开渗透实验",
            "有四分裂是什么意思": "有四分裂是什么意思",
        }.items():
            with self.subTest(heard=heard):
                self.assertEqual(course_transcript(heard), expected)

    def test_misheard_address(self):
        cases = {
            "五为丝带我看看线粒体": "贾维斯带我看看线粒体",
            "古维斯": "贾维斯",
            "古维斯你在吗": "贾维斯你在吗",
            "你好，顾维斯帮我打开原核细胞": "你好，贾维斯帮我打开原核细胞",
        }
        for heard, expected in cases.items():
            with self.subTest(heard=heard):
                self.assertEqual(course_transcript(heard), expected)

    def test_preserve_mentions_and_unrelated_questions(self):
        for heard in ("五味子是什么", "五为丝是什么", "为什么维丝会断开",
                      "同学说五为丝带我看", "顾维斯是人名吗"):
            with self.subTest(heard=heard):
                self.assertEqual(course_transcript(heard), heard)
