# R852 · 在同一张图里改变条件

[下载完整学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R852/Knowhow-R852.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [可选 API 与离线导入](../R849/README.md#接入自己的模型)

解压全部文件后打开 `index.html`。首页和导航沿用原布局及 R833 标识。在「知识库」查找下表的卡片。活动中的尝试不计入练习成绩，内置模型、题目和录音可在断网时使用。查看外部来源需要联网。

| 搜索卡名 | 动手做 | 留意什么 |
| --- | --- | --- |
| [平面镜成像](../../docs/screenshots/mirror.png) | 把物点和眼睛移到不同高度，切换短镜和长镜。 | 镜后虚像与物点对称。观察者能否看见它，还取决于光路与镜面的交点。 |
| [显微镜下的倒像](../../docs/screenshots/microscope.png) | 向左移玻片两个格、向下移两个格，再换 20× 物镜，调清晰。 | 目镜固定，换物镜后视野直径和细胞数如何变化？看清比例尺的实际长度。 |
| [元素周期律](../../docs/screenshots/atomic-shells.png) | 点钠，再找最外层电子数相同的第二周期元素。 | 电子层图示意分布，圆环不表示真实运动轨迹。 |
| [位置与路线](../../docs/screenshots/reference.png) | 车不动，分别从书和杯子看小车。 | 说左右时，要讲清从哪里看。 |
| [历史时间与证据范围](../../docs/screenshots/archive.png) | 切换材料，标出事件发生、成文和发现时间。 | 高亮词帮助定位原文，确认结论还要核查史料的语境与出处。 |

光路可以对读 [OpenStax 平面镜成像](https://openstax.org/books/university-physics-volume-3/pages/2-1-images-formed-by-plane-mirrors)，视野与倍率的关系见 [Nikon MicroscopyU](https://www.microscopyu.com/microscopy-basics/field-of-view)。显微图、调焦档位和计数均为教学模拟，未使用真实样本照片。

## 学习内容

- [科学扩展](newpoints.js)增加 `science.r852.001` 至 `science.r852.015`。每个要点有简明解释、建议年级、原有课标条目、基础题与迁移题。30 道题均为原创，11 条关联可以双向浏览。年级是教学安排建议，课标按学段核对。原库题目与九科图谱保持不变。
- [物理和数学](forces.js)可以移动悬点、分解力、比较影子、检查坐标原点与相对位置。[化学](matter.js)使用可调粒子图、数量条和虚构样本记录。[生物和科学](nature.js)可以比较向光生长、繁殖路径、昆虫发育和抽样范围。
- [历史与地理](sources.js)支持并排对读、查找材料与调整示意图。[其他课程](studio.js)可以回放落点、切换镜头、调整纸盒尺寸、核对控制系统的输入输出。已有专属活动保留原入口。

## 覆盖与缺口

以[一至九年级 14 科原库清单](../R849/coverage.csv)为准。一个知识点可以有多个任务，资料题也在其中。以下三类互斥，扩展内容、可选接口和导入文件单独计算。

| 原库主任务 | R851 | R852 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 1,081 | 1,196 |
| 仅共享所在卡片的教具 | 12,521 | 16,052 |
| 没有内置教具 | 4,590 | 944 |
| 合计 | 18,192 | 18,192 |

本轮新增 3,646 项可用内置活动。地理 364 项、生物 313 项、道德与法治 189 项、科学 78 项仍缺教具。共享教具只表示可以在这张卡上打开活动，每个变式的教学适配程度仍需核验。各年级教材和课标缺口继续跟踪，原件暂缺的内容见[核验记录](../R848/README.md)。

## 可选生成和核验

在解压目录运行 `python3 coach.py` 可选用自己的兼容接口。仅在请求生成时发送课程信息，费用取决于提供商。支持电路、细胞、曲线和分层图。新模型直接在本机运行，未扩大生成接口执行权限。[生成格式和样例](../R849/README.md#不接-api-也能试活动文件) · [开源依赖许可](../../NOTICE.md)

构建以校验值固定的 R851 为底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 与 Chrome。

```sh
python3.13 handoff/R852/build.py
python3.13 -m zipfile -e handoff/R852/Knowhow-R852.zip target/r852-check
node tests/check_r849.cjs target/r852-check
node tests/check_r833_ui.cjs target/r852-check/index.html --r848
node tests/check_r849_ui.cjs target/r852-check/index.html
node tests/check_r850_ui.cjs target/r852-check/index.html
node tests/check_r851_ui.cjs target/r852-check/index.html
node tests/check_r852_ui.cjs target/r852-check/index.html
node tests/check_r849_coach.cjs target/r852-check
```

修改映射时，先在测试副本中运行 `python3.13 handoff/R852/build.py --preview target/r852-check`，再执行 `node tests/check_r849.cjs target/r852-check --write` 和 `python3.13 handoff/R852/build.py --write`。将新包解压到干净目录后重跑核验。
