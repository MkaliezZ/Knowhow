# R813 · 地理与化学读图、查证和选练

[学生包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R813/Knowhow-R813-student.zip) · [教师包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R813/Knowhow-R813.zip) · [逐页索引](practice.csv) · [关联复核表](relations.csv) · [原 21 项进度](priority.md) · [返回首页](../../README.md)

解压后学生打开 `index.html`，教师打开 `teacher.html`。给学生分发独立学生包，里面只有练习和提示。教师包另含答案、解析、课标表和关联依据。题目可离线使用，读外部原件需要联网。切换条目会清空作答，需保存记录可用[本地应用](../../docs/usage.md)。

## 先试两题

- 搜 **P08**。第 659 页图 20.9 里，暗云遮住了星光。第 663 页图 20.14 加入红外通道后，部分背景星显现。两图对应 PDF 第 674、678 页。学生要解释观测条件怎样影响结论。
- 搜 **P31**。只测承载能力，能否验收同时要求隔湿的材料？在教师版展开“查先修与应用”，再看迁移题。即使一次读数超过验收线，仍要按事先约定的条件报告多轮波动。

## 关联怎样复核

本次检查与 26 个任务直接相连的全部 **93 条有向关联**，包括 63 条同科、30 条跨科。箭头从可借用的知识指向用到它的任务。每条选一道目标侧例题，核对条件、所需步骤和解释。77 条引用本包习题，16 条指向包外任务，教师版可展开查看题干。只读资料不附题。

[复核表](relations.csv)保留两种口径。“题库强度”描述完整任务之间的关系。“本题用途”判断解这道题是否必须用到前项知识中的某一步。10 条标为解题必需（`required`），83 条标为辅助理解（`helpful`）。例如 P02 已给双星角距和仪器分辨率，直接比较即可，选观测波段留到后续讨论。P27 的迁移题要算综合利用率，必须分清当年产生量与取自往年贮存的数量。

20 条在完整任务中属于必要先修，在例题中可以跳过。另有 4 条在所选例题中用到关键步骤。两种口径分别显示，例题判断不改变全库诊断顺序。[九科提要的复核范围](../R812/README.md)另列。

## 页码、题目和课标

| 项目 | 核查结果 |
|---|---|
| [文件与摘要](documents.json) · [页码和图表](pages.csv) | 8 份 PDF 共核到 76 个不同文件页。75 页可见印刷页码，1 页为未印码的会议摘要。另列 [OpenStax 小节](sections.csv)。 |
| [登记与题号](practice.csv) | 地理 76 处、化学 12 处。60 处可练习，同一任务中题号、页码和定位相同的入口合并为 31 组。另有 28 项只读，离线包共 59 项。原登记编号在各知识点内从 0 起算。 |
| [题号与课标](standards.csv) | 地理 27 组、化学 4 组，均为现有基础题和迁移题。62 道题共 72 条直接对应。每组两个题号都能在库内同一条款下找到。课标原文没有这些题号，完成一组题也不能证明整条要求已掌握。 |

高三指库内任务的安排。大学读本只选用相关图表作拓展，外部资料按原题名和版本引用。两处 LibreTexts 网页另附同作者的分章 PDF 对读，标出的页码属于 PDF。原件不随包分发。R808 两个练习包也同步了材料验收题的课标对应。

本地应用另有 [4 组对读资料](observations.json)。[原 21 项](priority.md)仍缺同版印刷页，本次核到的原页和对读资料单独统计。

## 复验

在仓库根目录使用 Python 3.11 以上版本、Node.js 和可加载的 `jsdom`，应用测试另需 Rust 与 Cargo。

```sh
python3 -B handoff/R813/readings.py
python3 -B handoff/R813/pack.py
python3 -B handoff/R813/observations.py
python3 -B handoff/R802/build.py
node tests/check_r813_offline.js
node tests/check_r802_ui.js
cargo build --locked
target/debug/jenny-knowledge check
node tests/check_r813_ui.js target/debug/jenny-knowledge
python3 -B tests/check_r813_sessions.py target/debug/jenny-knowledge
cargo test --locked page_practice_only_draws_from_the_selected_record
```

`pack.py` 会调用 [relations.py](relations.py) 核查两个方向上所有相邻任务、题号归属和用途。默认只读核对，重建时依次对 `readings.py` 和 `pack.py` 加 `--write`。核对本地原件时，给 `readings.py` 加 `--originals 目录`，按 [documents.json](documents.json) 的键保存为同名 PDF。给 `observations.py` 加 `--originals 目录`，按 [observations.json](observations.json) 中 `sha256` 的相对路径存放补读原件。摘要校验用于识别文件版本，页脚和题意需对照原件审读。

| 下载 | SHA-256 |
|---|---|
| Knowhow-R813-student.zip | `b79255c208f788106e4ad46d9ad372ec460d50ad14aca991131683dfba4eba23` |
| Knowhow-R813.zip | `093f3c78fde085061c6190d695d625ef5f004ced07fd78724c3bf6527a45c767` |
