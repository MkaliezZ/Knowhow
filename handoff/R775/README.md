# R775 · 移动应用与沿岸观云

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R775/Knowhow-R775-handoff.zip) · [原件与课标](review.csv) · [科学自测索引](science.csv) · [待核清单](remaining.csv)

高三信息科技和地理新增 **5 组 10 题**。每组都有基础题和迁移题。另按科学课标选出 **31 组 62 道已有题**，不重复计入新增题数。英语、数学、原有题目和知识点关联均未改动。

## 给学生发哪一份

解压后，教师打开 `index.html`。按学科或题组号筛选，点击“核对所选”统计答对、答错和未答题数。打印时仅输出筛选结果，每组一页，附答案与解析。

给学生单独发送整个 `student` 文件夹。学生打开其中的 `index.html`，可以进入“双表实验”或“科学自测”。两套学生卷都不带答案，打印时留有书写区。练习和实验均可离线使用，查看外部原件需要联网。

## 花园删掉了，书屋还在原地吗？

双表实验把地点名和经纬度存在两张表里。每次先点“重置实验”，选第二项“花园”，对照屏幕上的“当前应用”和“TinyDB 存档”。

| 操作 | 重开后的记录 | 请学生解释 |
| --- | --- | --- |
| 只删地点 → 保存两表 → 重开应用 | 3 个地点、4 组坐标 | 书屋为什么配到了花园的坐标？ |
| 两表同删 → 保存两表 → 重开应用 | 3 个地点、3 组坐标 | 用原始记录检查书屋和灯塔各自的坐标。 |
| 两表同删 → 重开应用 | 恢复为 4 对 | 哪个操作决定下次启动能读到什么？ |

“重开应用”模拟从存档读回。模拟存档只在当前页面内有效，刷新、离开页面或重置实验都会恢复初始数据。

## 按课找原件

[Mobile CSP 教材网页、讲义和项目模板](mobile.json)分别记录。三份学生讲义均由课程原节直接指定。页码属于讲义，原网页保留原有入口。Google 文档可更新，表内的页数与 SHA-256 对应本次导出。若浏览器只提示下载，请用 PDF 阅读器打开，按下表的文件页定位。

| 题组 | 课堂任务 | 印刷页 | PDF 文件页 | 2025 年修订课标 |
| --- | --- | ---: | ---: | --- |
| V012 | [3.9 地图导览](https://runestone.academy/ns/books/published/mobilecsp/Unit3-Creating-Graphics-Images/Map-Tour-With-TinyDB.html) · [同步删除地点与坐标](https://docs.google.com/document/d/1I01RYFHYLnNQZX9UN8Gc8dC2nAzAcXx9TLIkeEO8_Ug/export?format=pdf#page=7) | 7 | 7 | 移动应用设计 2.6，第 35 页 |
| V013 | [7.6 云端投票](https://runestone.academy/ns/books/published/mobilecsp/Unit7-Using-Analyzing-Data/Clicker-App-with-CloudDB-optional.html) · [查询回执与变更通知](https://docs.google.com/document/d/1ovmfYBEnTdLSD5JnVVEvmMrtJcONSaYdwLHgn6Rv-08/export?format=pdf#page=7) | 未印 | 7 | 移动应用设计 2.7，第 35 页 |
| V014 | [7.5 数据地图](https://runestone.academy/ns/books/published/mobilecsp/Unit7-Using-Analyzing-Data/Data-Map-App.html) · [读取天气类别](https://docs.google.com/document/d/1B7XFoyVv8Dk6Ek-xlYzNkZCfCfc4RQ4yFQq6pmpv9Ps/export?format=pdf#page=9) | 未印 | 9 | 移动应用设计 2.7，第 35 页 |
| V015 | 3.9 地图导览 · [启动时读回两个标签](https://docs.google.com/document/d/1I01RYFHYLnNQZX9UN8Gc8dC2nAzAcXx9TLIkeEO8_Ug/export?format=pdf#page=6) | 6 | 6 | 移动应用设计 2.6，第 35 页 |
| V036 | [1956 年版《国际云图》卷一](https://cloudatlas.wmo.int/docs/ICA_1956-Vol_I_low_res.pdf#page=58) · 比较海陆风与积云的位置 | 39 | 58 | 地理野外实习 9.8，第 27 页 |

- **3.9** 在程序里按课选择“学生讲义”，一次练 V012 和 V015 两组共四题。离线卷可按题组号分开练。删除地点是讲义拓展第 1 项、网页第 2 项，查找时以任务名为准。
- **7.6 和 7.5** 讲义展示回调中的标签和值、天气列表首项中的字段。请求编号和缺测时的显示规则由题目另行给定。
- **V036** 沿岸积云的昼夜变化可对读[1975 年修订版卷一第 48 页](https://cloudatlas.wmo.int/docs/wmo_407_en-v1.pdf#page=72)和[2017 年数字版](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html)。两册纸本各自列页，数字版继续待核。详见[三版逐段对照](cloud.json)。

## 科学课标自测

打开 `science.html`。按“原登记年级”查教材登记，按“选题年级”选练习。“同点自测”29 组，另有 2 组沿已有科学知识点关联选题。两组均登记在八年级，V157 轮轴与绞盘选用九年级题，V158 针孔与光影选用七年级题。教师卷列出关联依据与教材页码。

[V147–V177](science.json)对应 19 张课标书影。课标页只定位学习要求，不能代替教材页。31 处原登记都保留在待核清单。教师答案分别在包内的 `teacher/answers.csv` 和 `teacher/science-answers.csv`。

## 哪些仍待核

与 [R774](../R774/remaining.json) 相比，仅 [V012–V015](pages.json) 补到本课讲义页。全科从 150 处降至 **146 处**，涉及 9 科、81 个版本与册次组合、139 个不同知识点。理科 88 处，包括科学 33、地理 27、生物 13、信息科技 11、化学 4。

- V016 的模拟器安装说明与 Welcome App 课堂任务不同。模板和嵌入教程能验证启动与点击后的响应，仍缺该课任务的分页原件。
- V020–V029 对应沪科教版[《算法初步》](https://web.archive.org/web/20260420055958/https://sste.com/books1/2979.html)和[《移动应用设计》](https://web.archive.org/web/20260420062916/https://sste.com/books1/2388.html)。[两份出版社存档](it.json)可核主编、书号与出版年月，未提供样章或附件。V029 与 V015 共用知识点，教材不同，分别核查。

## 复核

在仓库根目录运行。构建脚本默认核对现有文件，加 `--write` 重建压缩包和三张 CSV。交互测试需要 Node.js 和 jsdom。若有本次原件，可安装 pypdf 和 pypdfium2，将 `R775_EVIDENCE` 指向含 `main`、`mobile`、`geo`、`itcheck` 的存放目录，按各测试列明的文件名复验。外部教材、讲义及书影不随包分发。

```sh
python3 -B handoff/R775/build.py
python3 -B -m unittest discover -s tests -p 'test_r775*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r775_sessions.py target/release/jenny-knowledge
```
