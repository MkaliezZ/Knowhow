# R763 · 从图表找依据

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R763/Knowhow-R763-handoff.zip) · [教材对照表](review.csv) · [教材与课标原件记录](pages.json) · [待核清单](remaining.csv)

**5 组，10 道新题**。小学科学 3 组，高中体育与健康、思想政治各 1 组。每组各有一道基础题和一道迁移题。原册的印刷页、PDF 页和平台图号分别登记。

## 如何使用

1. 解压后打开 `index.html`，按教材年级、建议复习年级、学科或组号找题。点击“展开题目”查看讲解，也可下载 `teacher/answers.csv` 按题号核对。
2. 给学生单独发 `student` 文件夹。打开 `student/index.html` 即可答题或打印。师生卷各 5 页，每组一页。筛选教材十年级可看到体育与健康和思想政治两组。按建议复习年级查，这两组分别在十年级和十二年级。
3. 教师点击“小槽接水活动”，也可以打开 `channel.html`。先把杯子放在左边，点“倒水”。只换旗子，观察接水结果。再换高低，保持杯子不动，看看这次水落在哪里。把杯子移到新的低端再试。活动、答题和打印可离线使用，查看原件网站需要联网。

## 教材和课标

| 组号 | 教材 | 印刷页 | PDF 页或平台图号 | 课标印刷页 | 建议复习年级 | 任务 |
| --- | --- | ---: | --- | ---: | ---: | --- |
| V182 | 人教/鄂教版三上，2017 课标 | 11 | PDF 14 | 10 | 6 | 对照研磨食物的漫画，分清食物碎块和肠壁的表面 |
| V183 | 人教/鄂教版三上，2017 课标 | 24 | PDF 27 | 19 | 3 | 从过滤时的液面位置判断水能否绕过纸边，再看哪次滴水对照需要重做 |
| V187 | 人教/鄂教版二上，2017 课标 | 45 | PDF 48 | 9–10 | 2 | 按图中小船的倾斜方向摆槽，预测水流方向 |
| V009 | 粤教版高中体育与健康必修全一册 | 56 | 平台第 63 图 | 16 | 10 | 从每包和每 100 克两栏中找出整包能量，核对储存证据是否齐全 |
| V095 | 统编版高中思想政治必修 2《经济与社会》 | 28 | PDF 33 | 33 | 12 | 区分欠税统计和实际清偿记录，对比标价、现购与补缴 |

- [科学](../../content/standards/science.md)的[二年级上册](../../content/textbooks/science-pep-hubei-grade2-upper-legacy.md)和[三年级上册](../../content/textbooks/science-pep-hubei-grade3-upper-legacy.md)分别有 17、28 个在库知识点，均已配同册题组。三上两个定位各有同版备用页，文件摘要与原登记一致。V187 的课标条目跨两页，对照表按先后顺序列出两个书影链接和摘要。
- [体育与健康](../../content/textbooks/physical-education-senior.md)核对了平台第 1、3、6、63 图。第 3 图版权页标明 2019 年 8 月第 1 版、2026 年 8 月第 13 次印刷。书中截取的是营养标签，实际批次的储存记录由题目另给。2021 年第 5 次印刷的历史记录仍按当时版本查阅。
- [思想政治](../../content/standards/politics.md)用高一教材的信用报告局部复习高三选修《财经与生活》。图中 800 元是统计时尚欠的税款。商品价签、购物和补缴凭据由练习另给。

## 证据范围

V182 原图没有放大肠壁，V183 原图讲过滤，V187 原图展示船舱进水。食物与肠壁的局部对照、屋顶挡雨试验、敞槽和杯子均是课堂设例。V182 与 [R762 的 V199](../R762/README.md)对应同一知识点，前者读消化漫画，后者读细线模型。V187 和 R762 的 V186 使用同一张船舱照片，分别考查高低方向与材料沉浮。原题与旧登记均保留，新增页码只用于本轮新题。

## 尚待核对

从 [R762 的 177 处登记](../R762/remaining.json)中移出上表 5 处，[余下 172 处](remaining.json)保留旧编号和原始理由。其中科学 35、地理 27、信息科技 15、生物 13、化学 4，共 94 处。早期[优先清单](../R754/priority.csv)中英语 20 处、数学 1 处均已包含在内。本轮两科未改。

[原件检索记录](search.json)另列 9 个入口。V205 核查了 4 份公开文件清单与 2 处同名目录，未确认 2005 年人教版《宇宙与地球》的版权页、图 2.28 和印刷页脚。V037 对读东北林业大学凉水实验林场《凉水观星记》的八月、九月和十月篇。九月篇的第 03 节是网页小节，未据此补印刷页。

## 本地复核

构建脚本检查压缩包和公开表格，加 `--write` 可重新生成。设置 `R763_EVIDENCE` 后可以从本地原件目录回放摘要核查。交互测试需 Node 和 jsdom。原教材、课标和原始网页缓存不随包分发。

```sh
python3 -B handoff/R763/build.py
python3 -B -m unittest discover -s tests -p 'test_r763*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r763_sessions.py target/release/jenny-knowledge
```
