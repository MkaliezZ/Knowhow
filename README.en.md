# Knowhow

[简体中文](README.md) · English · [Changelog](CHANGELOG.en.md)

Knowhow is an offline study app in Chinese for grades 1–9. Find a topic by grade and subject, explore it with an interactive model, then try a question and apply the idea to a new situation.

**[Download R901 for offline study (development build, 23 subjects, 92 MB)](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R901/Knowhow-R901.zip)** · [Study guide](handoff/R901/README.md) · [SHA-256](handoff/R901/SHA256SUMS.txt) · [Latest release R744 (math and English)](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

How much of a globe can you see from one spot? Move the camera to find the horizon. Then rearrange a radar chart and see how its shape changes even when the scores stay the same.

<p align="center">
  <a href="docs/screenshots/horizon-tangent-globe.png"><img src="docs/screenshots/horizon-tangent-globe.png" alt="Finding the horizon" width="380"></a>
  <a href="docs/screenshots/radar-axis-order.png"><img src="docs/screenshots/radar-axis-order.png" alt="Reordering a radar chart" width="380"></a>
</p>

[Clouds and rain](docs/screenshots/cloud-curtain-observations.png) · [A polar section](docs/screenshots/south-polar-section.png) · [Watersheds](docs/screenshots/parallel-valley-raindrop.png) · [Album timing](docs/screenshots/album-overlap-seconds.png) · [Save a copy](docs/screenshots/bird-file-copy.png) · [Two alarms](docs/screenshots/timer-and-alarm.png) · [Shadows](docs/screenshots/shadow-story.png) · [A postcard](docs/screenshots/postcard-scene.png)

<details>
<summary>More activity screenshots</summary>

[Pinhole](docs/screenshots/pinhole-screen.png) · [Pump](docs/screenshots/piston-valves.png) · [Coasting cart](docs/screenshots/coast-comparison.png) · [Restore a circle](docs/screenshots/repair-circle.png) · [Word order](docs/screenshots/prefer-choices.png) · [English story](docs/screenshots/twin-story.png) · [Two ridges](docs/screenshots/ridge-clearance.png) · [River section](docs/screenshots/stream-section.png) · [Skin glands](docs/screenshots/gland-route.png) · [Moonlight](docs/screenshots/lunar-light.png) · [Listening](docs/screenshots/tree-arrows.png) · [Carbon](docs/screenshots/carbon-bonds.png) · [Square](docs/screenshots/square-proof.png) · [Piston](docs/screenshots/piston-stroke.png) · [Frog](docs/screenshots/frog-extension.png) · [Slide to compare](docs/screenshots/latitude-curtain.png) · [Terrain](docs/screenshots/xinjiang-slice.png) · [Prism](docs/screenshots/prism-bench.png) · [Pulley](docs/screenshots/supporting-strands.png) · [Open a cell](docs/screenshots/leaf-window.png) · [Lens](docs/screenshots/ray-junction.png) · [Mountain sightlines](docs/screenshots/ridge-sightline.png) · [Sailboat](docs/screenshots/sail-horizon.png) · [Infrared radiation](docs/screenshots/infrared-paths.png) · [Organs and cells](docs/screenshots/immune-scope.png) · [Calendar](docs/screenshots/intercalary-month.png)

[Triangle rotation](docs/screenshots/triangle-turn.png) · [Two reflections](docs/screenshots/double-mirror.png) · [English clues](docs/screenshots/clue-caps.png) · [Compare columns](docs/screenshots/reading-gap.png) · [Snail path](docs/screenshots/snail-trace.png)

[Satellite orbit](docs/screenshots/ellipse-velocity.png) · [Pollen](docs/screenshots/pollen-flight.png) · [Electric motor](docs/screenshots/motor-spin.png) · [English conversation](docs/screenshots/reply-orbit.png)

[Open a cell](docs/screenshots/cell-cutaway.png) · [Inside a flower](docs/screenshots/flower-ovules.png) · [Plate collision](docs/screenshots/plates-push.png) · [Current](docs/screenshots/voltage-ratio.png) · [Circuit diagram](docs/screenshots/flashlight-wiring.png)

[Ridge visibility](docs/screenshots/line-of-sight.png) · [Earth’s axis](docs/screenshots/tilt-orbit.png) · [English captions](docs/screenshots/moon-caption.png) · [Source comparison](docs/screenshots/archive.png) · [Ballot rules](docs/screenshots/vote.png)

[All 96 new screenshots and activities](handoff/R901/README.md) · [Previous activities](CHANGELOG.en.md)

</details>

**Custom activities.** On supported topics, open 定制互动 → 离线编排对照. Record two to four settings, changing one control at a time. Save and import the JSON offline. Use 编排教具 to choose an available lesson, shared or previous model. Imports check the model and its controls. For optional AI generation, run `python3 coach.py` and configure your own API. [Instructions](handoff/R854/README.md#定制互动) · [Coverage by card](handoff/R901/interaction-coverage.csv) · [By grade and subject](handoff/R901/grade-coverage.csv)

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
