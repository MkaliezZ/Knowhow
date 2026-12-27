# R786 · 小学科学逐课练习与高中历史读本

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R786/Knowhow-R786-handoff.zip) · [小学科学逐课索引](lessons.csv) · [题组索引](review.csv) · [阅读与配题对照](readings.csv) · [课标对应](standards.csv)

## 从一页教材找到练习

解压后打开 `index.html`，选“五年级下册”，搜索“印刷第8页”。第 3 课《四季的形成》从第 7 页读到第 9 页。第 8 页属于这一课，搜索结果列出课内全部 5 组练习。选择 `S5B-03-4`，配题页会单独显示第 9 页（PDF 第 12 页）。按课找活动也可搜“四季的形成”。

教师打开 `teacher.html`，可查看原件、课标和解析，核对当前作答，或打印选中的一组。给学生分发 `index.html`、`reader.js` 和 `reader.css` 三个文件即可。在题组间切换会保留作答，刷新或关闭页面会清空记录。做题、批改与打印可离线使用，查原书需要联网。

| 组号 | 教材 | 核对重点 |
| --- | --- | --- |
| S5B-03-1 | 科学五下第 7 页 | 比较入射角度与受热面积。第 10 页是单元回顾。 |
| S5B-16-1 | 科学五下第 61 页 | 用测力计比较装置，记录改进依据。第 62 页另列工程任务的主要环节。 |
| H5-01 | 高中历史《文化交流与传播》 | 第 2 页读文明起源，第 87 页查遗址入选世界遗产名录。讨论玉琮的出土组合还需要考古材料。 |
| H5-09 | 高中历史《文化交流与传播》 | 改查第 14 课第 81 页的大学校史。西南联大迁校及合班情况须另据档案。 |

## 核验范围

[17 册学生用书](sources.json)对应[539 处阅读入口](locations.json)，覆盖 438 个知识点。每条记录保留原平台链接、题号和更新后的正文链接。练习包不分发教材文件。

- 小学科学 12 册共 191 课、758 个正文页。核对目录、各课标题和每页页脚后，518 处课节入口均可打开课首页。五下第 3 课和第 16 课调整末页，涉及 8 处入口。三下第 18 课止于第 95 页，第 96–97 页为《车的动力》专栏。
- 高中历史 5 册共 21 处入口，对应 19 个印刷页。两处可直接核对部分教材事实，另外 19 处用作课堂背景，其中一处调整课次。配题页可能属于另一课。
- 科学 483 组、历史 21 组，每组各有一道基础题和一道迁移题。有些题目跨活动复用，1,008 个题位共用 964 道已有题，含 17 个带图题位。题库总量不变。
- 169 组的用书年级和知识点主年级不同。课标表区分题组、单题和知识点对应。201 组目前没有直接登记的课标条款，教师版单列提示。

[原版配题待核清单](../R785/remaining.csv)保留 143 处，其中理科 87 处。小学科学的课首页与已有活动页属于相同的版本和册次，未抵减其他原件的缺口。英语和数学未改动。

[人教社旧站档案](tide.json)的第 64 个导航项标为 59。对应网页链接的图片尚未取得，不能据此确定[潮汐图 2.28](../R785/tide.json)的印刷页。[沪科教版信息技术](it.json)两册按 ISBN 和题名继续核查，仍缺 10 处同版正文。

## 本地验收

在仓库根目录执行。Windows 下给可执行文件加 `.exe`。

```sh
python3 -B handoff/R786/build.py
python3 -B -m unittest discover -s tests -p 'test_r786*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r786_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

构建脚本默认校验交接包和四份 CSV，加 `--write` 重建。交互测试需要 Node.js 和 jsdom。原件复核需要 pypdfium2。设置 `R786_EVIDENCE` 后，按 [sources.json](sources.json) 的文件名将教材放在该目录下的 `main/originals/`，分别将信息技术检索资料和人教社档案放在 `it/` 和 `tide/`。归档网站的检索结果可能更新，摘要仅用于核对本次所见副本。
