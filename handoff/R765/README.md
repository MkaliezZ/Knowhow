# R765 · 理科原件索引与二叉树选练

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R765/Knowhow-R765-handoff.zip) · [理科原件索引](sources.csv) · [本轮教材对照表](review.csv) · [全科待核清单](../R764/remaining.csv)

本轮把五科待核来源与其他用书放在同一张表里。新增 1 组高中信息科技选练，含 2 道题和逐步演示。

## 查原件和题号

解压后打开 `sources.html`，可以按学科、登记号、书名和是否有另册参考筛选。表中的“原登记”保留当时的出处与待核理由。“另册参考”给出同一知识点在其他材料中的页码或报纸版次。展开可看基础题和迁移题的编号。检索与演示均可离线使用，原件网站需联网。

| 学科 | 原登记待核 | 有另册对读页 |
| --- | ---: | ---: |
| 科学 | 33 | 33 |
| 地理 | 27 | 27 |
| 信息科技 | 15 | 15 |
| 生物 | 13 | 11 |
| 化学 | 4 | 4 |
| 合计 | 92 | 90 |

90 条对照去重后为 87 组题。V015 和 V029、V038 和 V043、V205 和 V206 分别共用一组。V134、V143 保留原登记，未列另册页码。原登记含 48 处未见分页的网页、31 处课标补充、11 处目录或索引、1 处待核图页和 1 处观测数据。另册页码不移入原登记，全科仍有 170 处待核。

## 二叉树的空位和次序

1. 打开 `index.html`，查看 V026。给学生单独发 `student` 文件夹。教师卷、学生卷各打印一页，答案在 `teacher/answers.csv`。
2. 打开 `tree.html`。按“下一步”顺序读取字母和空位标记，先判断 D、C 各是哪一侧的孩子，再切换中序、后序，比较根节点在哪一步记入。
3. [本轮用书](alternates.json)为沪科教版《选择性必修 1 数据与数据结构》。第 90 页对应国家平台第 97 图。单元练习第 1、3 题分别涉及后序编码和带空位标记的先序记录。两道新题独立设置树形、数字和符号。原有的[第 88 页练习](../R754/review.csv)继续保留。
4. 选练按高二教材定位，高三复习。对应[高中信息科技课标](../../content/standards/information-technology-senior.md)选修模块 1 内容要求 1.4，印刷第 33 页、PDF 第 36 页。选修 1《算法初步》的[出版社目录](https://www.sste.com/index.php/books1/2979.html)尚缺同册正文，不能以选择性必修 1 的第 90 页代填。

## 补查原始资料

- [V055 物种调查](geography.json)比对[论文摘要](https://pubs.usgs.gov/publication/70256048)和作者公开的[结果表](https://figshare.com/articles/dataset/Species_Results/23722038)。按表中四列试算，188 行同时符合四个边缘条件。分母选全部 1,319 行或字段齐全的 884 行会得到两个不同的比例。公开表无法还原逐项研究的筛选步骤，两种试算都不能替代论文报告的 7.8%。数据表和刊本印刷页分别登记。
- [V205《宇宙与地球》](tide.json)新增编委页与版权页的交叉核对。书影版权页标明 2005 年 6 月第 1 版，未找到图 2.28 的同版页脚。另册的潮位图仍按 [R753](../R753/README.md) 查阅。

## 本地复核

`build.py` 默认比对练习包和公开表格，添加 `--write` 可重建。原件缓存不随包分发。可设置 `R765_EVIDENCE` 和 `R765_GEO_EVIDENCE` 回放原件核验。演示测试使用 Node 与 jsdom。

```sh
python3 -B handoff/R765/build.py
python3 -B -m unittest discover -s tests -p 'test_r765*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r765_sessions.py target/release/jenny-knowledge
```
