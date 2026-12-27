# R774 · 储能与读表

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R774/Knowhow-R774-handoff.zip) · [原件与课标](review.csv) · [全科待核清单](remaining.csv)

高三化学、地理、思想政治新增 **5 组 10 题**。每组的基础题和迁移题对应一个已有知识点及一条课标要求。原有题目、同科和跨科关联不变。英语、数学未改动。

## 先用三台电池做实验

解压后打开教师卷 `index.html`，点“储能实验”。先选负荷和时长，让学生预判哪些机组能完成任务，再选“看全部”核对。

| 原表行号 | 机组 | 最大放电功率 | 铭牌能量 | 15 MW 持续 60 分钟 |
| ---: | --- | ---: | ---: | --- |
| 3 | El Centro · BESS | 30 MW | 20 MWh | 两项均满足 |
| 36 | AES ES Tait · TTES | 20 MW | 4 MWh | 能量不足 |
| 72 | Mira Loma · 013A | 10 MW | 40 MWh | 功率不足 |
| 18 | Kaheawa Wind Power II · 2 | 缺值 | 缺值 | 无法判断 |

把任务改成 **10 MW 持续 240 分钟**。所需能量为 40 MWh，第 72 行恰好满足两个条件。再加一分钟，观察是哪条限制先起作用。第 73 行的 013B 是同站另一台机组。

模型假设满电、铭牌能量全部可用、输出功率恒定，不充电、不计损耗。数据取自[美国能源信息署 2016 年 EIA-860 年报](https://www.eia.gov/electricity/data/eia860/archive/xls/eia8602016.zip)的 `3_4_Energy_Storage_Y2016.xlsx`。工作表 `Operable` 共 74 行机组记录，其中 67 行标为电池。按 G 列区分机组，R、T 列分别给出铭牌能量和最大放电功率。预设任务下 9 条满足，57 条至少一项不足，1 条缺值。见[机组参数](power.json)和[来源与年份](energy.json)。

“返回教师卷”可直达 V033。点“重置筛选”恢复全部题组。教师卷按所选题组打印并附解析，储能实验打印选中的机组。给学生单独发 `student` 文件夹。练习和实验均可离线使用，查阅外部原件时需要联网。

## 课标与原件

下表最后一列分别是课标的印刷页和文件页。课标题号、统计表行号和教材印刷页各自独立。

| 编号 | 学科与要求 | 选练依据 | 课标印刷页 / PDF 页 |
| --- | --- | --- | --- |
| V033 | 化学 · 选修系列 3 主题 2 | [2020 年储能报告第 11 页](https://www.eia.gov/analysis/studies/electricity/batterystorage/pdf/battery_storage.pdf#page=12)，PDF 第 12 页。两地 2018 年的平均功率容量、平均时长不能代替某台机组的参数。 | 59–60 / 62–63 |
| V039 | 地理 · 海洋地理 2.5 | [《钻探工程》第 24 页](https://tkgc.ijournals.cn/tkgcen/article/pdf/20210297#page=2)，PDF 第 2 页。两轮试采分别持续 60 天和 30 天，约 5.57 倍比较的是日均产气量。 | 19 / 22 |
| V045 | 地理 · 自然灾害与防治 3.9 | [《地震应急避险》第 48 页](https://yjglj.beijing.gov.cn/yjglzt/4561231.pdf#page=56)，PDF 第 56 页。教室与操场分图说明不同场所，不能据图序还原演练时间线。 | 20 / 23 |
| V076 | 思想政治 · 财经与生活 4.1 | [国家统计局原稿](https://www.stats.gov.cn/sj/zxfb/202501/t20250127_1958485.html)所附三张 2024 年统计表。用附表 1 和 3 的总计行核对附表 2 中的营业收入利润率。 | 34 / 37 |
| V077 | 思想政治 · 财经与生活 2.1 | [城乡居民支出表 PDF 第 4 页](https://cif.mofcom.gov.cn/cif/html/upload/20250120132301440_2024%E5%B9%B4%E5%B1%85%E6%B0%91%E6%94%B6%E5%85%A5%E5%92%8C%E6%B6%88%E8%B4%B9%E6%94%AF%E5%87%BA%E6%83%85%E5%86%B5.pdf#page=4)。全国人均数据见第 3 页，构成图见第 2 页，均无印刷页号。 | 33 / 36 |

## 核查结果

- **同文文件页**　[V077](pages.json) 的[国家统计局原稿](https://www.stats.gov.cn/sj/zxfb/202501/t20250117_1958325.html)与商务部网站留存的 PDF 从正文第一节至附注末尾，去除空白后共 2,986 个字符，分五页逐字一致。原网页仍按栏目定位。按 [R749 同文文件页的处理](../R749/README.md)，只补 PDF 文件定位，印刷页留空。[统计核对记录](statistics.json)保留各页字符范围、文件摘要值和原表坐标。
- **独立印本与原表**　[化学和地理的三份印本](alternates.json)各用自己的页码，见[地理版面复核](geography.json)。[V076 的统计附表](data.json)按单元格定位。四项原登记继续待核。
- **剩余原件**　全科由 151 处降至 [150 处](remaining.json)，涉及 9 科、81 个版本与册次组合、142 个知识点。理科仍有 92 处，其中 31 处登记课标、48 处登记网页、1 处登记数据。其余 12 处需继续寻找两册信息技术选修教材的正文、V055 地理论文原刊和 V205 潮汐图整页。
- **信息技术**　[教育部 2025 年精品课名单](https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/202604/t20260414_1433557.html)中，57 项高中信息技术课程有 10 项为沪科教版。只涉及必修 1、必修 2 和选择性必修 1。此次[筛查范围](it.json)不提供《算法初步》和《移动应用设计》原页。

## 复核

在仓库根目录运行。构建脚本默认只核对，追加 `--write` 可重建 ZIP 和两份公开 CSV。运行交互测试需 Node.js 和 jsdom。设置 `R774_EVIDENCE` 指向本地原件目录可复验下载文件，详见各测试的文件名与来源记录，需 pypdfium2、openpyxl 和 xlrd。原始 PDF 和工作表不随包分发。

```sh
python3 -B handoff/R774/build.py
python3 -B -m unittest discover -s tests -p 'test_r774*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r774_sessions.py target/release/jenny-knowledge
```
