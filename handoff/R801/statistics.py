"""Validate the R801 statistics cross-readings, optionally against local originals."""
from decimal import Decimal
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def compact(text):
    return "".join(text.split())


def html_text(path):
    return compact(unescape(re.sub(r"<[^>]+>", "", path.read_text(encoding="utf-8"))))


def section(text):
    start = text.index("2024年，全国规模以上工业企业实现利润总额")
    end = "（GB/T4754-2017）。"
    return text[start:text.index(end, start) + len(end)]


def verify_registry(cpi, profit):
    index = {r["id"]: r for r in json.loads((HERE.parent / "R792/remaining.json").read_bytes())}
    data = json.loads((ROOT / "content/subjects/politics.json").read_bytes())
    topics = {r["id"]: r for r in data["topics"]}
    questions = {q["id"]: q for q in data["questions"]}
    for row, key, edition, grade in [(cpi, "V075", 1, 10), (profit, "V076", 4, 12)]:
        assert row["id"] == key and row["index"] == edition and row["grade"] == grade
        assert row["topic"] == index[key]["topic"]
        assert index[key]["reference"] == row.get("release", row["registered"])["url"]
        assert row["counts_as_original_page"] is False
        assert row["registered"]["printed"] is row["registered"]["pdf"] is None
        entry = topics[row["topic"]]["editions"][edition]
        assert entry["reference"] == row["registered"]["url"] and entry["grade"] == grade
        assert entry["diagnostic_questions"] == row["questions"]
        for qid in row["questions"]:
            assert qid in questions and qid.startswith(row["topic"] + ".")
    assert (cpi["parallel"]["printed"], cpi["parallel"]["pdf"]) == (1, 1)
    assert profit["parallel"]["printed"] is None and profit["parallel"]["pdf"] == 16
    weights = list(cpi["weights_percent"].values())
    assert weights == [29.5, 5.4, 22.1, 5.5, 14.3, 11.4, 8.9, 2.9]
    assert sum(Decimal(str(x)) for x in weights) == Decimal("100")
    example = questions[cpi["questions"][1]]["prompt"]
    food, supplies, first, second = map(Decimal, re.findall(r"(\d+)%", example))
    assert food + supplies == 100 and (food * first + supplies * second) / 100 == Decimal("3.2")
    c = profit["comparison"]
    assert c["total_row"] == [1377661.8, 2.1, 1173148.2, 2.5, 74310.5, -3.3]
    revenue, _, cost, _, total, _ = map(lambda v: Decimal(str(v)), c["total_row"])
    basic, transfer = [questions[qid]["prompt"] for qid in profit["questions"]]
    assert all(f"{abs(n)}%" in basic for n in c["total_row"][1::2])
    assert all(str(n) in transfer for n in [revenue, cost, total, c["margin_percent"]])
    assert revenue - cost != total
    assert round(total / revenue * 100, 2) == Decimal(str(c["margin_percent"])) == Decimal("5.39")
    for row, answers in [(cpi, ["前者明确采哪种商品", "上涨 3.2%"]),
                         (profit, ["营业成本增速高于营业收入", "利润总额除以营业收入"])]:
        for qid, answer in zip(row["questions"], answers, strict=True):
            q = questions[qid]
            assert answer in q["options"][q["correct"]]
    assert c["rows"] == [8, 8, 42] and (c["numbers"], c["footnote_cells"]) == (363, 1)


def verify_sheets(path, article, comparison):
    # The final three worksheets are hidden old templates, not 2024 observations.
    with ZipFile(path) as archive:
        workbook = ET.fromstring(archive.read("xl/workbook.xml"))
        sheets = workbook.find("{*}sheets")
        assert [s.get("name") for s in sheets if s.get("state", "visible") == "visible"] == [
            "附表1", "附表2", "附表3"]
        strings = ["".join(s.itertext()) for s in ET.fromstring(archive.read("xl/sharedStrings.xml"))]
        numbers = notes = 0
        for i, rows in enumerate(comparison["rows"], 1):
            xml = ET.fromstring(archive.read(f"xl/worksheets/sheet{i}.xml"))
            cells = {}
            for cell in xml.findall(".//{*}c"):
                value = cell.findtext("{*}v")
                cells[cell.get("r")] = strings[int(value)] if cell.get("t") == "s" else value
            heading = compact(cells["A1"])
            assert heading.startswith(f"表{i}2024年")
            table = article.split(heading, 1)[1].split(f"表{i+1}2024年" if i < 3 else "附注一、", 1)[0]
            cols = "BCDEFGHI" if i == 2 else "BCDEFG"
            for row in range(6, 6 + rows):
                values = [compact(cells[f"A{row}"])]
                for col in cols:
                    raw = cells[f"{col}{row}"]
                    if raw == "（注1）":
                        assert i == 3 and values[0] == "其他采矿业" and col == "G"
                        notes += 1
                        values.append(raw)
                    else:
                        numbers += 1
                        digits = 2 if i == 2 and col in "BCD" else 1
                        values.append(f"{Decimal(raw):.{digits}f}")
                if row == 6:
                    assert values[0] == "总计"
                    if i == 2:
                        assert float(values[1]) == comparison["margin_percent"]
                    else:
                        assert list(map(float, values[1:])) == comparison["total_row"]
                text = "".join(values)
                assert text in table, (i, row)
                table = table.split(text, 1)[1]
    assert (numbers, notes) == (comparison["numbers"], comparison["footnote_cells"])


