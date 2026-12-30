# R844 · 科学原题复核与文科讲解

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R844/Knowhow-R844.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

完整解压后打开 `index.html`。在地理、历史或道德与法治中打开“按年级选学”，选择一个要点，先读讲解，再做基础题和迁移题。也可以搜索“南水北调”“元朝的中书省”“主刑与附加刑”。“教材与课标依据”列出资料来源或新编说明。做题和听录音可离线使用，查看外部原件需要联网。

## 科学原题

[R843 未直引清单](../R843/pending.csv)共有 60 道题，其中一年级座位题 2 道原样保留。本次复查其余 58 道，核对题干、选项、答案、主年级、教材年级和[课标版本](../R842/sources.csv)。**新增 2 道基础题直引，累计 1,364 / 1,422 道。** 两题只登记足以独立选出答案的判断步骤。

| 主年级 | 题目 | 可直接判断的内容 | 证据边界 |
| --- | --- | --- | --- |
| 三 | 动力小车能否行驶 1 米 | [2025 年修订版第 35 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=38)支持辨认应测的路程。只有一个选项记录了距离 | 计时、重复和求平均均不作为一次行驶达标的必要条件 |
| 六 | 光合作用的原料和产物 | [同版第 59 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=62)支持判断水供植物利用，养分由植物制造。另两项各放错了一个角色 | 只登记水和养分的关系。完整区分两种气体的去向另查七至九年级要求 |

- [逐题结论](review.csv)列出 58 道题的答案、采用或保留的理由。[135 条课标补充对照](checks.csv)按题号列出其他核对页。
- [67 条教材原页核对](books.csv)记录印刷页、PDF 页或平台图号、链接及文件或单图的 SHA-256。50 道题有同年级资料，8 道的资料跨年级或学段。教材能解释的内容可能超出本学段要求。例如教材注明每吨废纸可制再生纸 800 千克的换算假设，识记这个数字仍缺直接课标依据。
- [未直引清单](pending.csv)共 58 道，含 56 道依据不足和 2 道座位题。可按[年级](grades.csv)、[原题号](questions.csv)或[任务](tasks.csv)查阅。711 项任务中有 710 项已登记，其中 614 项同条直引两题、49 项分条直引、38 项仅直引一题、9 项只登记任务目标。

## 地理、历史、道德与法治

| 学科 | 配已有题对的新增讲解 | 配新编题对的新增讲解 | 本次合计 | 累计讲解 |
| --- | ---: | ---: | ---: | ---: |
| 地理 | 100 | 7 | 107 | 199 |
| 历史 | 111 | 22 | 133 | 277 |
| 道德与法治 | 103 | 5 | 108 | 258 |
| 合计 | 314 | 34 | 348 | 734 |

[文科要点](lessons.csv)按学科、年级和知识卡组织。地理覆盖七、八年级，历史覆盖七至九年级，道德与法治覆盖一至九年级。新增“五带与太阳照射”“世界气候类型”“消费需要与预算”三张知识卡，其余要点归入已有卡片。734 组练习按题号去重后共 1,465 道。

- 标记为 `R844` 的 314 个要点沿用 628 道已有原题，逐组检查两道题是否都在同一条款内登记，以及是否与已有讲解重用题号。
- 标记为 `R844新编` 的 34 个要点配有 [68 道新题](practice.csv)，每题含三个选项、答案、提示和解析。新题使用独立编号，例如 `history.r844.004.basic`，不计入教材原题。隋唐科举制用考试取士和录取名单解释选官变化，巴黎公社用委员选举和市政法令解释政权实践。
- [三科 561 条课标登记](humanities.csv)均可打开带讲解的原题示例。其中 48 条调整了默认示例，优先显示以该条为主要依据的讲解。一个原题示例可以对应多个已登记条款。734 条讲解以其中 424 条为主要依据，数量不代表覆盖了所有教材细目。

补充核对时，第一国际成立时间参见[厦门大学国际工人协会成立资料](https://capital.xmu.edu.cn/dsycb/zbl_dds.htm)，巴黎公社起义和成立日期参见[北京国际科技创新中心历史资料](https://www.ncsti.gov.cn/kcfw/jnr/202202/t20220217_59135.html)。道德与法治的犯罪特征、主刑和附加刑分别对应[《中华人民共和国刑法》](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2025/art_890f1333b6284c3cbb225c3cd2647c4b.html)第十三条、第三十二至三十四条。

英语、数学、座位题、缺原件项目和小语种均未改动。旧版登记表和题库随包保留，当前进度以 `核验/R844` 开头的文件为准。

## 复算与测试

在仓库根目录运行。第一条命令用 R843 离线包和本轮登记复算并逐项比对，增加 `--write` 可重建交付物。

```sh
python3.13 handoff/R844/build.py
python3.13 tests/check_r844.py
python3.13 tests/check_r843.py
python3.13 tests/check_r842.py
python3.13 tests/check_r841.py
cargo fmt --check
cargo build --locked
target/debug/jenny-knowledge check
```

在第一条命令后加 `--originals /path/to/pdfs` 可同时核验六份课标 PDF 的 SHA-256。文件名为 `stm-science.pdf`、`science-2022.pdf`、`science-2017.pdf`、`geography.pdf`、`history.pdf`、`civics.pdf`。教材表另外校验题号、页码偏移、链接和同一文件的摘要一致性。PDF 和平台图像均不随包分发。

以下检查使用 Playwright 和 Chrome。将路径换成本地服务地址可复测服务版。

```sh
node tests/check_r842_ui.cjs /path/to/index.html --r844
node tests/check_r841_ui.cjs /path/to/index.html --r844
node tests/check_r836_ui.cjs /path/to/index.html --r844
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
node tests/check_r833_ui.cjs /path/to/index.html --r844
```
