# R849 · 可操作的知识点与自选模型

[下载离线学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R849/Knowhow-R849.zip) · [SHA-256](SHA256SUMS.txt) · [年级与学科](coverage.csv) · [逐卡互动覆盖](interaction-coverage.csv)

完整解压，打开 `index.html`。内置活动不要求账号、密钥或联网。首页和导航保留原布局。首页的快捷菜单仍列出原来的 24 个入口，更多教具在「知识库」的「互动」筛选和具体要点页。

## 先试三个实验

- **欧姆定律**　在「课标与原题」搜索 `physics.ohm-test-fixed-resistor`。合上开关，6 V 和 12 Ω 时应读到 0.500 A。先记录，再换 24 Ω，比一比电流。也可以拖电源旋钮。电压表接在电阻两端，开关断开时在此理想模型中读 0 V。
- **细胞剖面**　搜索 `biology.cell-nucleus-function`。点细胞核或其名称，拖动剖面分隔线。返回整个细胞，比较动物细胞与绿色叶肉细胞，再用「找结构」自测。图中颜色、数量和大小用于辨认，放大剖面包含普通光学显微镜难以分辨的结构。
- **通视与坡度**　搜索 `geography.r848.010`。上下拖动山脊，左右拖坡脚。换一个端点高度不同的场景，预测视线经过山脊时的高度，再动手验证。

教具可重置，不计成绩。原题和迁移题仍在练习区单独作答。月相、显微镜、配液、函数、杠杆、压强、层位、像素、算法、透视、套色和综合实践活动也有可操作示例。

## 不接 API 也能试活动文件

解压后的 `examples` 中有四份人工编写的活动。按下表在「课标与原题」搜索编号，打开相应任务，展开「定制互动」，点「导入活动」。文件绑定具体要点与年级。

| 文件 | 任务编号 | 可以做什么 |
| --- | --- | --- |
| [circuit.json](examples/circuit.json) | `physics.ohm-test-fixed-resistor` | 把 3 V 提到 6 V，检验电流变化 |
| [cell.json](examples/cell.json) | `biology.cell-nucleus-function` | 从动物细胞核进入剖面 |
| [power.json](examples/power.json) | `physics.infer-a-steady-traction-force-from-mechanical-output-power-and-speed` | 拖动速度，记录和叠加两条功率曲线 |
| [ridge.json](examples/ridge.json) | `geography.r848.010` | 切换两种地形，点编号分析视线 |

## 接入自己的模型

1. 备好 Python 3.9 或更新版本。在完整解压的目录运行 `python3 coach.py`。仅用 Python 标准库，默认只监听本机 `127.0.0.1:8765`。
2. 输入兼容 Chat Completions 的基础地址、模型名及密钥。地址应包含所需版本路径，如 `https://example.org/v1`，程序会追加 `/chat/completions`。远程地址须用 HTTPS。本机模型可用环回 HTTP 地址，免密时直接回车。也可通过进程环境设置 `KNOWHOW_BASE_URL`、`KNOWHOW_MODEL` 和 `KNOWHOW_API_KEY`。
3. 打开终端显示的网址，进入具体要点，在「定制互动」点「生成互动」。只有点击生成才会向所选服务提交学科、年级、卡片标题、要点标题、讲解和模型类型。服务商可能计费并留存请求。密钥放在本机 Python 进程中，不写入网页、活动文件或学习进度。
4. 核对活动与教材后点「保存到本机」。断网后直接打开原来的 `index.html`，在同一要点导入这份 JSON。文件保存初始条件和探究提示，不保存操作过程和答题历史。关闭服务按 Ctrl+C。

生成入口适用于本轮 14 科一至九年级。直接打开文件或使用 Rust 服务时可以导入活动。Python 服务提供可选生成入口。不同网址及本地文件的浏览器学习记录分开保存。

### 能生成什么

[本机请求程序](coach.py)提供任务上下文和可用模型。[前端](coach.js)检查字段、数量、位置和各模型参数。任意脚本、HTML 和远程资源都不能作为活动执行。

