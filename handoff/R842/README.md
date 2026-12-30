# R842 · 科学 98 道原题复核

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R842/Knowhow-R842.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

[逐题结论](review.csv) · [全部原题](questions.csv) · [任务登记](tasks.csv) · [未直引清单](pending.csv) · [分年级表](grades.csv) · [课标原件](sources.csv) · [程序登记](../../content/standards/r842.json)

## 本轮变化

以 [R841 未直引清单](../R841/pending.csv)的原题编号为准。保留一年级座位编号两道原题的原判，对其余 98 道逐题核对主年级、教材版本、原题选项和同学段课标。新增直接登记 **33 道**，包括 14 道基础题和 19 道迁移题，分属 26 项原任务。

| 来源 | 复核题数 | 新增直引 | 依据仍不足 |
| --- | ---: | ---: | ---: |
| R841 依据不足 | 40 | 5 | 35 |
| R841 原清单外 | 58 | 28 | 30 |
| 合计 | 98 | 33 | 65 |

科学全库 1,422 道原题中，已有 **1,355 道**直接登记。未直引 67 道，包括上表的 65 道和 [R840 座位编号两题](../R840/questions.csv)。原先 168 项任务的 336 道题累计直引 299 道。原清单外的 43 项任务原来已经登记过目标，这次只复核其中缺直引的 58 道题。

711 项原任务中，614 项的两道题同条直引，42 项分条直引，14 项仅基础题直引，29 项仅迁移题直引，11 项只登记目标，1 项搁置。按题号去重，同一道题有多个依据也只计一次。没有新增或改写题干、选项、答案或反馈。英语、数学、缺原件项目均保持原样。

## 如何查看

完整解压后打开 `index.html`，在“课标与原题”中选择“科学”，搜索下表的条款或任务编号。打开练习后展开“教材与课标依据”，查看各题的适用范围。离线可选题和答题，查看外部原件需联网。

| 编号 | 可以核对的内容 |
| --- | --- |
| `r842/stm-science/1` | 一年级装小车。图卡已经给出步骤，选项检验能否按方案排出装配顺序。课标第 108 页以纸桥制作为例，挂接的是按步骤执行计划的判断。 |
| `r842/stm-science/2` | 二年级盐水。根据白色晶体重新出现判断溶解后盐仍在水里。选出这一解释不能证明学生掌握了结晶的机理。 |
| `r842/stm-science/3` | 四年级自制乐器。第 103 页要求展示作品，第 107 页说明筹备、分工与舞台展示，第 109 页列出简易乐器项目。两题只检查选择组织方案，实际制作和演奏需另行观察。 |
| `r824/science-2017/2` | 四年级农历初一与月相。选项同时描述可见亮面，只核对月相规律中的一个日期。采用同版教材对应的 2017 年课标第 46 页，保留另编题组。 |
| `science.solar-terms-and-seasonal-cycle` | 五年级两题结论不同。迁移题要求说明季节变化为何能指导农业生产，对应第 114 页。基础题要求确定节气与公转轨道位置的联系，涉及更高学段。 |
| `science.motor-structure-and-speed` | 五年级电动机。根据移去磁铁后转动变弱或停止的现象，辨认有证据支持的判断。单凭部件名称无法评估这一能力，基础题暂缓。 |
| `r842/stm-science/5` | 六年级火星着陆。只检查识别减速、缓冲和防撞问题。题目没有要求自行提出约束、验收标准或具体设计。 |

[逐题表](review.csv)也列出未采纳的对照页，只有“新增直引”计入增量。32 道采用 2025 年修订版，1 道采用 2017 年版。同年级资料明确列出两题的有 21 道，另有 4 道使用跨年级或学段资料列出的原题，8 道使用跨年级或学段资料作对照。课标学段按原任务主年级核对。新编练习的登记范围与原题分开。

## 复算

在仓库根目录运行。默认检查由 R841 重建的报表和全部离线包成员。增加 `--write` 可重新生成 R842 报表和离线包。

```sh
python3.13 handoff/R842/build.py
python3.13 tests/check_r842.py
python3.13 tests/check_r841.py
cargo fmt --check
cargo build --locked
target/debug/jenny-knowledge check
```

如已下载[三份课标 PDF](sources.csv)，分别命名为 `stm-science.pdf`、`science-2022.pdf`、`science-2017.pdf`。可运行 `python3.13 handoff/R842/build.py --originals /path/to/pdfs` 验证文件摘要。原件不随离线包分发。

以下检查使用 Playwright 与 Chrome，离线包入口可以换成本地服务地址。

```sh
node tests/check_r842_ui.cjs /path/to/index.html
node tests/check_r836_ui.cjs /path/to/index.html
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
node tests/check_r833_ui.cjs /path/to/index.html
```
