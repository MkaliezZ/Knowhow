# R749 · 科学、地理与思想政治

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R749/Knowhow-R749-handoff.zip) · [逐组核查表](review.csv) · [原册待核清单](remaining.json) · [返回首页](../../README.md)

## 课堂使用

解压后，教师打开 `index.html`，按学科、教材年级、建议复习年级或组号筛选。展开题目可查答案、讲解和复习建议。练习与打印均可离线使用，访问原件需要联网。教师打印稿含答案。

给学生只发 `student` 文件夹。用浏览器打开其中的 `index.html`，选择一组或多组作答。每组一页，先做基础题，再做迁移题。重置筛选时保留本页选择，重新打开文件会清空选择。需要保存记录时请使用[本地服务](../../docs/usage.md)。

| 学科 | 组数 | 新题 | 试一试 |
| --- | ---: | ---: | --- |
| 小学科学 | 6 | 12 | 搜 V194，找出两张饼图各自表示的整体。再看 V195，讨论某个样方没有落叶时怎么记录。 |
| 高中地理 | 2 | 4 | 搜 V052，根据图例读假彩色影像。换到 V054，从仪器有没有主动发射微波判断资料类型。 |
| 高中思想政治 | 4 | 8 | 搜 V064，区分收到岗位信息、已就业和留在同一岗位。 |
| 合计 | 12 | 24 | 每组对应一个在库知识点，两题共用一条课标。 |

建议复习年级取教材年级与知识点主年级中的较高值。例如 V199 的教材在四年级，知识点在六年级。选“教材四年级”和“复习六年级”可单独打印这组纸管模型题。V194 和 V195 也建议在六年级复习。

## 资料如何计数

**指定来源补齐 3 处**。[专题阅读记录](pages.json)列出材料的原始版本、原页、核对范围和课标。下列三项都给已有的高中思想政治知识点配题。指南和准则是阅读材料，不增加知识点数量。

