"""Import classroom PDFs into the offline VoiceDock slide reader."""
import argparse
import json
import re
from pathlib import Path

import pypdfium2 as pdf

SOURCES = {
    2: ("第二章 生命的化学基础_v2(1).pdf", 102),
    3: ("第三章 细胞的结构与功能(1).pdf", 111),
    4: ("第四章 细胞的分裂与繁殖(1).pdf", 63),
    5: ("第五章 能量与代谢(1).pdf", 68),
    6: ("第六章 遗传与基因_v2(1).pdf", 135),
    11: ("第十一章 动物的结构与功能(1).pdf", 161),
}

# Bounds isolate scientific artwork. Page layout, headings and footers stay out of the reader.
FIGURES = {
    (2,17):(.65,.16,.985,.97), (2,47):(.065,.64,.96,.994),
    (2,64):(.16,.19,.81,.96), (2,91):(.16,.46,.84,.89),
    (3,23):(.56,.17,.87,.91), (3,57):(.21,.51,.74,.85),
    (3,82):(.36,.233,.765,.852), (3,98):(.273,.261,.60,.866),
    (4,18):(.462,.432,.835,.851), (4,27):(.064,.203,.731,.818),
    (5,64):(.34,.174,.784,.682),
    (6,30):(.126,.04,.635,.816), (6,43):(.508,.02,.758,.91),
    (6,65):(.283,.205,.72,.82), (6,98):(.648,.036,.932,.924),
}

def source_text(page):
    textpage = page.get_textpage()
    try:
        rows = [re.sub(r"[\x00-\x1f]+", "", line).strip() for line in textpage.get_text_bounded().splitlines()]
    finally:
        textpage.close()
    rows = [line for line in rows if line and line != "现代生命科学" and not line.isdecimal()]
    # Scanned diagrams usually expose a footer or isolated labels. Use the
    # edited lesson for these pages instead of presenting fragmentary text.
    if sum(len(re.findall(r"[\u4e00-\u9fff]", row)) for row in rows) < 45:
        return ""
    return "\n".join(rows)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Folder containing the original lecture PDFs")
    parser.add_argument("--chapter", type=int, choices=SOURCES, help="Update a single chapter")
    args = parser.parse_args()
    output = Path(__file__).parent / "classroom-text.js"
    prefix = "export const sourceText = "
    text = {}
    if args.chapter is not None and output.exists():
        text = json.loads(output.read_text(encoding="utf8").removeprefix(prefix).strip().removesuffix(";"))
    for chapter, (name, count) in SOURCES.items():
        if args.chapter is not None and chapter != args.chapter:
            continue
        doc = pdf.PdfDocument(args.source / name)
        try:
            if len(doc) != count:
                raise ValueError(f"{name}: expected {count} pages, found {len(doc)}")
            folder = Path(__file__).parent / "slides" / str(chapter)
            folder.mkdir(parents=True, exist_ok=True)
            text[str(chapter)] = []
            for i in range(count):
                page = doc[i]
                bitmap = page.render(scale=1680 / page.get_width())
                try:
                    tmp = folder / f"{i+1}.jpg.tmp"
                    image = bitmap.to_pil().convert("RGB")
                    image.save(tmp, "JPEG", quality=90, subsampling=0)
                    tmp.replace(folder / f"{i+1}.jpg")
                    bounds = FIGURES.get((chapter,i+1))
                    if bounds:
                        crop = tuple(round(v * (image.width if j%2==0 else image.height)) for j,v in enumerate(bounds))
                        image.crop(crop).save(folder / f"figure-{i+1}.jpg", quality=93, subsampling=0)
                    text[str(chapter)].append(source_text(page))
                finally:
                    bitmap.close()
                    page.close()
            print(f"{chapter}: {count} pages", flush=True)
        finally:
            doc.close()
    tmp = output.with_suffix(".js.tmp")
    tmp.write_text(prefix + json.dumps(text, ensure_ascii=False) + ";\n", encoding="utf8")
    tmp.replace(output)

if __name__ == "__main__":
    main()
