# R748 · 科学、物理与生物

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R748/Knowhow-R748-handoff.zip) · [逐组核查表](review.csv) · [原册待核清单](remaining.json) · [返回首页](../../README.md)

## 课堂使用

解压后，教师打开 `index.html`，按教材年级、建议复习年级、学科和关键词组合查找。点“展开题目”查看答案和讲解。打印教师表会包含答案。题目和核查说明可离线使用，打开原件链接需要联网。

给学生只发 `student` 文件夹。打开其中的 `index.html`，按组号选题或打印。每组一页，先做基础题，再做迁移题。清除筛选会保留本页已选答案，重新打开页面会清空作答。需要保存诊断记录时请使用[本地服务](../../docs/usage.md)。

| 学科 | 组数 | 题数 | 可以怎样用 |
| --- | ---: | ---: | --- |
| 科学 | 13 | 26 | 选 V186，比较大小相同的实心样品。再换一组记录，选出可以公平比较两种材料的一对样品。 |
| 物理 | 83 | 166 | 选 PH071，区分图上已有的直线与课文要求补画的直线。对照 PH082 和 PH083，辨别平面镜与凸透镜题各自考什么。 |
| 生物 | 3 | 6 | 选 V127，先找比较对象，再判断数据能支持多大范围的结论。 |
| 合计 | 99 | 198 | 新增 32 道题。物理沿用原有题号、选项和答案。 |

教材年级决定在哪册选题，知识点主年级决定题库分年级统计。建议复习年级取两者中较高的年级。V192 用五上材料供六年级复习，V193 用六上材料复习五年级知识，V196 用四下材料复习三年级知识。另册选练按所用教材的年级登记。

## 教师文件

| 文件 | 用途 |
| --- | --- |
| `review.csv` | 99 组目录。按组号查版本、章节、教材定位、课标原件和两个题号。 |
| `teacher/routes.csv` | 95 条同科和 33 条跨科复习建议。标明关联方向、原页、课标、配图需求和题号。 |
| `teacher/answers.csv` | 每题一行，含选项、答案、讲解和考查范围。 |
| `teacher/originals.csv` | 沿用 R740 的 227 个编号。原册练习、无印刷页号的配套文件和另册选练分列。 |
| `teacher/sources.csv` | 教材、课标、机构原文等核对入口和文件 SHA-256。网页后续可能更新。 |
| `teacher/reading.csv` | 15 项科学原册查证、4 项化学网页、11 处地理年报和 6 幅云图旧版附图对读，均保留原登记的待核状态。 |
| `extension.html` | V195 红树林垃圾分布、V201 回流管两组教师拓展。网格抽样和单向门由题目另设。四题单列，不进入题库和学生卷。 |

## 怎样选关联题

展开教师表的题目，可以在讲解下方看到“关联复习”。“先学”指向本题的前置知识，“后续”指向可以接着学的知识。打印时隐藏关联栏，保留本组的题目和讲解。关联题需在[本地题库](../../docs/usage.md)中按题号查看，PH010 的同科复习和 PH021 的跨科复习要同时看原题插图。

[推荐清单](routes.json)只使用已有的直接关联。复习知识点与所用教材的年级均不超过本组建议复习年级，基础题、迁移题来自同一教材位置并共用一条课标。96 组有推荐，其中 32 组两类都有。V181、V198、V204 暂无符合条件的推荐。128 条建议按题号去重后对应 100 组、200 道在库题，不计入本包 198 题，也未改动原图谱。

## 教材与配套资料

**科学**　[原册练习](pages.json)共 5 组，落在 4 个印刷页。课本给出观察对象、现象或任务，练习另给比较记录。每组均注明哪些条件来自题设。

| 组号 | 原册及印刷页 | 课堂判断 |
| --- | --- | --- |
| V192 | 人教/鄂教版（2017 课标）五上 31 | 用固定标记分辨整幅图像移动与相对位置变化。格数和连续画面由题目给出。 |
| V193 | 同版六上 27 | 从敞开湿纸变干读到蒸发。温度变化由题目另给的干湿纸套记录判断。 |
| V196、V197 | 同版四下 33 | 用储水解释暂时缺水时仍可能存活。区分光照充足与来光方向，原页没有给出左右来光的对照记录。 |
| V198 | 人教/鄂教版（2022 课标）一下 63 | 由笔筒宽底座引出杯垫设计，按杯底大小选择圆盖，再根据试用结果改进。 |