- 电路和细胞卡使用经过检查的本地模型。接口选择初始参数、目标结构、预测问题和解释，电表读数、开关状态和剖面由程序控制。
- 其他要点可以选多状态结构图，或在条件适合时选变量曲线。前者支持 2–5 个状态、每个状态 2–10 个可点部件。曲线支持乘积、反比和平方关系，可拖动参数、叠加记录。
- 目前仅做结构和范围校验。模型仍可能选错关系、误用单位或解释有误。结果不写入知识库、课标或成绩。没有足够依据时允许生成失败。已用本机模拟接口验证这四种格式，未实测付费模型或真实生成质量。

### 开源项目与设计参考

| 项目 | 适用范围与取舍 |
| --- | --- |
| [OpenMAIC 深度交互](https://github.com/THU-MAIC/OpenMAIC/blob/main/skills/agent-runtime/deep-interactive/SKILL.md) · [预测、观察、解释](https://github.com/THU-MAIC/OpenMAIC/blob/main/skills/agent-runtime/predict-observe-explain/SKILL.md) | 适合编排探究顺序，每次集中观察一个变化。活动文件保留预测和核对环节。 |
| [threejs-teacher](https://github.com/nhyxb/threejs-teacher) · [MicroSims](https://github.com/dmccreary/microsims) | 可供开发者制作和验证专用课件。独立工程需要单独审核，学习包内不执行模型产生的网页代码。 |
| [EduLab](https://github.com/wy51ai/edulab/blob/master/README.zh-CN.md) | 几何与化学课件工具。原子计数、反应式和模型共用一套数据的做法适合检查课件的自洽性。 |
| [MyBioLab](https://github.com/bkeigh/MyBioLab) | 借鉴点击细胞器、切换标本、按特征寻找结构。此处采用自行绘制的二维剖面与可拖动分隔线。 |
| [json-render](https://github.com/vercel-labs/json-render) · [A2UI](https://github.com/a2ui-labs/A2UI) | 参考模型输出受限描述、客户端渲染的做法。本版采用独立的小型 JSON 格式，无需部署额外框架。 |
| [SortableJS](https://github.com/SortableJS/Sortable) · [SunCalc](https://github.com/mourner/suncalc) | 实际随包提供的依赖，用于排序与天文估算。[第三方说明](../../NOTICE.md) |

## 范围与缺口

[原库年级表](coverage.csv)统计一至九年级 14 科的 18,192 项原库主任务。原始任务含复习、应用和仅供查阅的材料。同一概念下可有多项任务。这个数不能用来推断课标全覆盖或独立知识点总数。语文和小语种不纳入本轮统计。课标年级、教材年级和阅读器的推荐年级可不同。

- 英语、数学、物理、化学、生物、科学、地理、历史、道德与法治保留 17,191 项原任务的讲解和依据。地理另编 [26 个要点和 52 道题](extra-humanities.json)。
- 信息科技、艺术、体育与健康、劳动、综合实践活动共 1,001 项原任务。填入此前未呈现的 758 项，补足 243 项已有任务的成对练习。接入原库 3,709 道题、19 幅图、26 条录音和 1,756 条有方向的关联。关联仅供学习参考。
- 综合实践活动另编 [27 个要点和 54 道题](content/activities.json)，每个年级 3 项。原有 125 个适用主题保留活动要求和自查入口。另补 8 项入学适应观察，观察不计分。
- [互动核对表](interaction-coverage.csv)以 18,192 项为分母，按任务编号直接接入教具的有 116 项，另有 1,577 项只能使用所在卡片的共用教具，16,499 项尚无内置教具。此表不含加练和新编题组。接入只说明入口可用，仍须逐项判断是否足以讲清知识点。通用导入和模型生成入口不算作覆盖。

## 构建与核验

在仓库根目录运行。构建沿用校验值固定的 R848 包。前端测试需要 Node、Playwright 和 Chrome。离线与 Rust 两种入口使用相同的知识点组件。

```sh
python3.13 handoff/R849/build.py
python3.13 -m zipfile -e handoff/R849/Knowhow-R849.zip target/r849-check
node tests/check_r849.cjs target/r849-check
node tests/check_r849_ui.cjs target/r849-check/index.html
node tests/check_r849_coach.cjs target/r849-check
node tests/check_r833_ui.cjs target/r849-check/index.html --r848
node tests/check_r848_ui.cjs target/r849-check/index.html
```

数据或教具变更后，用 `python3.13 handoff/R849/build.py --write` 重新构建。接入范围有变化时先解压新包，用 `node tests/check_r849.cjs target/r849-check --write` 更新核对表，再构建、解压并核验最终包。
