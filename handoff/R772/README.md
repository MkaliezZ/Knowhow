# R772 · 算法初步与移动应用设计

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R772/Knowhow-R772-handoff.zip) · [项目与三版课标](review.csv) · [理科原件复核](science.csv) · [全科原册待核清单](remaining.csv)

高三信息科技新增 **10 组 20 道原创题**。每组一道基础题、一道迁移题，按上海科技教育出版社两册选修教材的项目目录选练。现有高中信息科技 126 个知识点、554 道诊断题，515 道由课标条款直接引用。英语和数学未改动。

## 课堂选练

1. 解压后打开教师卷 `index.html`。搜 `1.5`，可选出钱币支付、识别假币、爬楼梯与购物篮、四皇后这四组。点“核对所选”统计当前筛选范围内的答题情况。切换课标版本可查看各版印刷页和文件页。
2. 单独给学生发 `student` 文件夹。两卷都可筛选、作答和按组打印。每组一张 A4 纸。教师卷打印时展开答案和解析，另附 `teacher/answers.csv`。题目和答题功能均可离线使用，打开外部原件需联网。
3. 试做 V029。用虚构标签保存一条记录，退出后离线重开。把读不到数据时返回的默认值改成另一个图案，再读原标签。要求学生解释为什么第一次看到预期图案还不足以证明保存成功。全程使用模拟数据。

## 出版社目录与课标

[《算法初步》](https://www.sste.com/index.php/books1/2979.html)于 2022 年 9 月出版，书介标明依据 2020 年修订课标。[《移动应用设计》](https://www.sste.com/books1/2388.html)于 2020 年 10 月出版，书介标明依据 2017 年版课标。两册均由郑骏主编。题目按项目主题设计，给出的数据和情境均为课堂自拟。

| 组号 | 目录项目和题目重点 | 条款 | 2017、2020 课标印刷页 | 2025 课标印刷页 |
| --- | --- | --- | ---: | ---: |
| V020 | 十二、十三 · 排序比较次数与去重空间 | 1.6 | 35 | 33 |
| V021 | 七 · 用反例检验贪心支付 | 1.5 | 35 | 33 |
| V022 | 八 · 分组称重与合并子问题的解 | 1.5 | 35 | 33 |
| V023 | 三 · 用秦九韶算法检查系数和运算记录 | 1.3 | 34 | 33 |
| V024 | 九 · 复用台阶走法和购物篮计数 | 1.5 | 35 | 33 |
| V025 | 十 · 四皇后的回溯与状态恢复 | 1.5 | 35 | 33 |
| V026 | 五 · 文件目录和表达式二叉树的后序遍历 | 1.4 | 35 | 33 |
| V027 | 七 · 对照购物页面、本机记录与分享内容 | 2.8 | 37 | 35 |
| V028 | 一 · 评价手机预约改变了哪些环节 | 2.1 | 36 | 34 |
| V029 | 六 · 退出、重开、读取和检查默认值 | 2.6 | 37 | 35 |

[对照记录](editions.json)保存两个出版社书目、各版原件的 SHA-256 和七条要求的文字核对结果。2017 和 2020 两版对应七条去除空白后相同。2025 年修订本调整了 1.3 的算法举例和 1.6 的措辞。三版都列举了秦九韶算法。

- [教育部 2017 年版发布包](https://www.moe.gov.cn/srcsite/A26/s8001/201801/t20180115_324647.html)中的信息技术文件为 ZW18-100。印刷第 37 页在包内 PDF 第 47 页，另可直接打开[海淀区扫描件第 46 页](https://zyk.bjhd.gov.cn/jbdt/auto4489_51785/zdly/bzxzf_59592/201811/P020181128389127468622.pdf#page=46)。
- [教育部 2020 年修订版发布包](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)第 11 份与[人教社 PDF](https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517521187437000.pdf#page=43)逐字节相同。印刷页加 8 得文件页。
- [2025 年修订本](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945045625ea9/1766130774_1552_68070.pdf#page=36)使用“信息科技”学科名。印刷页加 3 得文件页。本轮题目按该版 7 条既有要求登记一次。
- [教育部教学装备配置标准](https://www.moe.gov.cn/srcsite/A06/s3732/202507/W020250701322477433806.pdf#page=59)第 51–53 页给出算法与移动应用的教学活动，第 56 页列出器材。教师可展开“版本差异与活动建议”，查看[各项活动的适用范围](equipment.json)。

## 理科原件的核查结果

理科 92 处待核中有 31 条课标补充，另有 48 条网页和 1 条观测数据。[49 条记录](science.csv)共用 43 份文件。与 R770 对比，33 份逐字节相同，另 10 份内容或页面结构有变化。114 个定位词全部命中。[7 份文件的 12 个 PDF 直链](science.json)指向旧版图谱、另册教程、资料清单等。V059、V060 共用同一来源，统计链接数时按来源去重。

其余 **12 处仍缺原件**，承接 [R771 清单](../R771/science.csv)。

- V020–V029 两册选修教材尚缺同版版权页和正文。《移动应用设计》目录列出项目一、六、七的起页 2、81、106，供检索使用。三版课标页和装备标准页均未写入教材正文页。
- V055 [刊方预览入口](https://www.researchgate.net/publication/382147113_Insufficient_and_biased_representation_of_species_geographic_responses_to_climate_change)的检索文本可见文章编号 e17408 和首页标记。本次未取得能独立复核的原页。[耶鲁大学收录的 2022 年论文](https://elischolar.library.yale.edu/library_map_prize/14/)为同一作者的早期研究，详见[论文版本记录](article.json)。
- V205 [公示名单第 94 个文件页](https://player.nxeduyun.com/uploads/editor/2019/11/29/15749886061350.pdf#page=94)列有《月相和潮汐变化》的两条教学记录。[课堂实录目录和教学资料](tide.json)可以帮助查找章节，尚未见 2005 年版图 2.28 所在整页的印刷页码。

全科原册待核仍为 **152 处**，沿用 R771 的 9 科、83 个版本与册次组合、144 个知识点。包内只含原创练习、对照表、来源链接和核查记录。

## 复验

在仓库根目录执行以下命令。给构建脚本加 `--write` 可重建三张公开表和离线包。

```sh
python3 -B handoff/R772/build.py
python3 -B -m unittest discover -s tests -p 'test_r772*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r772_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

浏览器交互自动化用 Node.js 与 jsdom。原件复验按测试中列出的文件名读取 `R772_EVIDENCE` 下的 `main`、`it`、`geo`、`other` 四个目录，PDF 文字层使用 pypdfium2。未准备原件时，相关本地文件检查会跳过。
