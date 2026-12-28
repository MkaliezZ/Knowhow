"""Cross-check R684/R685 opening evidence without assigning new printed pages."""
import csv
import hashlib
import json
import os
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
EXAMPLES = {
    # Contents leaf, chapter leaf, catalog start, first section's printed page, PDF label.
    "dff90ad3": (4, 6, None, 2, "1"),
    "3a133cab": (4, 6, 1, 2, "3"),
    "72db80ff": (4, 6, 1, 2, "3"),
    "4c47b88f": (7, 9, 1, 3, None),
}


def label_runs(node):
    """Each decimal range uses the zero-based file index, prefix and initial number."""
    for item in node.get("/Kids", []):
        yield from label_runs(item.get_object())
    entries = node.get("/Nums", [])
    for start, ref in zip(entries[::2], entries[1::2], strict=True):
        style = ref.get_object()
        assert style["/S"] == "/D"
        yield [int(start), str(style.get("/P", "")), int(style.get("/St", 1))]


def verify_local(root, row):
    document = row["document"]
    for item in [document, *row["images"].values()]:
        with (root / item["file"]).open("rb") as stream:
            assert hashlib.file_digest(stream, "sha256").hexdigest() == item["sha256"], item["file"]
    try:
        import pypdf
        import pypdfium2 as pdfium
    except ImportError:
        return False
    path = root / document["file"]
    with path.open("rb") as stream:
        catalog = pypdf.PdfReader(stream).root_object
        node = catalog["/PageLabels"] if "/PageLabels" in catalog else {}
        assert list(label_runs(node)) == row["label_runs"]
    with pdfium.PdfDocument(path) as doc:
        assert len(doc) == document["pages"]
        for image in row["images"].values():
            assert (doc.get_page_label(image["pdf"] - 1) or None) == image["label"]
        chapter = []
        for link in doc.get_toc():
            if re.match(r"第[1一]章", "".join(link.get_title().split())) and link.get_dest():
                chapter.append(link.get_dest().get_index() + 1)
        expected = row["chapter_bookmark_pdf"]
        assert chapter == ([] if expected is None else [expected])
    return True


def table(name):
    with (HERE / name).open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def verify():
    rows = json.loads((HERE / "openings.json").read_bytes())
    previous = {r["book"]: r for r in json.loads((HERE.parent / "R684/review.json").read_bytes())
                if r["subject"] == "生物学" and r["printed"] is None}
    guide = (ROOT / "content/textbooks/biology-senior-chapter-openings.md").read_text()
    books = {r["教材编号"]: r for r in table("books.csv")}
    positions = {(r["教材编号"], int(r["文件页或图号"])): r for r in table("folios.csv")}
    assert len(rows) == 4 and {r["book"] for r in rows} == previous.keys()
    source = os.environ.get("R801_EVIDENCE")
    parsed = 0
    for r in rows:
        uid, images = r["book"], r["images"]
        old, book = previous[uid], books[uid]
        toc, leaf, first, section, label = EXAMPLES[uid[:8]]
        assert r["printed"] is None and r["catalog_start"] == first and r["section_start"] == section
        assert (r["edition"], r["volume"]) == (old["edition"], old["volume"])
        assert r["document"]["sha256"] == book["整册SHA-256"]
        assert r["document"]["url"] == book["整册地址"]
        assert r["document"]["pages"] == int(book["文件页数"])
        assert set(images) == {"cover", "imprint", "contents", "opening", "section"}
        for image in images.values():
            assert image["pdf"] == image["slide"]
            assert uid + ".t/" in image["url"] and image["url"].endswith(f"/image/{image['slide']}.jpg")
            assert re.fullmatch("[0-9a-f]{64}", image["sha256"])
        assert images["cover"]["url"] == old["first"] and images["cover"]["sha256"] == old["first_sha256"]
        opening = images["opening"]
        assert opening["pdf"] == old["slide"] == leaf and opening["label"] == label
        assert opening["url"] == old["reference"] and opening["sha256"] == old["sha256"]
        contents = images["contents"]
        assert contents["slide"] == toc and contents["url"] in guide
        assert f"{uid}-{toc}.jpg | `{contents['sha256']}`" in guide
        assert images["section"]["pdf"] == (11 if leaf == 9 else 7)
        if first is None:
            assert (uid, leaf) not in positions
        else:
            assert positions[uid, leaf]["书中页"] == str(first)
            assert positions[uid, leaf]["页码核查"] == "目录与邻页"
        if source:
            parsed += verify_local(Path(source), r)
    print("四册与 R684、R685 和 R801 现有登记一致，章首实印页号均留空。")
    if source:
        print("4 份整册与 20 张图片的 SHA-256 一致。")
        if parsed == 4:
            print("四册 PDF 页标签数字树、选页标签和第一章书签均通过复核。")
        else:
            print("缺少 pypdf 或 pypdfium2，未复核 PDF 标签及书签。")


if __name__ == "__main__":
    verify()
