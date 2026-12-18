# R654 · 英语教材 36 处原页选练

接续 [R653 的单元对照](../R653/english-comparison.json)。36 条平台教材记录各选一页，28 处沿用同年级题组，8 处按用书年级另配练习。新增 6 个知识点、12 道题、6 条同科和 6 条跨科关联。多条教材记录可使用同一组题，交接包按题号去重后含 42 道原题和 12 道新题。

## 选练与复核

在[逐页清单](../../content/textbooks/english-parallel-pages.json)（解压后见 pages.json）按版本和册次找到教材，用 book 核对目录编号，按 reference 打开原图。questions 中依次为基础题和迁移题，在 student 和 teacher 目录按同一题号查题面与答案。配套录音随练习提供。包内不含教材扫描件。

- 26 组对应图序相同，10 组有变化。27 页登记印刷页码，另 9 页只登记平台图序。图序与印刷页码分别记录。
- 鲁科版四上第 9 图的图片资源编号与目录编号不同。以平台目录中的完整图片链接为准，见[例外表](../R653/preview-exceptions.csv)。
- 其中 12 处属于五四学制。六年级按五四学制初中册次选题，课标按六年级二级要求核对。七年级使用三级七年级要求。

| 用书与任务 | 英语课标条目 | 印刷页 / PDF 页 |
| --- | --- | --- |
| 外研六上，补写入学经历 | 表 16 表达性技能 7 | 27 / 30 |
| 沪教六上，回应新同学的爱好 | 表 16 表达性技能 3 | 27 / 30 |
| 沪教六下，按同一方面比较人物 | 表 16 理解性技能 6 | 26 / 29 |
| 外研六下，区分日常穿着和眼前动作 | 表 11 二级语法知识 1 | 21 / 24 |
| 人教七上，根据问候与称呼辨认交谈双方 | 表 17 理解性技能 3 | 27 / 30 |
| 沪教七下，对照两则音乐短评 | 表 17 理解性技能 8 | 27 / 30 |

[英语课标原文](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=24)另见表 15 印刷第 25 页，问候与校园活动题分别对应表达性技能 1 和 7。读对话文字、选择合适句子只能检查部分能力，听说和写作表现留待课堂观察。

## 从仓库根目录核验

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R654/verify.py handoff/R654/Knowhow-R654-handoff.zip
cargo test --release --locked
mkdir -p target/R654
python3 tests/export_core_nine.py . target/R654/Knowhow-R654-core-nine.zip
python3 tests/export_core_practice.py . target/R654/Knowhow-R654-practice.zip
python3 handoff/R654/verify.py target/R654/Knowhow-R654-core-nine.zip target/R654/Knowhow-R654-practice.zip
```

脚本检查本批题号、年级、配套媒体、五四学制路线和三册道法 40 课。完整导出文件的本次摘要见 [state.json](state.json)。解压后也可在交接目录运行 python3 verify.py 并传入原交接 ZIP 路径。

## 后续核查

1,050 条教材目录中有 417 条已关联知识点，633 条待核。另有 21 条教材原页记录待复核，可能与目录清单重叠。下一批从 review/smartedu.csv 中尚无知识点的数学和英语记录开始，逐册比对目录、原图、用书年级及题号，再继续其余学科。单页定位不能证明全册覆盖或版本完全一致。
