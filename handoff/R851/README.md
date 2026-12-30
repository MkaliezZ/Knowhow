# R851 · 在知识点里做实验

[下载完整学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R851/Knowhow-R851.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [可选 API 与离线导入](../R849/README.md#接入自己的模型)

完整解压后打开 `index.html`。首页和侧栏沿用原有布局及 R833 标识。在「知识库」搜卡片名，或在「课标与原题」搜编号。内置教具、练习和录音可断网使用，查阅外部来源需要联网。模拟操作不会写入答题成绩。

| 试一试 | 在知识库搜索 | 观察什么 |
| --- | --- | --- |
| [积木](../../docs/screenshots/projection.png) | 从不同方向观察 | 点俯视图调整层数。两种搭法的正视图和右视图相同，积木数也一定相同吗？ |
| [教室](../../docs/screenshots/prepositions.png) | 空间位置和参照物 | 移动书包，固定参照物。先说方位，再读例句。 |
| [地球](../../docs/screenshots/seasons.png) | 公转与四季 | 选六月至日，记下北纬 30° 的昼长。换到南半球，比较同一天的太阳高度。 |
| [循环](../../docs/screenshots/blood-flow.png) | 血液循环 | 从右心室向前走，记录肺动脉与肺静脉的含氧量。红蓝表示相对含氧量。 |
| [表决](../../docs/screenshots/vote.png) | 公共决策与参与 | 保持 30 人、18 人交票、12 人赞成不变。切换通过条件，检查结果为什么改变。 |

### 学习内容

- **数学**　77 组实验接入原先没有教具的 181 张卡，涉及 3,368 条原库任务。积木、坐标变换、计时等可改变图上条件，也可用键盘调节。
- **英语**　230 张卡均有互动。311 条任务按编号另编了语境与例句，可换边、遮挡、拖动或用按钮配对。原有的七张英语卡可展开「再练一次」使用原练习。听力和原图活动见 [R850](../R850/README.md)。
- **地理**　58 张卡新增情境，另有 107 个资料任务按题意接入。地图、剖面和气温降水图使用标明条件的教学模型，不可据此推算真实地点的精确数值。
- **生物和科学**　21 组模型覆盖 64 张卡。51 个要点设有专门的初始条件和问题。新编的 [20 个生物要点](lessons.js) 使用编号 `biology.r851.001` 至 `biology.r851.020`，每项有两题、建议年级和已有课标条目，新增 18 条双向可查的关联。新增内容属于学习包扩展，未改教材原题或九科图谱。
- **道德与法治等**　17 个模拟情境接入 32 张卡，含信息科技、劳动和体育与健康中的相关主题。表决规则、机构、数据和对话均为教学假设。

例如，搜索 `biology.r851.003`，把膈下移，再上移一点，观察气流反向。停住后气流箭头消失。切到肺泡，比较扩散方向。机制可对读美国国家心肺血液研究所的[呼吸说明](https://www.nhlbi.nih.gov/health/lungs/breathing-benefits)和[心脏血流图解](https://www.nhlbi.nih.gov/health/heart/blood-flow)。花与果实可参考 [OpenStax 的授粉和受精说明](https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization)。

### 覆盖与缺口

[原库年级表](../R849/coverage.csv)以一至九年级 14 科的 **18,192 项原库任务**为基数，同一知识点可能对应多项练习或查阅资料。按下表顺序归类，每项只计一次。

| 接入方式 | R850 | R851 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 671 | 1,081 |
| 仅共享所在卡片的教具 | 1,963 | 12,521 |
| 还没有内置教具 | 15,558 | 4,590 |

本轮有 10,968 项原库任务首次能用内置活动。只变更起始参数的生命科学活动仍归入共享。扩展要点、可选 API、导入文件均不计入表内。还需检查共享模型能否表达每个变式，核实各年级课标、教材和知识点的缺口。原件暂缺的事项沿用[核验记录](../R848/README.md)。

### 可选生成和核验

在解压目录运行 `python3 coach.py` 可选用自己的兼容接口。仅在请求生成时发送课程信息，费用取决于提供商。支持电路、细胞、曲线和分层图。新模型直接在本机运行，未扩大生成接口执行权限。[生成格式和样例](../R849/README.md#不接-api-也能试活动文件) · [开源依赖许可](../../NOTICE.md)

构建以校验值固定的 R850 为底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 与 Chrome。

```sh
python3.13 handoff/R851/build.py
python3.13 -m zipfile -e handoff/R851/Knowhow-R851.zip target/r851-check
node tests/check_r849.cjs target/r851-check
node tests/check_r833_ui.cjs target/r851-check/index.html --r848
node tests/check_r849_ui.cjs target/r851-check/index.html
node tests/check_r850_ui.cjs target/r851-check/index.html
node tests/check_r851_ui.cjs target/r851-check/index.html
node tests/check_r849_coach.cjs target/r851-check
```

修改映射时，先在测试副本中运行 `python3.13 handoff/R851/build.py --preview target/r851-check`，再执行 `node tests/check_r849.cjs target/r851-check --write` 和 `python3.13 handoff/R851/build.py --write`。将新包解压到干净目录后重跑核验。
