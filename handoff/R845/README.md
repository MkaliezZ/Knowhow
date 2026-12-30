# R845 · 科学原题复核与文科配套练习

[下载 23 科离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R845/Knowhow-R845.zip) · [SHA-256](SHA256SUMS.txt) · [English overview](../../README.en.md) · [使用说明](../../docs/usage.md)

完整解压后打开 `index.html`。选择地理、历史或道德与法治，点击“按年级选学”，读完一条讲解后，先做基础题，再试迁移题。也可搜索“黄河干流的九个省区”“英国光荣革命与王位更替”“捡到东西要想办法归还”。“教材与课标依据”列出原题出处或新编说明。做题和听录音可离线使用，查看外部原件需要联网。

## 科学原题

[R844 未直引清单](../R844/pending.csv)中有 58 道题。本次保留 2 道一年级座位题，逐一复查其余 56 道的题干、全部选项、答案、主年级、教材年级和[课标版本](../R842/sources.csv)。**新增 1 道基础题、2 道迁移题的限定直引，累计 1,367 / 1,422 道。** 以下三题均可凭一个有课标依据的判断排除其他选项。登记范围限于该判断。

| 主年级 | 原题 | 选择依据 | 直引边界 |
| --- | --- | --- | --- |
| 三 | 食物中主要有哪些营养成分 | 与所用教材对应的 [2022 年版第 183 页](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582355009892.pdf#page=190)在三至四年级活动中列出脂肪。只有一个选项包含脂肪 | 仅识别脂肪是营养成分，列全六类和完成鉴别实验另计。[2025 年修订版第 184 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=187)将该活动列入五至六年级 |
| 六 | 热气球和火箭的动力 | [2025 年修订版第 36 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=39)支持辨认浮力实例。热气球受到空气浮力，可排除机翼升力和磁力 | 仅登记热气球的判断，火箭反冲未登记 |
| 六 | 煤是怎样形成的 | [同版第 85 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=88)支持比较资源的补给与消耗时间。煤的形成远慢于人的使用，排除短期和一年内形成两项 | 仅登记形成时间尺度，植物来源、温压条件及具体年限未登记 |

- [逐题结论](review.csv)列出所有选项、核验分类和直引边界。[157 条补充对照](checks.csv)按原题编号列出其他课标页及判断理由。
- [64 条教材页记录](books.csv)沿用上轮已核的页码、文件或单图摘要和链接，涉及同年级资料 48 题、跨年级或学段资料 8 题。本轮另核对六份课标 PDF 的摘要。
- [尚未直接登记的 55 道原题](pending.csv)中，53 道缺同学段直接依据，另有 2 道座位题暂缓。可按[主年级](grades.csv)、[原题编号](questions.csv)或[任务](tasks.csv)查阅。711 项任务中有 710 项已登记，其中 614 项同条直引两题、50 项分条直引、39 项仅直引一题、7 项只登记任务目标。

## 地理、历史、道德与法治

| 学科 | 配已有题对的新增讲解 | 配新编题对的新增讲解 | 本次合计 | 累计讲解 | 作为主要依据的课标条数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 地理 | 100 | 18 | 118 | 317 | 98 |
| 历史 | 104 | 25 | 129 | 406 | 183 |
| 道德与法治 | 95 | 65 | 160 | 418 | 280 |
| 合计 | 299 | 108 | 407 | 1,141 | 561 |

[文科要点](lessons.csv)按学科、年级和知识卡组织。地理覆盖七、八年级，历史覆盖七至九年级，道德与法治覆盖一至九年级。每条讲解配一组基础题和迁移题，累计按题号去重共 2,279 道。

- 标记为 `R845` 的 299 条讲解使用 598 道已有原题，核对两题与条款的对应关系及题号是否重复。
- 标记为 `R845新编` 的 108 条讲解配有 [216 道新题](practice.csv)。每题列出三个选项、答案、提示及解析，使用独立编号。例如 `history.r845.020.basic` 考查光荣革命，迁移题要求排列三个事件的先后。新编题单列统计。
- [三科现有 561 条登记](humanities.csv)中，作为至少一条讲解主要依据的条款从 424 条增至 561 条。71 条更新了默认原题示例。新编题另有入口，原题仍可查阅。条款包括学段目标和学业质量要求，部分内容相互关联。这一数字只反映库内登记范围，教材细目仍可继续补充。

地理的转口贸易定义参照[香港政府统计处](https://www.censtatd.gov.hk/tc/page_1384.html)。历史的光荣革命与王位更替时序参照[英国国家档案馆教学材料第 2 页](https://cdn.nationalarchives.gov.uk/documents/education/glorious-revolution.pdf#page=2)。

道德与法治的平等和批评建议权参见[宪法第三十三、四十一条](https://www.court.gov.cn/zixun/xiangqing/87342.html)，所有权及拾得遗失物参见[民法典第二百四十、三百一十四条](https://www.court.gov.cn/zixun/xiangqing/233181.html)。学生欺凌、儿童个人信息和消费选择分别参照[未成年人保护法第一百三十条](https://www.jyg.gov.cn/swj/zfxxgk/zc/art/2026/art_4084b13c7f44478298cbb2a0eab15048.html)、[个人信息保护法](https://www.miit.gov.cn/zwgk/zcwj/flfg/art/2022/art_04a0f1fb5df244e39688fd5372623a8d.html)和[消费者权益保护法](https://www.samr.gov.cn/zfjcj/tzgg/art/2023/art_615af9ed6bcd4974bf853dd2e02bc663.html)。交通标志和生态保护分别参照[道路交通安全法](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_79dc72ea621f4a9b8adec327abf5d0e1.html)和[生态环境法典第六条](https://www.mee.gov.cn/ywgz/fgbz/fl/202603/t20260313_1146496.shtml)。

英语、数学、座位题、缺原件项目和小语种均未改动。旧版登记表和题库随包保留，本轮进度见 `核验/R845` 开头的文件。

## 复算与测试

在仓库根目录运行。第一条命令用 R844 离线包和本轮登记复算并逐项比对，增加 `--write` 可重建交付物。

```sh
python3.13 handoff/R845/build.py
python3.13 tests/check_r845.py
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
node tests/check_r842_ui.cjs /path/to/index.html --r845
node tests/check_r841_ui.cjs /path/to/index.html --r845
node tests/check_r836_ui.cjs /path/to/index.html --r845
PYTHON=python3.13 node tests/check_r835_ui.cjs /path/to/index.html --index
node tests/check_r833_ui.cjs /path/to/index.html --r845
```
