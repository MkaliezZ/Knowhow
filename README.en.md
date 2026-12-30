# Knowhow

[简体中文](README.md) · English · [Changelog](CHANGELOG.en.md)

Knowhow is an offline study app in Chinese for grades 1–9. Find a topic by grade and subject, explore it with an interactive model, then try a question and apply the idea to a new situation.

**[Download R850 for offline study (development build, 23 subjects, 75 MB)](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R850/Knowhow-R850.zip)** · [Study guide](handoff/R850/README.md) · [SHA-256](handoff/R850/SHA256SUMS.txt) · [Latest release R744 (math and English)](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

The R850 reader keeps the R833 label in the sidebar. In 课标与原题, search for `physics.ohm-test-fixed-resistor` to close the switch and change the resistance. Search for `biology.cell-nucleus-function` to open the nucleus and drag across its cutaway.

<p align="center">
  <a href="docs/screenshots/circuit.png"><img src="docs/screenshots/circuit.png" alt="A closed circuit with 6 V across 12 Ω and a current of 0.500 A" width="380"></a>
  <a href="docs/screenshots/cell.png"><img src="docs/screenshots/cell.png" alt="A green leaf cell with seven selectable structures" width="380"></a>
</p>

[Inside the nucleus](docs/screenshots/nucleus.png) · [Ridge visibility](docs/screenshots/line-of-sight.png) · [Practice and feedback](docs/screenshots/practice.png)

[Listen to a clip](docs/screenshots/listening.png) · [Follow directions](docs/screenshots/picture.png) · [Track atoms](docs/screenshots/particles.png) · [Compare historical evidence](docs/screenshots/timeline.png)

**Optional custom activities.** Run `python3 coach.py` in the extracted folder, supply a compatible API endpoint, model and key, then open the local URL. Choose 定制互动 on a topic page to generate a scene. Save it as JSON for offline use. [Four examples](handoff/R849/examples/) work without an API. [Setup and limitations](handoff/R850/README.md) · [Interaction coverage by card](handoff/R850/interaction-coverage.csv)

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
