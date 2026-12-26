"""Verify the archived Quarry Bay series and the classroom answer table."""
import argparse
import csv
from datetime import datetime, timedelta, timezone
from hashlib import sha256
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree

HERE = Path(__file__).resolve().parent
URL = (
    "https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?"
    "time,sea_level,station_name,record_id&record_id=3292"
    "&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-04T00%3A00%3A00Z"
)
DIGEST = "fa002cd50fc29808f9ccc312448cbac047da7169bd45d871a2e0d6cb5251947f"


def verify(data, lesson):
    # A Windows checkout can change the line endings of this text file.
    data = data.replace(b"\r\n", b"\n")
    if sha256(data).hexdigest() != DIGEST:
        raise ValueError("CSV differs from the archived UHSLC response")
    fields, units, *rows = csv.reader(data.decode("utf-8").splitlines())
    assert fields == ["time", "sea_level", "station_name", "record_id"]
    assert units == ["UTC", "millimeters", "", ""]
    start = datetime(2023, 6, 1, tzinfo=timezone.utc)
    hkt = timezone(timedelta(hours=8))
    assert len(rows) == 73
    levels = []
    for index, (stamp, level, name, record) in enumerate(rows):
        assert (name, record) == ("Quarry Bay", "3292")
        assert stamp == (start + timedelta(hours=index)).strftime("%Y-%m-%dT%H:%M:%SZ")
        levels.append(int(level))

    chart = ElementTree.parse(HERE / "levels.svg")
    # Hourly spacing is 12 pixels. One vertical pixel represents 10 mm.
    points = chart.find("{*}polyline").attrib["points"].split()
    assert [f"{p.get('cx')},{p.get('cy')}" for p in chart.findall(".//{*}circle")] == points
    assert [tuple(map(int, pair.split(","))) for pair in points] == [
        (68 + 12 * i, 300 - value / 10) for i, value in enumerate(levels)
    ]
    assert "](levels.svg)" in lesson
    peaks = [i for i in range(1, len(levels) - 1) if levels[i - 1] < levels[i] > levels[i + 1]]
    assert peaks == [11, 22, 37, 47, 62]
    assert max(levels) == levels[-1] == 2440
    expected = []
    for k, i in enumerate(peaks):
        local = (start + timedelta(hours=i)).astimezone(hkt)
        gap = i - peaks[k - 1] if k else "—"
        expected.append(
            f"| {local.month}月{local.day}日 {local:%H:%M} | {levels[i-1]} | "
            f"{levels[i]} | {levels[i+1]} | {gap} |"
        )
    assert URL in lesson
    assert [line for line in lesson.splitlines() if line.startswith("| 6月")] == expected


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true", help="also verify a new read of the source")
    args = parser.parse_args()
    lesson = (HERE / "README.md").read_text(encoding="utf-8")
    verify((HERE / "quarry-bay.csv").read_bytes(), lesson)
    if args.fetch:
        with urlopen(URL, timeout=30) as response:
            verify(response.read(), lesson)
    print("Quarry Bay 3292: 73 hourly observations, 5 interior highs, 4 intervals verified.")
