"""Audit pinned preview links without assuming the image ID is the catalog ID."""
import argparse
import csv
import hashlib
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


def main(directory, output, math_images=None, english_images=None):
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
    math = json.loads((HANDOFF.parent / "R655/pages.json").read_bytes())
    candidates = json.loads((HANDOFF.parent / "R655/grade2-candidates.json").read_bytes())
    for row in math + candidates:
        uid = row["book"]
        for slide, field in [(1, "cover"), (row["slide"], "reference")]:
            if index.get((uid, slide)) != row[field]:
                raise ValueError(f"Catalog mismatch for {uid} / {slide}")
            if math_images is not None:
                image = math_images / f"{uid}-{slide}.jpg"
                key = "cover_sha256" if field == "cover" else "sha256"
                if hashlib.sha256(image.read_bytes()).hexdigest() != row[key]:
                    raise ValueError(f"Image digest mismatch for {uid} / {slide}")
    english = json.loads((HANDOFF.parent / "R656/pages.json").read_bytes())
    english = [page for page in english if page["standard"] == "en-comp-2025"]
    for row in english:
        for uid, slide, field, key in [
            (row["book"], 1, "cover", "cover_sha256"),
            (row["book"], row["slide"], "reference", "sha256"),
            (row["comparison"], row["slide"], "comparison_reference", "comparison_sha256"),
        ]:
            catalog_url = index.get((uid, slide))
            if not catalog_url:
                raise ValueError(f"Missing English catalog entry for {uid} / {slide}")
            if catalog_url != row[field]:
                # Two older references use another CDN host. Match the complete
                # resource path and verify the stored copy separately when supplied.
                hosts = {f"r{i}-ndr.ykt.cbern.com.cn" for i in (1, 2, 3)}
                stored, listed = urlsplit(row[field]), urlsplit(catalog_url)
                if (field != "comparison_reference" or stored.netloc not in hosts
                        or listed.netloc not in hosts
                        or stored._replace(netloc=listed.netloc) != listed):
                    raise ValueError(f"English catalog mismatch for {uid} / {slide}")
                if english_images is not None:
                    original = english_images / f"{uid}-{slide}-stored.jpg"
                    if hashlib.sha256(original.read_bytes()).hexdigest() != row[key]:
                        raise ValueError(f"Stored image mismatch for {uid} / {slide}")
            if english_images is not None:
                image = english_images / f"{uid}-{slide}.jpg"
                if hashlib.sha256(image.read_bytes()).hexdigest() != row[key]:
                    raise ValueError(f"Image digest mismatch for {uid} / {slide}")
    grade3 = json.loads((HANDOFF.parent / "R657/pages.json").read_bytes())
    for row in grade3:
        uid = row["book"]
        for slide, field in [(1, "cover"), (row["slide"], "reference")]:
            if index.get((uid, slide)) != row[field]:
                raise ValueError(f"Grade 3 catalog mismatch for {uid} / {slide}")
    reviewed = json.loads((HANDOFF.parent / "R658/review.json").read_bytes())
    for row in reviewed:
        uid = row["book"]
        for slide, field in [(row["first_slide"], "first"), (row["slide"], "reference")]:
            if index.get((uid, slide)) != row[field]:
                raise ValueError(f"R658 catalog mismatch for {uid} / {slide}")
    matched = json.loads((HANDOFF.parent / "R660/pages.json").read_bytes())
    for row in matched:
        uid = row["book"]
        if index.get((uid, row["slide"])) != row["reference"]:
            raise ValueError(f"R660 activity mismatch for {uid}")
    grade45 = [row for name in ("pages.json", "english-review.json")
               for row in json.loads((HANDOFF.parent / "R661" / name).read_bytes())]
    for row in grade45:
        uid = row["book"]
        for slide, field in [(row["first_slide"], "first"), (row["slide"], "reference")]:
            if index.get((uid, slide)) != row[field]:
                raise ValueError(f"R661 catalog mismatch for {uid} / {slide}")
    reviewed_counts = []
    for batch in ("R663", "R666", "R669", "R672", "R675", "R679", "R682", "R684"):
        pending = json.loads((HANDOFF.parent / batch / "review.json").read_bytes())
        for row in pending:
            uid = row["book"]
            for slide, field in [(row["first_slide"], "first"), (row["slide"], "reference")]:
                if index.get((uid, slide)) != row[field]:
                    raise ValueError(f"{batch} catalog mismatch for {uid} / {slide}")
        reviewed_counts.append(f"{len(pending)} {batch} preview pairs")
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
          f"{len({x[0] for x in exceptions})} books, {len(pages)} English pairs, "
          f"{len(math)} math covers and pages, {len(candidates)} candidates, "
          f"{len(english)} additional English pairs, {len(grade3)} grade 3 covers and pages, "
          f"{len(reviewed)} R658 preview pairs, {len(matched)} R660 activities, "
          f"{len(grade45)} R661 preview pairs, " + ", ".join(reviewed_counts))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--math-images", type=Path,
                        help="Verify R655 covers and pages saved as <catalog-id>-<slide>.jpg")
    parser.add_argument("--english-images", type=Path,
                        help="Verify R656 English images saved as <catalog-id>-<slide>.jpg")
    args = parser.parse_args()
    main(args.directory, args.output, args.math_images, args.english_images)
