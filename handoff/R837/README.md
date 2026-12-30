# R837 · 科学五项任务再核验

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R837/Knowhow-R837.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

[五项复核](review.csv) · [十道原题](questions.csv) · [教材与课标原页](evidence.md) · [暂缓三项](pending.csv) · [程序登记](../../content/standards/r837.json)

## 查阅与选练

完整解压后打开 `index.html`，在“课标与原题”里选“科学”。可直接粘贴下表中的原题号。也可以搜索登记编号，在“选取登记任务”中选择对应任务。展开“教材与课标依据”可核对学段、原件和登记范围。题目与解析可离线查看，外部原件链接需联网。

| 原题号 | 登记编号 | 能从这道题判断什么 |
| --- | --- | --- |
| `science.inhaled-exhaled-gas-evidence.z-pep-3a-gas-02` | `science/moe-science-2025/243` | 三年级学生能否利用四个百分比比较气体占比的变化，并判断呼出气体中哪一种占比更大。 |
| `science.mars-environment-and-settlement-plan.z-pep-6b-mars-03` | `science/moe-science-2025/247` | 六年级学生能否在假想居所中识别供氧、水、食物和适宜温度这些基本生存需求。 |

## 复核结果

本次只处理 [R836 暂缓的五项](../R836/pending.csv)。两道迁移题分别对应 2025 年修订版表 2 印刷第 113、114 页的学业质量要求。石灰水检验和着陆缓冲两道基础题未登记。气体交换机理、辐射防护和完整定居方案均超出本次登记范围。

一年级的排座编号、六年级的齿数与转动圈数、相邻齿轮转向仍缺同学段的直接依据。保留原有六道题，供教材拓展使用。此前缺原件的其他任务不在本轮范围内。

| 科学原任务 | R836 | R837 |
| --- | ---: | ---: |
| 全部 711 项中至少有一项目标登记 | 706 | 708 |
| 原复核范围 168 项中有登记 | 163 | 165 |
| 其中仅登记迁移题 | 21 | 23 |
| 原复核范围 336 道题中有直接登记 | 259 | 261 |
| 暂缓任务 | 5 | 3 |

复用两条已有登记，科学条款仍为 601 条。原 168 项另有 106 项两题均登记、26 项仅基础题、10 项仅任务目标。包内 `核验/R837` 开头的三张表只列本轮结果，旧表保留各版当时的结论。未修改原题、答案、关联、英语或数学内容。

## 复现与检查

在仓库根目录运行以下命令。打包程序以 R836 的固定 SHA-256 校验基线，逐个比对包内文件，除首页加载新登记外保留原有 838 个文件。重新生成时给打包命令加 `--write`。

```sh
python3.13 handoff/R837/build.py
python3.13 tests/check_r837.py
python3.13 tests/check_r836.py
cargo fmt --check
cargo build --locked
target/debug/jenny-knowledge check
```

如已备好三版课标原件，可运行 `python3.13 tests/check_r837.py --originals /path/to/pdfs`。文件名为 `science-2017.pdf`、`science-2022.pdf` 和 `stm-science.pdf`，对应[原件目录](../../content/standards/r824.json)中的同名编号。核验程序只读本地文件。

浏览器检查需要 Playwright 和 Chrome，可对解压后的首页或已启动的本地服务运行。

```sh
node tests/check_r836_ui.cjs /path/to/index.html
node tests/check_r836_ui.cjs http://127.0.0.1:8799/
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
```
