# R744 · 一至九年级数学与英语

[下载离线网页选练](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-handoff-offline.zip) · [在线录音版](Knowhow-R744-handoff.zip) · [下载离线分年级表](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-grades-1-9-offline.zip) · [在线录音版](Knowhow-R744-grades-1-9.zip) · [分年级统计](grades.csv) · [校验值](https://github.com/MkaliezZ/Knowhow/releases/download/R744/SHA256SUMS.txt)

## 直接使用

将网页包完整解压到一个文件夹。教师打开 `index.html`。给学生分发整个 `student` 文件夹，让他们打开 `练习.html`。学生端用组号查找，不显示可能透露答案的知识点标题。教师端还可用知识点、原题号、课标条目和教材版本查找。打印只保留当前练习。离线版内置配图和录音，打开外部原文仍需联网。

| 想做什么 | 在网页包中怎么操作 |
| --- | --- |
| 看一组本课与两组复习 | 在“数学与英语”查 `E4-0001`，先根据秋景卡的文字描述选英文图注，再点“跨科复习”，为两条校园路线选择合适的记录方式 |
| 练习按比例读图 | 查 `E6-0493`，做完基础题和迁移题，再判断两张地图中哪一张能用来计算实际距离 |
| 练习按比赛规则排名 | 查 `M6-0340`，用得分、净胜球和进球数的优先顺序解释两队名次 |
| 听英语并核对依据 | 在“英语听力”中查 `L0265`。请学生先听，教师再展开答案。按原题号可在 `teacher/听力对照.csv` 查时长、依据和录音校验值 |
| 做异版对照 | 在“六年级异版选练”中查 `V241`。切换六上拓展与五下对照，分别讨论作品保存、个人信息和分享对象 |

分年级包按年级和学科分成 18 组。主表有 23,363 道题，分册补充 1,050 道，共 24,413 道。网页包按本课与关联练习选题，包含其他学科的复习题。两包有重合，不能相加。请将压缩包分别解压。

## 选题和核查范围

一至九年级在库数学 4,310 个知识点、英语 5,291 个，合计 9,601 个。每个点都有一组同年级教材页上的基础题和迁移题。9,519 组两题同条登记，82 组为一、二年级英语预备级课堂观察。42 组“后段体验”、14 组“五四衔接”都保留教学提示。另有 235 个知识点的同页题与常规选练题需要分条查阅，详见分年级包的 `teacher/年级与学段.csv`。

网页包的 9,601 组本课练习各有一个同科、一个跨科复习点，沿用 [R743 的直接关联](../R743/README.md)。点击复习时直接显示两道题、对应的出处和教学建议。全包共 **23,646 道去重题**，另有 98 道原创课堂追问。教师可用 `teacher/复习.csv` 查复习组号和关联理由，再在 `teacher/出处.csv` 以组号查原题号和资料原页。

- 数学和英语复习共引用 4,464 个不同的知识点。全部使用目标点自己的同年级教材题对。相比上一版按普通题号复习，985 个点、4,009 次引用换了题。
- 逐题取旧题各来源的最低登记年级，范围登记按下界算。98 个点中至少一道旧题的最低登记年级比复习点高，涉及数学 20 点、英语 78 点。91 点涉及教材、6 点涉及补充资料、1 点涉及课标。共 632 次引用，其中 433 次高于入口年级。这个比较只说明已登记的出处年级。
- 上述 98 点各补一项原创追问，见[数学](bridge-math.json)、[小学英语](bridge-early.json)和[五至八年级英语](bridge-late.json)。在“数学与英语”清除筛选并输入“追问”即可查找。本课和引用它的复习页都能看到同一项追问。教师按 `teacher/关联追问.csv` 单独评阅。追问不计入主库诊断题，也不沿用同页两题的课标登记。
- 其他学科复习涉及 2,128 个知识点，305 点、1,734 次引用换题。2,102 点有同年级教材依据，10 点复习较早年级教材。另有 15 个语文点只有适用学段课标原页，1 个历史点按五四学制八至九年级合册查阅。这 16 点共被引用 131 次。1,944 点有两题同条登记，184 点只提供知识点层面的课标参照。
- 两类合计换题 1,290 点、5,743 次，逐次对照见 `teacher/复习题调整.csv`。课标、教材和题号的登记关系已核对，仍需结合班级学习进度选练。

### 听力与异版

793 道英语听力题包括基础题 398 道和迁移题 395 道，共用 785 份不同录音。640 道引用录音来源文档，151 道用转写稿，2 道为非语音提示音。网页包另含两段语文复习录音。[20 题修订记录](listening.json)保留修改前后字段、文字依据和录音摘要。检查涵盖音频解码、文字对照和服务判分，试听范围见下方验收记录。

[指定资料核查记录](../R743/editions.md)中的 21 处仍缺指定版本的印刷页证据。V109 的网页没有印刷页码，V224–V243 仍需比对所列人教 PEP 六下版本。异版选练表保留原资料和选用资料，20 组已有六年级同点、同页、同条登记。[V241](privacy.md)另列两道沪教五四学制六上原创拓展题，只有人教五下对照题使用原课标登记。V238 主年级为七年级，V241 为五年级，其他 19 组为六年级。异版页码不能回填原资料。

## 复建与验收

在线录音固定在提交 `b602b898660e121a6785e5098ff6b8033709ca99`，运行时不依赖分支最新内容。复建需要本地 Git 历史包含该提交。下列命令在仓库根目录运行，分年级离线包的输出路径须为空。若要逐字节复建，克隆时保留 LF 换行，例如 `git -c core.autocrlf=false clone https://github.com/MkaliezZ/Knowhow.git`。网页交互测试使用 Node.js 和 jsdom 26.1.0。已有 jsdom 时可直接运行。首次使用时可在仓库根目录执行 `npm install --prefix target/R744/ui --no-save jsdom@26.1.0`，然后在同一终端设置模块路径。

- macOS 或 Linux 使用 `export NODE_PATH="$PWD/target/R744/ui/node_modules"`。
- Windows PowerShell 使用 `$env:NODE_PATH = "$PWD\target\R744\ui\node_modules"`。以下命令中的 `python3.13` 可替换为自己的 Python 3.13 解释器。网页测试在 Windows 默认调用 `python`，也可用环境变量 `PYTHON` 指定解释器文件路径。

```sh
python3.13 -B handoff/R744/build.py --offline-dir target/R744/delivery
python3.13 -B tests/export_grade_practice.py target/R744/delivery/Knowhow-R744-grades-1-9-offline.zip --page-pairs
python3.13 -B -m unittest discover -s tests -p 'test_r744_*.py'
python3.13 -B tests/check_r744_grades.py target/R744/delivery/Knowhow-R744-grades-1-9-offline.zip
python3.13 -B tests/check_r744_offline.py target/R744/delivery/Knowhow-R744-handoff-offline.zip
node tests/check_r744_ui.cjs
node tests/check_r744_ui.cjs target/R744/delivery/Knowhow-R744-handoff-offline.zip
cargo build --locked --release
cargo test --locked --release
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3.13 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3.13 -B tests/check_r744_sessions.py target/release/jenny-knowledge
```

核对结果见 [state.json](state.json)。主库共 43,507 个知识点与发展目标、194,171 道诊断题和 16 道展示例题。83,506 条关联中有 52,620 条同科关联和 30,886 条跨科关联。新增课堂追问及两道 V241 拓展题在网页包内独立提供。

## 本次验收记录

- Rust 208 项全量测试通过，包括教材年级、原页、诊断会话和课标登记检查。
- Python 共 851 项测试通过，其中 R744 新增 14 项。旧版网页查找测试在补入 jsdom 模块路径后单独通过。主程序的目录、来源、先修关系、分册覆盖与课标表核对通过。
- 逐题比对网页包的题面、选项、配图、答案和解析，核对 19,202 条复习路径和 98 道原创追问的归属。在线、离线师生页面均按 18 组年级学科组合测试，另测 9 种跨科复习学科、追问筛选、分页、书签和键盘操作。
- 本机服务核对 20 道修订题。16 道按教材页选取，4 道从普通题池取样。正确和错误提交各 20 次，判分、提示、解析与会话回读均一致。
- 逐段听辨 20 道修订题，对照题干、选项与参考答案。L0176 的 buzz 尾音和 L0362 的 care 起音较轻，使用前可先试播。其余录音检查了文件与文字依据，未全部试听。
- 公网抽测每年级 1 条英语录音，另加 2 条语文录音。11 份完整文件的 SHA-256 与本地一致，另 1 条分段请求返回 206 且字节一致。部分请求首次收到 503，稍后串行重试恢复。集体上课建议提前下载离线版。
- 独立目录复建网页在线版、网页离线版、在线录音分年级包、年级统计和版本记录，5 项均与交付文件逐字节一致。另对照在线与离线分年级包的 249 份 CSV、393 份配图和 793 条录音引用。分年级包按文件夹保存录音，有一份跨年级复用，离线版共 786 个 WAV 文件。