| 组号 | 资料与位置 | 学生要判断什么 |
| --- | --- | --- |
| V064 | [求职能力实训学员班管理指南（暂行）附件 10](https://rst.fujian.gov.cn/zw/zfxxgk/zfxxgkml/zyywgz/jycj/202502/P020250221423370381427.pdf#page=28) · 印刷第 27 页，PDF 第 28 页 | 培训机构用表格记录 1 周、3 个月、6 个月的就业状况和服务需求。课上用虚构数据评价培训成效。两次就业人数一样，仍要查每个人的岗位与起止时间才能判断留任。 |
| V084 | [法官职业道德基本准则第十三、十六条](https://fgw.sh.gov.cn/cmsres/e1/e164f870071c4a11a2a41c220c9ca3f4/86dab4c072cf6279c82160da6e7afedc.pdf#page=3) · PDF 第 3 页 | 在模拟案例中分别核对回避、单独会见和交往记录。 |
| V085 | [同一准则第九、十条](https://fgw.sh.gov.cn/cmsres/e1/e164f870071c4a11a2a41c220c9ca3f4/86dab4c072cf6279c82160da6e7afedc.pdf#page=2) · PDF 第 2 页 | 在模拟案卷中分别查找事实依据、双方回应机会与采信理由。 |

V084、V085 引用同一份准则的不同条文。上海市发展改革委公开的两份 PDF 均无印刷页号，只登记文件页序。将两份正文与[最高人民法院原文](https://www.court.gov.cn/zixun/xiangqing/2241.html)逐条核对，去掉空白后 30 条正文一致。`text_check` 记录正文起止、字符数和摘要，文件本身另列 SHA-256。

**另册选练 9 组**。[另册登记](alternates.json)的页码仅用于表内所列版本，保留原指定来源的待核记录。

| 组号 | 本次采用的版本与印刷页 | 练习内容 |
| --- | --- | --- |
| V180 | 青岛版二上第 8 页 | 根的分叉与土壤固定 |
| V189、V191 | 苏教版六上第 30 页、五上第 12 页 | 连续沉积的先后、镜面两侧的对应位置 |
| V194、V195 | 教科版五下第 43 页、六下第 22 页 | 水资源图表的整体与部分、预先确定调查区域 |
| V199 | 教科版四上第 46 页 | 用展开面积解释内壁褶皱的作用。V182 与 V199 共用一个知识点，四上只配一组，两处三上记录分别保留。 |
| V052、V054 | NASA《Tour of the Electromagnetic Spectrum》2016 年第 3 版[第 17 页](https://science.nasa.gov/wp-content/uploads/2023/08/tour-of-the-ems-tagged-v7-0.pdf#page=21)、[第 12 页](https://science.nasa.gov/wp-content/uploads/2023/08/tour-of-the-ems-tagged-v7-0.pdf#page=16) | 假彩色图例、主动与被动遥感 |
| V069 | 中国戏曲学院网站所载[2022 年修订文本第 5 页](https://jj.nacta.edu.cn/docs//2024-10/709dc19ef69b42d4b7c3d38a38e2b63b.pdf#page=5) | 组织宗旨与具体做法。排印本去掉页码和空白后与原网页正文一致，页码归排印本。 |

[地理对读](geography.json)另列两项。V053 的原任务以 2023 年 2 月 1 日为起点，另一份 NASA 分屏图从 3 月 13 日开始，两图不能互换。V055 可核对论文摘要，未取得正式刊本页面。两项均未计入学生卷或已配记录。

## 教师对读

教师表顶部点“教师对读”，或打开 `reading.html`。这里另有 4 组、8 道口头题，随页附参考答案。学生卷和主库题量均不含这些题。核对原件可查 `teacher/comparisons.csv`。

| 对读 | 可查的材料 | 提问角度 |
| --- | --- | --- |
| [V206 科学](tides.json) | 香港天文台[实测年度摘要第 126 页](https://www.hko.gov.hk/tc/publica/smo/files/SMO2023.pdf#page=126)及[潮汐预报第 66 页](https://www.weather.gov.hk/en/tide/tide_tables/2023/files/TideTable2023.pdf#page=43) | 同一站的实测时间和预报时间能互换吗？整点数据中 720 条记录有 719 个有效值。两套高度基准的换算尚未核实，不能直接相减。 |
| [V033 化学](chemistry.json) | [美国能源信息署 2018 年 5 月报告第 4 页](https://www.eia.gov/analysis/studies/electricity/batterystorage/archive/2018/pdf/battery_storage.pdf#page=10)和 2017 年 10 月、12 月月报 | 怎样区分计划新增和已在运的功率？给定供电时间后，储能量够不够？ |
| [V135 生物](biology.json) | [福建省 2024 年第 1 号公告及名录第 2 页](https://lyj.fujian.gov.cn/zwgk/zygl/202402/P020240204617944705949.pdf#page=2) | 查到名录中的名字能否确认观察到的鸟种？怎样分别记录网页发布时间和公告落款？ |
| [V146 生物](biology.json) | 黑龙江省文化和旅游厅转载的[12 月 13 日](https://wlt.hlj.gov.cn/wlt/c114172/202412/c00_31792554.shtml)和[12 月 16 日](https://wlt.hlj.gov.cn/wlt/c114165/202412/c00_31793121.shtml)报道 | 对读同一面纪念墙的两篇报道，区分纪念物数量和已查明的身份记录。 |

[高中信息技术 V020–V029](information-technology.json)另核上海科技教育出版社的[《算法初步》](https://www.sste.com/index.php/books1/2979.html)与[《移动应用设计》](https://www.sste.com/books1/2388.html)。封面能核实书名和出版社，目录能定位项目。两页 HTML 的摘要与 R745 不同，复查书号、出版月份和项目一致。目录中的起页没有用作题目页码。公开资源中的必修和选择性必修与这两册选修书不同，十处尚缺正文页。

## 教师用表

- `review.csv` 把 12 组题号、年级、教材或资料页码、课标原件放在同一行。分科说明见[科学](../../content/standards/science.md)、[地理](../../content/standards/geography.md)、[思想政治](../../content/standards/politics.md)。
- `teacher/answers.csv` 列 24 道题的选项、答案和讲解。`teacher/sources.csv` 分列印刷页、PDF 文件页、平台图号和文件摘要。`teacher/reading.csv` 收录两项地理对读。
- `teacher/routes.csv` 按[原有关联](routes.json)列出同科 10 条、跨科 6 条，含先学 13 条、后续 3 条，指向 32 道不同的在库题。V194、V195 暂无同时符合原页、共同课标和复习年级的题对。复习题不计入 24 道新增题。
- `teacher/originals.csv` 沿用 [R740 的 227 个编号](../R740/remaining.json)。R745、R746、R748、R749 分别配齐 9、6、8、3 处。余下 201 处分布在 11 科、113 个版本与册次组合，涉及 184 个不同知识点。已有另册练习的 17 处也在待核范围内。
- `teacher/priority.csv` 列出[一至九年级数学和英语的 21 处原页核对记录](priority.json)。V109 原站仅有网页栏目。V224–V243 所需的新版 PEP 英语六下 20 个活动，现有样本正文第 2–7 页不足以定位，国家平台所见旧审定本页码不能移用。本次未修改这两科的教材、题库或课标。

## 复核和重建

在仓库根目录运行。默认核对已有文件，使用 `python3 -B handoff/R749/build.py --write` 可重建核查表和练习包。重建依赖仓库内 R745、R746 的排版工具、R748 的模板和归档表。

```sh
python3 -B handoff/R749/routes.py --check
python3 -B handoff/R749/build.py
python3 -B -m unittest discover -s tests -p 'test_r749*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r749_sessions.py target/release/jenny-knowledge
```
