# R838 · 科学三项任务再核验

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R838/Knowhow-R838.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

[三项复核](review.csv) · [六道原题](questions.csv) · [逐题依据](evidence.md) · [原件与页码](sources.csv) · [暂缓两项](pending.csv) · [程序登记](../../content/standards/r838.json)

## 这次补了什么

本次只复核 [R837 暂缓的三项](../R837/pending.csv)。**补登六年级齿轮转向的演绎推理目标，六道原题均未新增直接登记。** 课标依据取自《义务教育科学课程标准》2025 年修订版第 115 页表 2。粤教粤科版六上第 29–30 页提供同年级的装配情境。链接指向 2021 年印刷的旧版教材镜像，已核对封面、版权页和课文。原苏教版二下第 39 页保留为跨年级对照。

完整解压后打开 `index.html`，在“课标与原题”里选“科学”。粘贴下表中的编号，打开练习，展开“教材与课标依据”。课堂可直接使用离线题目，打开外部原件需要联网。

| 查找编号 | 复核结论 |
| --- | --- |
| `r838/stm-science/1` | 任务给出相邻外齿轮反向的规则。插入一个中间轮后，学生要应用两次规则，推断首末轮同向。两道原题均未给出这一前提，答对也无法证明用了逐轮推理。 |
| `science.locate-and-check-a-seat-by-row-and-number` | 一年级两题考排号与座号的配对。无需用方位词说明位置，暂缓。 |
| `science.gear-drive-speed-count-mesh` | 六年级教材让学生观察快慢、记录大致圈数。原题要求按齿数精确换算，暂缓。 |

## 如何理解统计

| 统计范围 | R837 | R838 |
| --- | ---: | ---: |
| 711 项科学原任务中至少有一项目标登记 | 708 | 709 |
| 原复核清单 168 项中已有登记 | 165 | 166 |
| 其中只登记目标 | 10 | 11 |
| 原复核清单 336 道题中已有直接登记 | 261 | 261 |
| 仍无直接登记的任务 | 3 | 2 |

科学索引共 602 条登记，其中 37 条没有同条的一对原题。课标条目数与任务数分别统计。包内 `核验/R838` 开头的四张表只记录本次三项复核。旧表保留各自版本的结果。英语、数学、原题、评分和关联均保持原样，另行暂放的缺原件项目未纳入。

## 复现与检查

在仓库根目录运行以下命令。打包程序检查 R837 基线摘要、首页和四张表，并逐一比对其余文件。重新生成时给打包命令加 `--write`。

```sh
python3.13 handoff/R838/build.py
python3.13 tests/check_r838.py
python3.13 tests/check_r837.py
python3.13 tests/check_r836.py
cargo fmt --check
cargo build --locked
target/debug/jenny-knowledge check
```

本地备齐[原件表](sources.csv)的六份 PDF 后，按[登记文件](../../content/standards/r838.json)的来源编号命名为 `stm-science.pdf`、`science-2022.pdf`、`science-2017.pdf`、`directory.pdf`、`yue-old.pdf` 和 `directions.pdf`。运行 `python3.13 tests/check_r838.py --originals /path/to/pdfs` 可额外核对 SHA-256。原件未打入学习包。

浏览器检查使用 Playwright 和 Chrome。下列命令中的首页路径也可换成已启动的本地服务地址。

```sh
node tests/check_r836_ui.cjs /path/to/index.html
node tests/check_r833_ui.cjs /path/to/index.html
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
```
