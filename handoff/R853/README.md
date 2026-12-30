# R853 · 从课堂问题出发做比较

[下载完整学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R853/Knowhow-R853.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [可选 API 与离线导入](../R849/README.md#接入自己的模型)

完整解压，双击 `index.html`。首页和导航沿用原有布局及 R833 标识。进入「知识库」查找主题，或者在「课标与原题」查编号。操作、核对和恢复记录都不会改变练习成绩。除可选的模型调用和查阅外部来源外，学习包可全程断网使用。

## 试一试

| 主题或编号 | 先试一个动作 | 再用结果回答 |
| --- | --- | --- |
| [结构强度与稳定性](../../docs/screenshots/beam.png) | 打开「用标记间距检验简支梁弯曲时的受压与受拉」，拖动中间的手柄，切换上下层。 | 为什么同一截面上两层的标距变化方向相反？ |
| [不倒翁](../../docs/screenshots/tumbler.png) | 在同一张卡里找到「从圆底和配重位置解释不倒翁怎样站回来」，改变配重，再回放。 | 红色重力线落在接触点哪一侧？ |
| [鱼的游泳与呼吸](../../docs/screenshots/fish.png) | 查看推进、转向、鳃区水流，逐帧移动。 | 水经过鳃的方向和尾部摆动方向一样吗？ |
| [血液的组成](../../docs/screenshots/blood.png) | 拖动观察窗，标亮白细胞，再标亮血浆。 | 哪种成分构成其他成分所处的液体环境？ |
| [地理](../../docs/screenshots/solar-noon.png) · `geography.gded7-upper-clock` | 固定北京时间，改变东经度数。 | 为什么同一时刻两个地方的太阳位置不同？ |
| [道德与法治](../../docs/screenshots/stream.png) · `civics.follow-water-scene` | 沿溪流依次找山间、水边与桥上的标记。 | 哪些是画面中直接看到的景物？ |

## 内容和依据

[新增科学要点](inquiry.js)从 `science.r853.001` 到 `science.r853.009`，一至九年级各建议安排一项。每项附课标条目、简要说明和两道原创选择题，共 18 题、8 条可双向浏览的关联。年级供教学安排参考。示例记录不计入教材原题或九科图谱。

- [科学](field.js)有 40 组操作模型。用「保存对照」保留当前设置与画面，可重新调节参数，再点「恢复这组条件」。梁的弯曲和不倒翁的回正为原理示意，不能用于实际承重计算。星图和行星均温分别参考 NASA 的[北极星定位](https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/)和[温度资料](https://science.nasa.gov/resource/solar-system-temperatures/)。震动示意中的相对读数为虚构，场地差异可对读 [USGS 的说明](https://www.usgs.gov/programs/earthquake-hazards/science/2023-national-seismic-hazard-model-whats-shaking)。
- [生物](organisms.js)增加 86 张主题卡和 46 份资料互动。5 张科学卡共用对应的生物图解。解剖图、配色和观测数据用于解释关系。健康类任务练习识读与沟通，求助和标签核对参考[国家卫生健康委健康素养释义](https://www.nhc.gov.cn/xcs/c100122/202405/f251e896a50a49ff8c632b4b3da93126/files/1734001844015_12363.pdf#page=50)，校园卫生参阅 [CDC 校园预防措施](https://www.cdc.gov/children-and-school-preparedness/infection-prevention/actions.html)。
- [地理](atlasplus.js)新增七年级 154 份和八年级 210 份资料互动。图例、路线、日照和时间轴等示意图用来检验读图方法，真实地名、边界和数据需对照原教材。
- [道德与法治](forum.js)新增 171 个可选择的情境和 18 个单独设计的操作模型。材料和模拟规则用于课堂讨论。

## 覆盖与限制

[原库年级表](../R849/coverage.csv)以一至九年级 14 科为范围，含学习任务与资料题。同一个知识点可能有多个任务。每项只计一次，扩展要点、在线生成和手动导入另计。

| 原库主任务 | R852 | R853 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 1,196 | 1,865 |
| 仅共享所在卡片的教具 | 16,052 | 16,327 |
| 没有内置教具 | 944 | 0 |
| 合计 | 18,192 | 18,192 |

本轮补上地理 364 项、生物 313 项、道德与法治 189 项和科学 78 项。覆盖表记录能否打开活动。同一活动可以用于多项任务，具体操作能否表达每个变式仍要逐项核验。各年级课标和教材知识点也需继续查漏。缺少原件的项目见[核验记录](../R848/README.md)。

## 可选生成和核验

在解压目录运行 `python3 coach.py` 可选用自己的兼容接口。仅在请求生成时发送课程信息，费用取决于提供商。支持电路、细胞、曲线和分层图。新模型直接在本机运行，未扩大生成接口执行权限。[生成格式和样例](../R849/README.md#不接-api-也能试活动文件) · [开源依赖许可](../../NOTICE.md)

构建以校验值固定的 R852 为底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 与 Chrome。

```sh
python3.13 handoff/R853/build.py
python3.13 -m zipfile -e handoff/R853/Knowhow-R853.zip target/r853-check
node tests/check_r849.cjs target/r853-check
node tests/check_r833_ui.cjs target/r853-check/index.html --r848
node tests/check_r849_ui.cjs target/r853-check/index.html
node tests/check_r850_ui.cjs target/r853-check/index.html
node tests/check_r851_ui.cjs target/r853-check/index.html
node tests/check_r852_ui.cjs target/r853-check/index.html
node tests/check_r853_ui.cjs target/r853-check/index.html
node tests/check_r849_coach.cjs target/r853-check
```

修改映射时，先在测试副本中运行 `python3.13 handoff/R853/build.py --preview target/r853-check`，再执行 `node tests/check_r849.cjs target/r853-check --write` 和 `python3.13 handoff/R853/build.py --write`。将新包解压到干净目录后重跑核验。