def verify_sources(root, cpi, profit):
    def local(record):
        path = root / record["file"]
        assert sha256(path.read_bytes()).hexdigest() == record["sha256"], path
        return path

    original = html_text(local(cpi["registered"]))
    assert all(s in original for s in ["（三）代表规格品", "（六）权数设置"])
    news, reprint = cpi["parallel"], profit["parallel"]
    issue = local(cpi["issue"]).read_text(encoding="utf-8")
    assert f'./{Path(news["url"]).name}' in issue and cpi["issue"]["title"] + "_1版.pdf" in issue
    publication = local(profit["release"])
    assert f'./{Path(profit["registered"]["url"]).name}' in publication.read_text(encoding="utf-8")
    article = section(html_text(publication))
    assert article.count("点击下载：相关数据表") == 1
    article = article.replace("点击下载：相关数据表", "")
    c = profit["comparison"]
    assert len(article) == c["characters"] == 5028
    assert sha256(article.encode()).hexdigest() == c["text_sha256"]
    verify_sheets(local(profit["registered"]), article, c)
    front, digest = local(news), local(reprint)
    print("已核 6 份原件的摘要，网页与工作簿 3 张可见附表的 58 行相符。")
    try:
        import pypdfium2 as pdf
    except ImportError:
        print("未安装 pypdfium2，PDF 仅核文件摘要，跳过正文提取。")
        return
    with pdf.PdfDocument(front) as doc:
        assert len(doc) == news["pages"] == 1
        text = compact(doc[0].get_textpage().get_text_bounded())
        assert news["title"] in text and "第7992期" in text and "表CPI八大类及部分分类权数" in text
        values = [f"{v}%" for v in cpi["weights_percent"].values()]
        assert "、".join(values[:-1]) + "和" + values[-1] in text
        assert all(s in text for s in cpi["weights_percent"])
        assert "代表规格品" in text and "同比指数的权数将随之自动调整" in text
    with pdf.PdfDocument(digest) as doc:
        assert len(doc) == reprint["pages"] == 61
        cover = compact(doc[0].get_textpage().get_text_bounded())
        assert "每周行业要闻汇编（2025年第5期总第13期）" in cover
        pages = {}
        for n in range(13, 23):
            # PDFium returns the running institutional footer before the body.
            footer, *text = doc[n-1].get_textpage().get_text_bounded().splitlines()
            assert compact(footer).startswith("中国五矿化工进出口商会五金建材部")
            pages[n] = compact("".join(text))
        assert "三、" + profit["release"]["title"] in pages[13] and "（国家统计局）" in pages[22]
        for i in [1, 2, 3]:
            assert f"表{i}2024年" in pages[15+i] and "总计" in pages[15+i]
        assert "9.营业收入利润率=利润总额÷营业收入×100%" in pages[21]
        assert "增速均按可比口径计算" in pages[22]
        assert section("".join(pages.values())) == article
    print("已核报纸第 1 版和汇编 PDF 第 13–22 页，汇编与原稿的 5,028 个文本字符相同。")


def verify():
    cpi, profit = json.loads((HERE / "statistics.json").read_bytes())
    verify_registry(cpi, profit)
    print("V075、V076 原登记、四道题和计算结果一致，均保留原页待核。")
    if os.environ.get("R801_EVIDENCE"):
        verify_sources(Path(os.environ["R801_EVIDENCE"]), cpi, profit)


if __name__ == "__main__":
    verify()
