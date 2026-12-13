# Knowhow

[简体中文](README.md) · English

Knowhow is a curriculum knowledge base for Jenny, covering preschool through upper secondary school. The standalone Rust service includes knowledge points, prerequisite and cross-subject links, diagnostic questions, textbook references, and classroom activity guides. The learning interface supports browsing by subject, year, textbook edition, and unit. It saves diagnostic sessions in a local SQLite database.

## Current coverage

The catalog has 25,028 knowledge points and developmental goals, 134,772 diagnostic questions, and 36,740 links across 23 domains. Of those links, 6,171 connect different subjects. The nine priority subjects have 121 registered topic and volume placements still awaiting paired questions.

The latest update adds 16 within-subject links in science and 15 in senior high school politics. It also links the use of controlled observations in physics to weighing competing explanations in politics. [Science routes](content/standards/science.md#科学内部的复习路径) · [Senior high school politics routes](content/standards/politics.md#高中思想政治内部的复习路径)

All 8,992 cataloged points in the nine priority subjects have a link within their subject, and 4,328 also have a direct cross-subject link. The coverage ledger tracks the current catalog and remaining work across editions, volumes, and curriculum standards. A volume's page-anchored count includes registered knowledge points with both a foundational and a transfer question on the same source entry. Uncataloged curriculum and textbook material is reviewed against the originals. [Coverage ledger](content/standards/STATUS.md)

## Run locally

Install Rust and Cargo, then run these commands from the repository root.

```sh
cargo run --release --locked -- check
cargo run --release --locked -- coverage --enforce
cargo run --release --locked -- coverage --by-volume 数学
cargo run --release --locked -- serve knowhow.sqlite 8799
```

After starting the service, open the [local learning interface](http://127.0.0.1:8799/). The `check` command validates catalog entries, source references, questions, and prerequisite relationships. `coverage --enforce` checks the configured catalog targets and reports topics with no graph links. `coverage --by-volume` lists pending practice by registered edition and volume. Append a subject and year to narrow the list.

## Continue development

The repository stores [knowledge points, questions, and links](content/subjects), [curriculum references](content/standards), [textbook locations](content/textbooks), and [classroom activity guides](content/practice). Each textbook selector can specify the IDs of the foundational and transfer questions for its source entry. Activity guides indicate when a teacher should review work or observe performance. [Windows development handoff](handoff/windows/README.md)

Run format checks, tests, and Clippy before opening a pull request.

```sh
cargo fmt --check
cargo test --release --locked
cargo clippy --release --locked --all-targets -- -D warnings
```

## License

The original service, interface, and original resources distributed with the program are licensed under **AGPL-3.0-only**. The original questions, text, and audio may also be used independently under **CC BY-SA 4.0**. Earlier releases published under MIT remain available under that license. Linked curriculum standards and textbook materials are subject to their respective rights holders' terms. [AGPL license](LICENSE) · [Content license](content/LICENSE) · [Historical MIT license](LICENSE-MIT) · [Attribution](NOTICE.md)

The learning interface links to the corresponding source through `GET /source`. If you run a modified version as a network service, set `KNOWHOW_SOURCE_URL` to the complete source URL for the running version, such as a public commit link. [AGPL section 13](https://www.gnu.org/licenses/agpl-3.0.html#section13)
