# Knowhow

[简体中文](README.md) · English · [Changelog](CHANGELOG.en.md)

Knowhow is an offline study app in Chinese for grades 1–9. Find a topic by grade and subject, explore it with an interactive model, then try a question and apply the idea to a new situation.

**[Download R853 for offline study (development build, 23 subjects, 75 MB)](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R853/Knowhow-R853.zip)** · [Study guide](handoff/R853/README.md) · [SHA-256](handoff/R853/SHA256SUMS.txt) · [Latest release R744 (math and English)](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

In **结构强度与稳定性**, open the beam activity (简支梁) and drag the center down. Which two marks move closer together? In **鱼的游泳与呼吸**, switch from propulsion to gill flow to follow the water.

<p align="center">
  <a href="docs/screenshots/beam.png"><img src="docs/screenshots/beam.png" alt="Change the curvature of a beam and compare the marks" width="380"></a>
  <a href="docs/screenshots/fish.png"><img src="docs/screenshots/fish.png" alt="Follow water from the mouth through the gills" width="380"></a>
</p>

[Self-righting toy](docs/screenshots/tumbler.png) · [Blood cells](docs/screenshots/blood.png) · [Local solar time](docs/screenshots/solar-noon.png) · [Along a stream](docs/screenshots/stream.png) · [Reflection](docs/screenshots/mirror.png) · [Microscope](docs/screenshots/microscope.png)

[Electron shells](docs/screenshots/atomic-shells.png) · [Relative position](docs/screenshots/reference.png) · [Source comparison](docs/screenshots/archive.png) · [English prepositions](docs/screenshots/prepositions.png) · [Blood flow](docs/screenshots/blood-flow.png)

[Block projections](docs/screenshots/projection.png) · [Seasons and daylight](docs/screenshots/seasons.png) · [Vote thresholds](docs/screenshots/vote.png) · [Ridge visibility](docs/screenshots/line-of-sight.png)

[Ohm’s law](docs/screenshots/circuit.png) · [Explore a cell](docs/screenshots/cell.png) · [Nucleus](docs/screenshots/nucleus.png) · [Listen](docs/screenshots/listening.png) · [Directions](docs/screenshots/picture.png) · [Atoms](docs/screenshots/particles.png) · [Historical evidence](docs/screenshots/timeline.png) · [Practice](docs/screenshots/practice.png)

**Optional custom activities.** Run `python3 coach.py` in the extracted folder, supply a compatible API endpoint, model and key, then open the local URL. Choose 定制互动 on a topic page to generate a scene. Save it as JSON for offline use. [Four examples](handoff/R849/examples/) work without an API. [Setup and limitations](handoff/R849/README.md#接入自己的模型) · [Interaction coverage by card](handoff/R853/interaction-coverage.csv)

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
