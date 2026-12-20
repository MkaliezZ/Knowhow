# R688 · 一至九年级数学与英语教材题和课标核对

[分年级题包](Knowhow-R688-grades-1-9.zip)含 18 个学科和年级目录。只把 student 目录发给学生。教师在“同页选练”查版本、册次和原页，在“同页课标”查题号和条目，在“选练”查同科知识点、跨科路径和理由。下载版录音指向 GitHub。需要离线使用时可按下方命令生成含录音的题包。

| 学科 | 在库知识点 | 教材两题同条登记 | 另用登记题组 | 预备级课堂观察 | 去重题目 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 数学 | 3,717 | 3,717 | 0 | 0 | 8,603 |
| 英语 | 4,755 | 4,673 | 0 | 82 | 12,502 |
| 合计 | 8,472 | 8,390 | 0 | 82 | 21,105 |

每个知识点都有一组同年级教材原页题。“课标查阅”表与“同页课标”表逐行对应，列出项目概括的考查内容、起始印刷页、课标 PDF 链接和登记题号。预备级另列课堂观察要点。数学和英语 PDF 的页序均比印刷页码多 3。两道题同条登记表示基础题和迁移题均可用于观察该条目中的具体表现。完整论证、口语交流、动手操作等仍需另行评价。一、二年级英语预备级用课前题配合课堂观察。三至九年级英语保留 23 项课堂活动，六年级另有 20 项原创任务，均单独计数。

## 428 组原页题的课标核对

[逐组记录](alignment.json)列出教材、位置、题号、原登记题组、本次对应条目、课标印刷页、核对说明和来源摘要。对应 339 个原页链接，分布在 250 张原图和 4 份 PDF 的 89 页。保留了 R687 所有原页选题，七年级英语两道听辨题补入音标，按第 19 页三级语音知识第 5 条练习拼读，课堂口头表现另评。教材题和原课标题均保留在总题库中。

| 科目 | 一 | 二 | 三 | 四 | 五 | 六 | 七 | 八 | 九 | 与原题组同条 | 与原题组不同条 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 数学 | 9 | 15 | 13 | 17 | 19 | 9 | 46 | 145 | 132 | 357 | 48 |
| 英语 | 0 | 0 | 1 | 1 | 6 | 5 | 4 | 4 | 2 | 12 | 11 |

- 旧版人教四下第 100 页的鸡兔同笼按第三学段数量关系作拓展。五四学制五上第 37 页去掉最高、最低分再算平均数，复习第二学段平均数。教材所在年级与课标学段分别记录。
- 沪教版五四学制九上第 112 页的 see somebody doing 题只要求读懂所见动作，对应课标附录 4 第 141 页的 -ing 形式。另用原题组考查 make、let、ask 后的不定式。不能把两类题混作同一种结构。
- [一至九年级索引](Knowhow-R688-grade-routes.zip)有 16 个原知识点改选课标题，35 条已有跨科路径调整。原有普通题和同科查阅点不变。年级包增加 14 道题，另有 26 道旧题不再单独选入，净减 12 道。[高中索引](Knowhow-R688-senior-routes.zip)的 3,066 行选练记录均未变化。

## 新增原页练习

[交接包](Knowhow-R688-handoff.zip)单列 7 个知识点、14 道原创题。[详细对照](pages.json)列出课标和教材链接、文件摘要、题号、同科与跨科查阅点。7 个新点各配一条同科关联和一条直接跨科关联。另为已有的 12 个数学知识点和 8 个英语知识点补充直接跨科关联。跨科箭头表示查阅顺序。

| 教材 | 印刷页 | 考查内容 | 跨科查阅 |
| --- | ---: | --- | --- |
| 人教版数学八上 | 118 | 用邻和规则定位杨辉三角抄错的数字 | 语文 · 依据表格说明更正理由 |
| 人教版数学八上 | 125 | 提公因式后检查漏写的 1 或 −1 | 地理 · 比例尺和路线换算 |
| 人教版数学九上 | 57 | 利用给定的反射模型核对光源位置 | 物理 · 光路可逆 |
| 人教版数学九上 | 139 | 将共底圆锥的外皮展开成两个扇形 | 物理 · 薄壳估料 |
| 沪教版五四学制英语九上 | 112 | 第 4 条，区分所见过程与未说明的结果 | 语文 · 目击与推测 |
| 沪教版五四学制英语九上 | 112 | 第 5 条，辨认“难怪”所评价的结果 | 语文 · 核对因果关系 |
| 译林版英语九下 | 75 | 对比句首和 find 后的 it | 语文 · 提取句子主干 |

## 核验与重建

在本批提交的根目录执行，使用 Python 3.11 或以上版本，输出文件名须为新文件。解压交接包后也可用其中的 verify.py 核验交接 ZIP。完整导出还会核对图谱、原登记题组和课标条目。若已保存来源文件，可加 `--sources 目录`。课标 PDF 分别命名为 `m.pdf`、`e.pdf`，教材文件名为 `book-` 加原页 URL 去掉 # 及其后内容后按 UTF-8 计算的 SHA-256 前 14 位小写十六进制字符，再加 `.jpg` 或 `.pdf`。交接包不分发教材扫描件。

```sh
python3 -B -m unittest discover -s tests
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
python3 handoff/R688/verify.py handoff/R688/Knowhow-R688-handoff.zip --grades handoff/R688/Knowhow-R688-grades-1-9.zip --routes handoff/R688/Knowhow-R688-grade-routes.zip
mkdir -p target/R688
python3 tests/export_grade_practice.py target/R688/grades-offline.zip --page-pairs
python3 tests/export_grade_practice.py target/R688/Knowhow-R688-grades-1-9.zip --page-pairs --audio-commit a3776dc8507551360d90308391cbbc7102d99e48
python3 tests/export_core_nine.py . target/R688/Knowhow-R688-core-nine.zip
python3 tests/export_core_practice.py . target/R688/Knowhow-R688-practice.zip
python3 tests/grade_nine_routes.py target/R688/routes.zip
python3 tests/grade_nine_routes.py --senior target/R688/senior.zip
python3 handoff/R688/verify.py target/R688/Knowhow-R688-core-nine.zip target/R688/Knowhow-R688-practice.zip --routes target/R688/routes.zip --senior target/R688/senior.zip --grades target/R688/grades-offline.zip
python3 tests/export_handoff.py handoff/R688 target/R688/Knowhow-R688-core-nine.zip target/R688/Knowhow-R688-practice.zip target/R688/rebuilt.zip
python3 handoff/R688/verify.py target/R688/rebuilt.zip
```

## 后续核查

- 本次重新获取[国家平台目录](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json)版本 493379552 的四个分片，3,565 条资源中九科 1,050 条记录全部匹配。每条至少有一组原页练习，逐册完整性与课堂表现仍需继续核验。
- 人教版小学英语六下仅检出[2013 年审定版封面](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1417c7bc-52d9-4c4d-92fd-796a92a6d275.t/zh-CN/1772437794166/transcode/image/1.jpg)。review/textbooks.csv 仍有新版 PEP 六下 20 条、高中生物学 1 条具体出处待核。取得新版时要按版次、栏目和印刷页逐项比对。
- 继续检查需经同科知识点中转的跨科路径。九科以外另八门普通学科还有 542 个在库点待同页配组。统计见[覆盖记录](../../content/standards/STATUS.md)，导出摘要见 [state.json](state.json)。