[另册练习](alternates.json)的 8 组对应 V179 动物痕迹、V181 筛网、V183 防水、V186 沉浮、V187 敞槽水流、V188 月光、V200 斜面和 V204 小船载重。原册的版本、年级或观察任务与本次原页不同。见[原册逐页记录](science-review.json)。V188 另册五上第 56 页有专用题组，[R747 的教师活动](../R747/moon.json)仍可独立使用。

**物理**　[83 组对应记录](physics/mappings.json)涵盖八上 70 个知识点、18 条课标。北师大版郭玉英主编本 81 组，人教版 2 组，详见[版本核对](physics/volumes.json)。77 组对应内容要求，6 组对应学业要求。根据题目实际判断的条件登记，单个步骤的练习不能证明已完成整项探究。

PH082 两道平面镜题从 4.2.8 移至 4.2.7，PH083 两道凸透镜题登记到 4.2.8。共新增 166 个题号对应，撤去 2 个误挂对应，按题号去重净增 164 题。另有[两处教材说明更正](physics/placements.json)和[六组未采用候选](physics/exclusions.json)。R744 的复习题选择按归档时的物理课标关系重建，数学、英语题库和已发布的下载包保持原样。

**生物**　[三组资料题](pages.json)使用[世界卫生组织 2014 年 5 月问答](https://www.who.int/news-room/questions-and-answers/item/FAQ-genetically-modified-foods)和[同版 PDF 镜像](https://croplifevietnam.org/wp-content/uploads/2016/06/Frequently_asked_questions_on_gm_foods.pdf)。V127 对应第 4 问、文件第 2 页，V128 和 V126 分别对应第 6、7 问、文件第 3 页。原件没有印刷页号，表中该列留空。课堂简报中的场景和记录均为练习另设。

核对时对每问的标题和正文分别从网页和 PDF 取文，去掉网页标签、解码实体并去掉 PDF 的题号，转为小写，仅保留英文字符 a–z 和数字 0–9。三段依次为 363、413、486 个字符，两种载体逐段一致。记录中的 `ascii_sha256` 用于对读，`sha256` 用于核对当次取得的完整文件。

## 原册待核范围

[R740 的 227 处](../R740/remaining.json)中，R745 完成 9 处，R746 完成 6 处，本次完成原册科学 5 处及同版生物配套文件 3 处。[剩余 204 处](remaining.json)分属 11 科、115 个版本与册次组合、187 个知识点。这里按指定来源计算，同一知识点仍可能有其他可用版本。数学、英语一至九年级的 [21 处](../R743/editions.md)本轮未改。

- [化学 V030–V033](chemistry.json)重取三份原网页，复核 9 种配对的 17 道原题。原网页没有固定页码，引用文献的页码不能转给网页。
- [地理 V036](clouds.json)将[世界气象组织 2017 年版云图](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html)与[1987 年卷二](https://cloudatlas.wmo.int/docs/wmo_407_en-v2.pdf#page=78)对读。网页主图 5953 下的旧图 4394 对到卷二印刷第 72 页，其余 5 幅旧图也有独立页码。页码只归旧图。
- [地理 V044、V048、V049](geography.json)对照[水资源公报](http://www.mwr.gov.cn/sj/tjgb/szygb/202606/P020260629575584931085.pdf#page=6)和[生态环境状况公报](https://www.mee.gov.cn/hjzl/sthjzk/zghjzkgb/202606/P020260604583244574595.pdf#page=39)。例如后者第 35 页分别列出布设和实际监测的断面数，读数时需确认统计对象。年报页码只归年报。水利部文件本次通过 HTTP 取得，可按记录中的 SHA-256 核对。
- [科学 V205](tides.json)核到[2005 年版版权页](https://zxkeben.szxuexiao.com/html/8213.html)和[第三节首页](https://zxkeben.szxuexiao.com/html/8223.html)。印刷第 56 页为图 2.24，图 2.28 仍缺带页脚的同版原页。

## 离线重建与验收

在仓库根目录运行。默认核对压缩包和公开核查表的内容，重建时运行 `python3 -B handoff/R748/build.py --write`。压缩包只含 HTML、CSV，不分发教材扫描件。

```sh
python3 -B handoff/R748/routes.py --check
python3 -B handoff/R748/build.py
python3 -B -m unittest discover -s tests -p 'test_r748*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r748_sessions.py target/release/jenny-knowledge
python3 -B tests/check_r748_physics_sessions.py target/release/jenny-knowledge
```
