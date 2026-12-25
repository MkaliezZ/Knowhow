# R717 · 一至九年级数学与英语分册选练

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R717/Knowhow-R717-grades-1-9.zip)按年级和学科分成 18 个目录。主表 23,143 道，分册补充题 72 道，合计 23,215 道去重题。录音需要联网，[离线导出方法](https://github.com/MkaliezZ/Knowhow/blob/main/docs/usage.md#grades-1-9)见使用指南。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R717/Knowhow-R717-handoff.zip)从分年级题包中选出 52 组、104 道题。解压到独立目录，把 student 文件夹发给学生，保留里面的 audio 文件夹。八年级的两段听辨录音可直接离线播放。教师按两位数组号在“教学索引”查教材、课标、关联和观察建议，在“答案”查解析。只做基础题时可筛选“任务”列，迁移题换个情境再做一次。
- [关联索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R717/Knowhow-R717-grade-routes.zip)覆盖数学 4,257 个、英语 5,234 个知识点。7,592 个点可直接跨科，1,899 个点先查一个同科点再跨科。高中索引仍用 [R713](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R713/Knowhow-R713-senior-routes.zip)。

分年级题包的 9,491 个知识点都能在“同页选练”表查到同年级教材和同页题组。9,409 组的两题指向同一课标条目，一、二年级英语另有 82 组配预备级课堂观察。“年级与学段”表中有 235 个点的同页题与常规选练引用不同条目，备课时按所选题号查原文。

## 新增知识点

[8 个新点](topics.json)各有一道基础题和一道迁移题。页码均为教材印刷页，题目由项目自编。

| 年级、教材 | 页 | 课堂追问 |
| --- | --- | --- |
| 二下人教数学 | 20 | 把除数和商的卡片交换，还要检查余数和哪个数的大小？ |
| 二下人教数学 | 59 | 一颗上珠与一颗下珠各表示多少？四颗珠能拨出哪些四位数？ |
| 二下人教数学 | 59 | 在高位空格填上和另一个数相同的数字后，还能不能比出大小？ |
| 四下人教数学（旧版与 2011 课标） | 75 | 可以在两家店分别买和只能选一家店，最省钱的买法一样吗？ |
| 四下外研英语（三年级起点） | 76 | 同名角色的台词分散在几行，哪个编号能帮助你接话？ |
| 四下外研英语（三年级起点） | 81 | 读到 All 时谁要一起说？下一句还要齐说吗？ |
| 六下北京数学 | 26 | 一辆车先走了一段，按速度比分配前要扣掉哪段路？ |
| 六下北京数学 | 26 | 一个顶点连着的三条棱和整个框架的十二条棱，该用哪个总长来分？ |

## 分册与学段

本批 [28 组分册题](pairs.json)含 22 组数学和 6 组英语。其中四下、五下数学各有一组在旧版与 2011 课标两种名称下指向同一原页，合并展示，保留两个选练入口。加上 [R716 的 8 组](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R716/math.json)，共 36 组。按“选练年级”使用。教师“分册补充出处”同时列出主年级与选练年级。

- 数学二上、二下共 14 组，覆盖两册所有已配题且主年级更高的栏目。二上第 26 页只用乘法或连加，至第 45 页再辨认两种除法里的“每盒几支”和“装满几盒”。二下第 59 页比较与相邻整百数的距离，不要求按四舍五入反求范围。可对照[数学第一学段第 18 页](https://tiesto-math.com/standard-2025.pdf#page=21)、[第 19 页](https://tiesto-math.com/standard-2025.pdf#page=22)及[数据分类第 37 页](https://tiesto-math.com/standard-2025.pdf#page=40)。
- 三下第 6 页观察指针转动，第 89、90 页用米和厘米比较跳高成绩、用元角对齐竖式。四年级估算和平均数练习区分有代表性的样本、实测零与漏记。五年级比较摸球机会，分数与小数互化时保留精确值。
- 九上第 50 页从抛物线与横轴的交点读方程的根，判断曲线在哪一段位于横轴上方。配题改挂到九年级图象判读点。原高中知识点保留其高中练习，不用高中解不等式的方法考查九年级学生。
- [外研四下第 76–81 页](plays.json)每页一组短剧阅读，修订 12 道题，使用短对话和中文问题。另有两个新点见上表。[初中英语理解题核查](grammar.md)对照 6 项课标检查了 147 道不同题的题型，逐页核对 16 组选练及修订项。修订 26 道题，更正 6 道题的 -ed 归属，译林八下 UNICEF 阅读改指第 101 页。
- 沪教五四六下、冀教七上、外研七下和外研五四八上共 [8 个 invite 词表入口](invite.json)改用词义题。选练时先让学生判断邀请的对象与活动。九年级仍可通过原题练习假设条件。

## 交接与验证

[本版状态](state.json)以 R716 为基线。新入库 48 题，其中 16 道用于新知识点，32 道用于数学分册。原有 38 题更新题面或答案，历史版本供未完成的练习使用。[新增关联](links.json)含同科 13 条、跨科 24 条。原有 30 条跨科查阅路径改变，其中 4 条缩短。点击教师表中的原文链接查阅依据。

[指定版本待核清单](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R716/catalog.md)仍含新版 PEP 六下英语 20 处和 [Ratio Sharing](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R711/ratio.md) 1 处。复查了[标为 2026 年 11 月的六下预览](https://www.yeyulingfeng.com/wendang/91712304.html)，版权页和编写说明指向 2013 年版。其他版本有配套练习，不能据此填写指定版本的印刷页。后续继续逐题核查跨年级选练，优先查词表迁移题是否额外要求更高年级的语法。

单独下载教学包后，若原 ZIP 在解压目录的上一级，可在解压目录运行 `python3.13 verify.py ../Knowhow-R717-handoff.zip`。核验无需联网。

脚本使用 Python 3.10 引入的严格配对检查。以下示例在仓库根目录用 Python 3.13 运行。仓库中的 [build.py](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R717/build.py) 可用分年级题包和仓库录音重建教学包。

```sh
python3.13 handoff/R717/verify.py handoff/R717/Knowhow-R717-handoff.zip --grades handoff/R717/Knowhow-R717-grades-1-9.zip --previous handoff/R716/Knowhow-R716-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r717*.py'
cargo build --release --locked
python3.13 tests/check_r717_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
