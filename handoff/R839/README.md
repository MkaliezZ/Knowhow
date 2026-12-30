# R839 · 科学两项任务再核验

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R839/Knowhow-R839.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

[两项复核](review.csv) · [四道原题](questions.csv) · [逐题依据](evidence.md) · [原件与页码](sources.csv) · [暂缓一项](pending.csv) · [程序登记](../../content/standards/r839.json)

## 这次补了什么

本次只复核 [R838 暂缓的两项](../R838/pending.csv)。**仅补登六年级按已知规则推算齿轮圈数的目标，四道原题都没有新增直接登记。**

上次未把答题前展示的知识卡纳入目标判定。原讲解和卡片都说明，两个直接啮合的齿轮连续传动且不跳齿时，通过啮合处的齿数相同。先求一轮送过的总齿数，再按另一轮每圈的齿数推算圈数，这一步对应科学课标 2025 年修订版第 115 页表 2 的演绎推理要求。课标没有规定小学须掌握传动比。卡片也给了算法，选对答案本身无法证明学生会独立推理。

完整解压后打开 `index.html`，进入“课标与原题”，选择“科学”，资料类型保留“课标条目”。搜索下表编号，打开练习并展开“教材与课标依据”。查看外部原件需要联网。

| 查找编号 | 查看内容 |
| --- | --- |
| `r838/stm-science/1` | 在“选取登记任务”里切换齿轮转向和齿轮圈数。两项共用一条课标，只登记推理目标。冀人版五下第 64–65 页供对照，先实测链轮转动圈数，再讨论直接啮合。 |
| `science.locate-and-check-a-seat-by-row-and-number` | 人教/鄂教版一下第 4 页的电影票活动只需核对排号和座号。第 15 页的单元反思要求用方位词说明位置。保留这组教材拓展，目标和两题继续暂缓。 |

## 如何理解统计

| 统计范围 | R838 | R839 |
| --- | ---: | ---: |
| 711 项科学原任务中至少有一个目标已登记 | 709 | 710 |
| 原复核清单 168 项中已有登记 | 166 | 167 |
| 其中只登记目标 | 11 | 12 |
| 原复核清单 336 道题中已有直接登记 | 261 | 261 |
| 仍无直接登记的任务 | 2 | 1 |

原复核清单中，106 项两题都直引，26 项只直引基础题，23 项只直引迁移题，12 项只登记目标，1 项暂缓。科学索引仍有 602 条登记，其中 37 条没有同一条款下的一对原题。包内 `核验/R839` 开头的四张表只记录这两项，旧表保留各版复核结果。英语、数学、原题、评分和关联保持原样，缺原件的项目未纳入。

## 复现与检查

在仓库根目录运行以下命令。打包程序核对 R838 基线、首页和四张表，并逐一比对其余文件。重新生成时给打包命令加 `--write`。

```sh
python3.13 handoff/R839/build.py
python3.13 tests/check_r839.py
python3.13 tests/check_r838.py
python3.13 tests/check_r837.py
python3.13 tests/check_r836.py
cargo fmt --check
cargo build --locked
target/debug/jenny-knowledge check
```

本地备齐[原件表](sources.csv)的三份 PDF 后，按来源编号命名为 `stm-science.pdf`、`seat.pdf` 和 `ji.pdf`。运行 `python3.13 tests/check_r839.py --originals /path/to/pdfs` 可额外核对 SHA-256。教材和课标原件未打入学习包。

浏览器检查使用 Playwright 和 Chrome。下列命令中的首页路径也可换成已启动的本地服务地址。

```sh
node tests/check_r836_ui.cjs /path/to/index.html
node tests/check_r833_ui.cjs /path/to/index.html
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
```
