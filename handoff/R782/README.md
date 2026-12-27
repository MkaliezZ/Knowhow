# R782 · 模拟器验收与排障

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R782/Knowhow-R782-handoff.zip) · [题组与课标](review.csv) · [新增题目定位](pages.json) · [课程原件](mobile.json) · [待核清单](remaining.csv)

## 课堂使用

1. 解压后打开 `emulator.html`，点“启动两边”，再点击任一侧的标志。两边运行同一套操作。比较启动和点击时的界面、声音请求与播放结果。模拟器只用文字表示声音，不能据此判断真实设备的音量。
2. 关闭应用，再启动，重复三轮。每次启动和点击分别记一行。若只记三轮的总声数，会漏掉什么情况？
3. 学生打开 `index.html`，用下拉菜单或“上一组”“下一组”切换。前三组可以用“对读”链接互相切换。若单独分发学生材料，仅复制 `index.html`、`emulator.html` 和 `reader.css` 到同一文件夹。
4. 教师打开 `teacher.html`，可以核对本组或逐题展开解析。打印教师卷时会自动展开本组解析。发给学生的纸卷请从学生页打印。题号与答案另见 `teacher/answers.csv`。

练习包可离线使用，访问 `sources.html` 中的外部原件需要联网。包内收录高三信息科技 **7 组 14 题**，本轮新增 2 题。课标条款均属[选修模块 2 移动应用设计](../../content/standards/information-technology-senior.md)。

| 题组 | 依据 | 任务 | 内容要求 |
| --- | --- | --- | --- |
| V016 | [教师排障讲义](https://docs.google.com/document/d/1oR6GE5Kr3m9IxvsZp-xrWbUkJVgqtEE0p8qVZ9zKX4o/export?format=pdf#page=1)，PDF 第 1 页，无印刷页号 | 记录声音请求和播放结果，设计补测步骤 | 2.3 |
| V016-web | [学生网页第 1.4 课](https://runestone.academy/ns/books/published/mobilecsp/Unit1-Getting-Started/App-Inventor-Setup.html) | 复现输入故障，确定振动的实测范围 | 2.3 |
| V016-book | [清华大学出版社读本第 8 页](https://www.tup.tsinghua.edu.cn/upload/books/yz/067049-01.pdf#page=8) | 从已知状态重放操作，选择成像测试设备 | 2.3 |
| V012、V015 | [地图导览讲义](../R775/pages.json)，印刷第 7、6 页 | 删除配对项，重开后检查本地记录 | 2.6 |
| V013、V014 | [云端投票与数据地图讲义](../R775/pages.json)，PDF 第 7、9 页 | 核对请求次序和返回字段 | 2.7 |

## 理科原件核查

本轮复核 16 处。原登记是否有同版页码和能否找到其他教学材料分开记录。[全科清单](remaining.json)仍有 **144 处**，涉及 9 科、79 个版本与册次组合和 137 个知识点，其中理科 **88 处**。英语、数学未改动。

- **V016**　[教师指南第 28 行](https://github.com/MobileCSP/teach-mobilecsp/blob/06513ae8314df9893691476c42ea0fb1885e4523/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L28)直接链接排障讲义。核对两套源稿共 268 个 RST 文件，只有教师指南链接这份文件。声音限制只适用于讲义举例的环境。欢迎应用的启动与点击任务来自学生课文，未将讲义页数填入学生版。
- **V020–V029**　[沪科教版两册选修](book.json)核至书号和项目目录。出版社列出的 18 项练习均属必修册。仍需选修《算法初步》《移动应用设计》的项目正文和页脚。
- **V031、V032**　[LearnChemE](chem.json)讲解和小结可核对反应器与全流程的计算边界，以及回流与出料的去向。网页的例题和课堂另设的流量分别记录。
- **V052**　[NASA 遥感图文](color.json)逐节核对旧站 6 个网页与现站全文。阿尔及利亚两幅图在旧站第 6 个网页，网页序号不能当作印刷页。
- **V055**　[物种调查论文](journal.json)核至作者摘要。8% 的统计对象是已研究物种，须同时考虑纬度和海拔两个维度。文章编号与总页数均不能定位原刊页。
- **V205**　[潮汐图书目](lunar.json)对照初审年份和两种书号。图书馆书目可核出版年，图 2.28 所在书页的印次与页码仍待确认。

## 本地复核

在仓库根目录运行。网页交互测试需要 Node.js 和 jsdom。若有原件缓存，将 `R782_EVIDENCE` 指向包含 `main`、`book`、`journal` 和 `lunar` 子目录的缓存根目录，并安装 pypdfium2。未提供缓存时，原文件回放会跳过。

```sh
python3 -B handoff/R782/build.py
python3 -B -m unittest discover -s tests -p 'test_r782*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r782_sessions.py target/release/jenny-knowledge
```
