"""V206 remains an unpaginated hourly series. Optionally verify the publisher files."""
import csv
from datetime import datetime, timedelta
from hashlib import file_digest, sha256
import json
import os
from pathlib import Path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / "handoff"
CACHE = os.getenv("R760_SCIENCE_EVIDENCE")
TIDE = json.loads((H / "R760/tide.json").read_bytes())
PRIOR = json.loads((H / "R755/tide.json").read_bytes())
MONTH, = json.loads((H / "R749/tides.json").read_bytes())
OBS = (H / "R753/tide.csv").read_bytes()
UTC = "%Y-%m-%dT%H:%M:%SZ"
START = datetime(2023, 6, 1)
HOUR = timedelta(hours=1)
HEADER = b"time,sea_level,station_name,record_id\nUTC,millimeters,,\n"


def project(samples):
    """Recreate the ERDDAP response, including its null marker and final LF."""
    return HEADER + "".join(
        f"{t:{UTC}},{value if value is not None else 'NaN'},Quarry Bay,3292\n"
        for t, value in samples
    ).encode("ascii")


class QuarryBay(unittest.TestCase):
    def test_original_and_extended_windows(self):
        for key in ("id", "topic", "source", "begin", "end", "count", "projection_sha256"):
            self.assertEqual(TIDE[key], PRIOR[key], key)
        self.assertEqual(TIDE["identity"], PRIOR["identity"] | {"jasl": "329B", "originator": "OHQUB"})
        self.assertEqual((TIDE["id"], TIDE["unit"], TIDE["count"]), ("V206", "millimeters", 13))
        self.assertIn("UTC 加 8 小时", TIDE["time"])
        ext = TIDE["extended"]
        self.assertEqual(ext["path"], "handoff/R753/tide.csv")
        self.assertEqual(OBS, (H / "R745/tides/quarry-bay.csv").read_bytes())
        self.assertEqual(sha256(OBS).hexdigest(), ext["sha256"])
        self.assertEqual(ext["sha256"], MONTH["hourly"]["prior"]["sha256"])
        rows = list(csv.reader(OBS.decode("ascii").splitlines()))[2:]
        self.assertEqual((len(rows), ext["count"]), (73, 73))
        samples = [(START + i * HOUR, int(r[1])) for i, r in enumerate(rows)]
        self.assertEqual(project(samples), OBS)
        self.assertEqual(sha256(project(samples[:13])).hexdigest(), TIDE["projection_sha256"])
        for window in (ext, TIDE):
            self.assertEqual(window["begin"], START.strftime(UTC))
            self.assertEqual(window["end"], samples[window["count"] - 1][0].strftime(UTC))
        _, archive, table, _, _ = TIDE["sources"]
        self.assertEqual(archive["member"], "i329b23.dat")
        self.assertRegex(archive["member_sha256"], r"^[0-9a-f]{64}$")
        for src, first, per_line in ((archive, 304, 12), (table, 327961, 1)):
            for key, size in (("lines", 13), ("extended_lines", 73)):
                end = first + (size - 1) // per_line
                self.assertEqual(src[key], [first, end])
                self.assertIn(f"{first}–{end}", src["locator"])

    def test_report_is_only_a_summary(self):
        self.assertEqual(TIDE["kind"], "data")
        self.assertIs(TIDE["counts_as_original"], False)
        *data, report = TIDE["sources"]
        for src in [TIDE, *data]:
            self.assertEqual((src["printed"], src["pdf"]), (None, None))
        for src, suffix in zip(data, ("data/rq.html#000329b", "rqds/pacific/hourly/h329b.zip",
                                      "data/csv/rqds/pacific/hourly/h329b.csv",
                                      "rqds/metadata_yaml/329Bmeta.yaml"), strict=True):
            self.assertEqual(src["url"], "https://uhslc.soest.hawaii.edu/" + suffix)
            self.assertRegex(src["sha256"], r"^[0-9a-f]{64}$")
        for key in ("url", "sha256", "printed", "pdf"):
            self.assertEqual(report[key], MONTH["monthly_observations"][key])
        self.assertEqual((report["printed"], report["pdf"]), (126, 126))
        for token in ("26(a)", "719", "8759", "香港时间", "海图基准面"):
            self.assertIn(token, report["locator"])
        for token in ("同源数据", "不列本题逐时读数", "不得将站零点直接视为海图基准面"):
            self.assertIn(token, TIDE["scope"])
        gap = TIDE["missing"]
        self.assertEqual((gap["dat"], gap["csv"]), (9999, -32767))
        self.assertEqual((gap["valid_june"], gap["valid_year"]), (719, 8759))
        self.assertEqual(gap["valid_june"], MONTH["monthly_observations"]["n_hourly"])
        missing = datetime.strptime(gap["utc"], UTC)
        self.assertGreater(missing, datetime.strptime(TIDE["extended"]["end"], UTC))
        self.assertEqual([(missing + 8 * HOUR).strftime("%Y-%m-%d %H:%M")],
                         MONTH["hourly"]["missing_hkt"])

    @unittest.skipUnless(CACHE, "set R760_SCIENCE_EVIDENCE to the R760 download directory")
    def test_local_station_archive(self):
        base = Path(CACHE) / "v206"
        names = ("rq", "h329b.zip", "h329b.csv", "m.yaml", "hko.pdf")
        for name, src in zip(names, TIDE["sources"], strict=True):
            with (base / name).open("rb") as f:
                self.assertEqual(file_digest(f, "sha256").hexdigest(), src["sha256"], name)
        _, archive, table, meta, _ = TIDE["sources"]
        listing = (base / "rq").read_text(encoding="utf-8").split('id="000329b"')[1].split("</tr>")[0]
        for value in ("Quarry Bay", archive["url"], table["url"], meta["url"]):
            self.assertIn(value, listing)
        metadata = (base / "m.yaml").read_text(encoding="utf-8")
        for value in ("JASL_Number: 329B", "Originator_Number: OHQUB", "Hong Kong Observatory",
                      "GMT (00-23 hours)", "one-minute average on the hour", "Units: millimeters",
                      "329A (North Point)"):
            self.assertIn(value, metadata)
        with ZipFile(base / "h329b.zip") as package:
            member = package.read(archive["member"])
        self.assertEqual(sha256(member).hexdigest(), archive["member_sha256"])
        lines = member.decode("ascii").splitlines()
        self.assertIn("329B Quarry Bay-B", lines[0])
        self.assertEqual(len(lines), 731)
        with (base / "h329b.csv").open(encoding="ascii", newline="") as f:
            year = [(n, tuple(map(int, row))) for n, row in enumerate(csv.reader(f), 1)
                    if row[0] == "2023" or row[:3] == ["2022", "12", "31"]]
        # The observatory's year starts eight hours before the UTC archive does.
        prior, year = year[:24], year[24:]
        hkt_start = [(datetime(y, m, d, h), v) for _, (y, m, d, h, v) in prior[-8:]]
        self.assertEqual([t for t, _ in hkt_start],
                         [datetime(2022, 12, 31, h) for h in range(16, 24)])
        self.assertEqual(len(year), 8760)
        samples, missing = [], TIDE["missing"]
        for i, (n, (y, m, d, h, value)) in enumerate(year):
            t = datetime(y, m, d, h)
            self.assertEqual(t, datetime(2023, 1, 1) + i * HOUR)
            line, offset = divmod(i, 12)
            if offset == 0:
                fields = lines[line + 1].split()
                self.assertEqual(len(fields), 15)
                self.assertEqual(fields[:3], ["329B", "Quar", f"{t:%Y%m%d}{1+h//12}"])
            dat = int(fields[3 + offset])
            if dat == missing["dat"] or value == missing["csv"]:
                self.assertEqual((dat, value), (missing["dat"], missing["csv"]))
                value = None
            self.assertEqual(dat if dat != missing["dat"] else None, value)
            samples.append((t, value))
            if t in (START, START + 12 * HOUR, START + 72 * HOUR):
                key = "extended_lines" if t == START + 72 * HOUR else "lines"
                col = 0 if t == START else 1
                self.assertEqual((line + 2, n), (archive[key][col], table[key][col]))
        self.assertEqual([t.strftime(UTC) for t, v in samples if v is None], [missing["utc"]])
        hkt_year = hkt_start + samples[:-8]
        self.assertEqual(sum(v not in (None, missing["csv"]) for _, v in hkt_year),
                         missing["valid_year"])
        june = [(t, v) for t, v in samples if (t + 8 * HOUR).month == 6]
        self.assertEqual(sum(v is not None for _, v in june), missing["valid_june"])
        self.assertEqual(sha256(project(june)).hexdigest(), MONTH["hourly"]["sha256"])
        self.assertEqual(project(june[8:81]), OBS)
        self.assertEqual(sha256(project(june[8:21])).hexdigest(), TIDE["projection_sha256"])


if __name__ == "__main__":
    unittest.main()
