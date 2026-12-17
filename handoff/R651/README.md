# Knowhow R651 开发交接

基线为 8081a7d4，已合入 GitHub 的简版中英文首页和许可更新。此前两批分别核对了[五四学制道德与法治三册](../R649/README.md)及[三年级英语、七年级数学与平台目录](../R650/README.md)。本批每册取一页，配一组原创基础题和迁移题。

## 九页教学入口

| 教材 | 年级 | 印刷页 / 平台图序 | 练习重点 |
| --- | ---: | ---: | --- |
| 中图版地理（王民） | 7 | 6 / 10 | 轨道次序与示意图间距 |
| 晋教版地理 | 7 | 4 / 11 | 从轨道次序判断地球位置 |
| 商务星球版地理 | 7 | 6 / 12 | 自发光与反射光 |
| 科普版地理 | 7 | 5 / 12 | 按问题选用图例或比例尺 |
| 中图版地理（钟作慈） | 7 | 8 / 12 | 读图与现场观察的分工 |
| 学生读本小学低年级 | 3 | 9 / 16 | 交通发展时间线与生活变化 |
| 学生读本小学高年级 | 5 | 4 / 11 | 想象与有记录的发明 |
| 学生读本初中 | 8 | 5 / 15 | 公共服务分布不均和供给不足 |
| 学生读本高中 | 10 | 2 / 12 | 文献发表与政治实践 |

《习近平新时代中国特色社会主义思想学生读本》按[教育部介绍](https://www.moe.gov.cn/jyb_xwfb/s5147/202110/t20211011_571186.html)及[青岛西海岸新区用书目录第 2 页](https://www.xihaian.gov.cn/zwgk/bmgk/jyty/gkml/gsgg/202609/P020260702490965049785.pdf#page=2)核对适用年级。小学两册为人民教育出版社，中学两册为人民出版社。义教道法课标核对印刷第 26、32、41 页，高中思想政治核对第 12 页。

[逐页记录](pages.json)列出教材编号、平台图片链接、SHA-256、课标条目和题号。地理沿用在库 2025 年版课标第 8、20 页索引。[登记的 PDF](https://fxzx.qpedu.cn/wcm.files/upload/CMSfxzx/202603/202603180324025.pdf)返回 HTTP 403，本次仅用[教育部 2022 年版](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582354066450.pdf)和[条目索引](https://www.kebiao.org/standards/GE-S4-GL-01)辅助比对，仍需复核修订版原页。

## 交接范围

本批九科新增 7 个知识点、16 道题、7 条同科和 7 条跨科关联。累计 25,834 个知识点、152,006 道题和 50,685 条关联。高中思想政治另有 154 个知识点、386 道诊断题，涉及 183 项原页活动。五四学制 22,067 个年级定位均有对应路线。

平台 1,050 条目录中，379 条已有知识点引用，671 条待补。另有 21 条教材原页记录待核，两类可能重叠。下一批先复核地理课标原件，再按目录检查版本和原页。引用一页只能说明该页已有题组，全册覆盖、Windows 实机与课堂验收仍待完成。

交接 ZIP 含本批记录、目录快照、待办清单、部分图谱 CSV 和核验脚本。教材原图与完整导出包不随附。许可和第三方来源见仓库根目录 LICENSE 与 NOTICE.md。

## 本地复核

在 R651 仓库根目录运行，使用 Python 3.13 和 Rust 1.85 或更高版本。

```sh
cargo run --release --locked -- check
python3.13 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3.13 -B -m unittest discover -s tests
python3.13 -B tests/audit_core.py --head HEAD --enforce
mkdir -p target/R651-rebuild
python3.13 -B tests/export_core_nine.py . target/R651-rebuild/Knowhow-R651-core-nine.zip
python3.13 -B tests/export_core_practice.py . target/R651-rebuild/Knowhow-R651-practice.zip
python3.13 -B handoff/R651/verify.py target/R651-rebuild
```

脚本核对压缩包完整性、目录元数据、分年级路线和师生题号。仅对原始导出包加用 `--exact` 比对 [state.json](state.json) 的文件哈希，重新打包可能改变时间戳。
