# Knowhow

[简体中文](README.md) · English · [Changelog](CHANGELOG.en.md)

Knowhow is an offline study app in Chinese for grades 1–9. Find a topic by grade and subject, explore it with an interactive model, then try a question and apply the idea to a new situation.

**[Download R854 for offline study (development build, 23 subjects, 75 MB)](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R854/Knowhow-R854.zip)** · [Study guide](handoff/R854/README.md) · [SHA-256](handoff/R854/SHA256SUMS.txt) · [Latest release R744 (math and English)](https://github.com/MkaliezZ/Knowhow/releases/latest)

Extract the entire ZIP and open `index.html` in a browser. Lessons, exercises, interactive tools and audio work offline. External textbook and curriculum links require internet access.

<details>
<summary>Math and English downloads · R744 release and R828 corrections</summary>

| Grades 1–9 | Browser workbook | Worksheets by grade |
| --- | --- | --- |
| R744 with offline audio | [Workbook](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-handoff-offline.zip) | [Worksheets](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-grades-1-9-offline.zip) |
| R744 with online audio | [Workbook](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-handoff.zip) | [Worksheets](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-grades-1-9.zip) |
| R828 corrections with online audio | [Workbook](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R828/Knowhow-R828-handoff.zip) | [Worksheets](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R828/Knowhow-R828-grades-1-9.zip) |

[R744 checksums](https://github.com/MkaliezZ/Knowhow/releases/download/R744/SHA256SUMS.txt) · [Grade 9 math correction Q21216](handoff/R744/README.md#q21216) · [Five questions corrected in R828](handoff/R828/README.md#r744-题包勘误)

</details>

## Preview

![Home screen with subject cards, search and interactive lessons](docs/screenshots/home.png)

Select the nucleus, inspect a section and rotate the cell to see which parts are hidden. In the generator, lift one brush and watch the circuit open.

<p align="center">
  <a href="docs/screenshots/cell-cutaway.png"><img src="docs/screenshots/cell-cutaway.png" alt="Inspect the nucleus" width="380"></a>
  <a href="docs/screenshots/brushes.png"><img src="docs/screenshots/brushes.png" alt="Lift a brush to break the circuit" width="380"></a>
</p>

[Rotate a cell](docs/screenshots/cell-rotation.png) · [Paramecium](docs/screenshots/ciliate.png) · [Airway](docs/screenshots/airway.png) · [Compass](docs/screenshots/compass.png) · [Hot springs](docs/screenshots/hot-spring.png) · [Monsoon](docs/screenshots/monsoon.png) · [Plan a comparison](docs/screenshots/guided-comparison.png) · [Beam](docs/screenshots/beam.png) · [Gill flow](docs/screenshots/fish.png)

[Self-righting toy](docs/screenshots/tumbler.png) · [Blood cells](docs/screenshots/blood.png) · [Local solar time](docs/screenshots/solar-noon.png) · [Along a stream](docs/screenshots/stream.png) · [Reflection](docs/screenshots/mirror.png) · [Microscope](docs/screenshots/microscope.png)

[Electron shells](docs/screenshots/atomic-shells.png) · [Relative position](docs/screenshots/reference.png) · [Source comparison](docs/screenshots/archive.png) · [English prepositions](docs/screenshots/prepositions.png) · [Blood flow](docs/screenshots/blood-flow.png)

[Block projections](docs/screenshots/projection.png) · [Seasons and daylight](docs/screenshots/seasons.png) · [Vote thresholds](docs/screenshots/vote.png) · [Ridge visibility](docs/screenshots/line-of-sight.png)

[Ohm’s law](docs/screenshots/circuit.png) · [Explore a cell](docs/screenshots/cell.png) · [Nucleus](docs/screenshots/nucleus.png) · [Listen](docs/screenshots/listening.png) · [Directions](docs/screenshots/picture.png) · [Atoms](docs/screenshots/particles.png) · [Historical evidence](docs/screenshots/timeline.png) · [Practice](docs/screenshots/practice.png)

**Custom activities.** On supported topics, open 定制互动 → 离线编排对照. Record two to four settings, changing one control at a time. Save and import the JSON offline. For optional AI generation, run `python3 coach.py` and configure your own API. [Instructions](handoff/R854/README.md#定制互动) · [Coverage by card](handoff/R854/interaction-coverage.csv)

## Data and development

The repository’s nine-subject graph contains **27,434 topics** and **157,048 diagnostic questions**. The study app groups related topics into lessons, so the home screen shows different counts.

[Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Previous downloads](CHANGELOG.en.md#development-and-handoff)

With Rust 1.85 or later and Cargo installed, run these commands from the repository root to start the local service.

```sh
cargo run --release --locked -- check
cargo run --release --locked -- serve knowhow.sqlite 8799
```

Open the [local study page](http://127.0.0.1:8799/). The service saves diagnostic records in `knowhow.sqlite`. See the [setup and API guide in Chinese](docs/usage.md). When contributing content, include sources, grades and question IDs and run `cargo test --release --locked`.

## License

The service, interface and original resources use [AGPL-3.0-only](LICENSE). See [NOTICE](NOTICE.md) for third-party terms and credits.
