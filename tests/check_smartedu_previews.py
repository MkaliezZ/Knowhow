"""Audit pinned preview links without assuming the image ID is the catalog ID."""
import argparse
import csv
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from verify_smartedu_catalog import INVENTORY, VERSION, match

HANDOFF = INVENTORY.parents[2] / "handoff/R653"
IMAGE = re.compile(r"/assets(?:_document)?/([^/]+)\.t/zh-CN/\d+/transcode/image/([1-9]\d*)\.jpg$")


def preview_index(resources):
    index = {}
    exceptions = []
    for record in resources:
        uid = record["id"]
        previews = record["custom_properties"]["preview"]
        if not previews:
            raise ValueError(f"No previews for {uid}")
        for label, url in previews.items():
            parsed = urlsplit(url)
            image = IMAGE.search(parsed.path)
            if parsed.scheme != "https" or not image or label != "Slide" + image[2]:
                raise ValueError(f"Invalid preview for {uid} / {label}")
            n = int(image[2])
            if (uid, n) in index:
                raise ValueError(f"Duplicate slide {uid} / {n}")
            index[uid, n] = url
            if image[1] != uid:
                exceptions.append((uid, n, image[1], url))
    return index, sorted(exceptions)


def check_pages(index, pages):
    for row in pages:
        for key, prefix in (("book", ""), ("comparison", "comparison_")):
            uid, n = row[key], row[prefix + "slide"]
            if index.get((uid, n)) != row[prefix + "reference"]:
                raise ValueError(f"Catalog mismatch for {uid} / {n}")


def main(directory, output):
    with INVENTORY.open(encoding="utf-8-sig", newline="") as f:
        _, *books = csv.reader(f)
    ids = {r[0] for r in books}
    version = json.loads((directory / "data_version.json").read_bytes())
    if version["module"] != "tch_material" or version["module_version"] != VERSION or len(ids) != 1050:
        raise ValueError("Unexpected catalog version or size")
    records = [r for n in range(100, 104)
               for r in json.loads((directory / f"part_{n}.json").read_bytes()) if r["id"] in ids]
    match(books, records)
    index, exceptions = preview_index(records)
    pages = json.loads((HANDOFF / "english-comparison.json").read_bytes())
    check_pages(index, pages)
    if output:
        with output.open("x", encoding="utf-8-sig", newline="") as f:
            writer = csv.writer(f, lineterminator="\n")
            writer.writerow(["目录编号", "平台图序", "图片资源编号", "目录所列图片链接"])
            writer.writerows(exceptions)
    else:
        with (HANDOFF / "preview-exceptions.csv").open(encoding="utf-8-sig", newline="") as f:
            _, *saved = csv.reader(f)
        if saved != [[uid, str(n), image, url] for uid, n, image, url in exceptions]:
            raise ValueError("Preview exceptions differ from the handoff")
    print(f"{len(index)} previews, {len(exceptions)} exceptions in "
          f"{len({x[0] for x in exceptions})} books, {len(pages)} English pairs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    main(args.directory, args.output)
