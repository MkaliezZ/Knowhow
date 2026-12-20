# Knowhow

简体中文 · [English](README.en.md)

Knowhow 把中小学知识点、教材页码和诊断题连成一张图。教师可以按年级和册次选题，用基础题检查理解，再用迁移题观察学生能否把方法用到新情境。

## 本地运行

安装 Rust 1.85 或更高版本及 Cargo，在仓库根目录运行以下命令。

```sh
cargo run --release --locked -- check
cargo run --release --locked -- serve knowhow.sqlite 8799
```

打开 [本地学习页](http://127.0.0.1:8799/)。诊断记录保存在本机的 `knowhow.sqlite`。详见[运行与接口参考](docs/usage.md)。

## 当前进度 · R684

九科图谱收录 **26,206 个知识点**、**152,756 道诊断题**和 **51,450 条关联**，涵盖语文、数学、英语、物理、化学、生物、历史、地理和道德与法治。高中思想政治另有 154 个知识点、386 道诊断题。

五四学制道德与法治一上 16 课、三下 12 课和五下 12 课均可按原页选练。平台目录中，一至九年级数学的 175 条记录和三至九年级英语的 378 条记录均已关联原页题组。七年级地理 20 条、地理图册 18 条和生物学 18 条记录均已配题。八年级全部 134 条目录记录均有原页题组。九年级全部 79 条目录记录均有原页题组。数学和英语一至九年级的 8,465 个在库知识点均可查到课标条目或预备级课堂活动、题组和年级适用的关联路径。已登记的九科知识点都有基础题、迁移题、同科关联和跨科路径。

R683 为高中数学 26 条、英语 41 条记录新增 **67 个知识点、134 道题**。高中数学 38 条、英语 56 条目录记录均已关联原页题组。高中选练索引覆盖两科 3,066 个在库知识点。平台只标注“高中年级”，这 67 条按课程模块建议必修从高一、选择性必修从高二选练，实际进度以学校安排为准。

九科目录中，剩余 92 条高中记录已核对首图和选页，待配题。其中 5 张选页未见明确的印刷页码。另有 21 条教材原页记录待核，两类清单可能重叠。R684 原图预核包配套使用 R683 开发交接版，尚未完成全版本教材核对和课堂验收。

## 开发与交接

- [交接说明](handoff/R683/README.md) · [下载交接 ZIP](handoff/R683/Knowhow-R683-handoff.zip) · [核验脚本](handoff/R683/verify.py) · [高中数学与英语逐册对照](handoff/R683/pages.json)
- [一至九年级数学与英语选练索引 ZIP](handoff/R680/Knowhow-R680-grade-routes.zip) · [高中数学与英语选练索引 ZIP](handoff/R683/Knowhow-R683-grade-routes.zip) · [生成脚本](tests/grade_nine_routes.py)
- [R684 原图预核](handoff/R684/README.md) · [下载预核 ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [逐册清单](handoff/R684/review.json)
- [知识点与题目](content/subjects/) · [教材索引](content/textbooks/) · [课标与覆盖记录](content/standards/STATUS.md) · [历次更新](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.md)
- 提交内容时请注明来源、适用年级和题号，并运行 `cargo test --release --locked`。

## 许可

服务、界面和随程序发布的原创资源采用 [AGPL-3.0-only](LICENSE)。第三方资料保留各自权利。详见[署名、部署与历史版本说明](NOTICE.md)。
