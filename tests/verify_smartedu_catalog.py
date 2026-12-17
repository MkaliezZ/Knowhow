"""Compare the pinned nine-subject inventory with four local SmartEdu catalog parts."""
import argparse
import csv
import json
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

VERSION = 493379552
INVENTORY = Path(__file__).resolve().parents[1] / "content/textbooks" / f"smartedu-core-{VERSION}.csv"


def match(books, resources):
    """Match by ID first. A shared label never proves two books have the same pages."""
    ids = {row[0] for row in books}
    if len(ids) != len(books) or not ids:
        raise ValueError("Duplicate or empty inventory")
    matched = {}
    for resource in resources:
        uid = resource["id"]
        if uid not in ids:
            continue
        if uid in matched:
            raise ValueError(f"Duplicate resource {uid}")
        matched[uid] = resource
    groups = Counter()
    results = []
    for uid, subject, stage, edition, grade, volume, title in books:
        record = matched.get(uid)
        if not record:
            raise ValueError(f"Missing resource {uid}")
        tags = {t.get("tag_name") or t.get("name") for t in record["tag_list"]}
        missing = {subject, stage, edition, grade, volume} - tags
        if missing or title != record["title"]:
            raise ValueError(f"Metadata mismatch {uid}: {sorted(missing)} / {record['title']}")
        providers = sorted(p["name"] for p in record["provider_list"] if p["name"])
        if not providers:
            raise ValueError(f"Missing provider {uid}")
        provider = "、".join(providers)
        group = subject, stage, edition, grade, volume, provider
        groups[group] += 1
        results.append((uid, group))
    return [(uid, *group, groups[group]) for uid, group in results]


def verify(directory, output):
    version = json.loads((directory / "data_version.json").read_bytes())
    parts = [Path(urlsplit(u).path).name for u in version["urls"].split(",")]
    if (version["module"] != "tch_material" or version["module_version"] != VERSION
            or sorted(parts) != [f"part_{n}.json" for n in range(100, 104)]):
        raise ValueError("Expected SmartEdu textbook catalog 493379552 and parts 100–103")
    with INVENTORY.open(encoding="utf-8-sig", newline="") as stream:
        header, *books = csv.reader(stream)
    if len(books) != 1050:
        raise ValueError("Expected 1,050 inventory entries")
    resources = (item for part in parts for item in json.loads((directory / part).read_bytes()))
    rows = match(books, resources)
    with output.open("x", encoding="utf-8-sig", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow([*header[:6], "平台提供单位", "同学科阶段版本年级册次及提供单位的编号数"])
        writer.writerows(rows)
    print(f"{len(rows)} matched, {sum(row[-1] > 1 for row in rows)} in multi-ID groups")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    verify(args.directory, args.output)
