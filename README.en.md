# Knowhow

[简体中文](README.md) · English · [Changelog](CHANGELOG.en.md)

Knowhow is an offline study app in Chinese for grades 1–9. Find a topic by grade and subject, explore it with an interactive model, then try a question and apply the idea to a new situation.

**[Download R848 for offline study (development build, 23 subjects, 75 MB)](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R848/Knowhow-R848.zip)** · [Study guide](handoff/R848/README.md) · [SHA-256](handoff/R848/SHA256SUMS.txt) · [Latest release R744 (math and English)](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

The R848 home screen still displays the older R833 label in the sidebar.

Under 知识点教具 on the home screen, select 越过山脊看通视. Lower the ridge from 80 m to 50 m. Watch what happens to the line of sight. Answer the question, check the explanation and try the follow-up exercise.

<p align="center">
  <a href="docs/screenshots/line-of-sight.png"><img src="docs/screenshots/line-of-sight.png" alt="An 80 m ridge blocks the line of sight between two observers at 60 m" width="380"></a>
  <a href="docs/screenshots/practice.png"><img src="docs/screenshots/practice.png" alt="The practice question shows the correct answer, an explanation and a follow-up exercise" width="380"></a>
</p>

[Index of 24 tools](handoff/R848/tools.csv) · [Interactive examples](handoff/R848/interaction.md) · [Humanities lessons](handoff/R848/lessons.csv) · [New exercises](handoff/R848/practice.csv)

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
