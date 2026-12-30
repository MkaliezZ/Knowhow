# R854 · 打开细胞，动手做对照

[下载完整学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R854/Knowhow-R854.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页和导航沿用原有布局与 R833 标识。在知识库搜索主题，或在「课标与原题」查编号。新活动优先显示，共用教具可在下方展开。教具操作不计分，配套题按原有流程判分。只有查阅外部原件和可选的在线生成需要联网。

## 试一试

| 主题 | 先观察，再改变一个条件 | 想一想 |
| --- | --- | --- |
| [细胞核](../../docs/screenshots/cell-cutaway.png) | 点细胞核，观察剖面和局部放大图，切换细胞类型。 | 哪些结构在两种细胞中都能找到？ |
| [转动细胞](../../docs/screenshots/cell-rotation.png) | 选择「前半剖开」，追踪一个结构，拖动转轴。 | 看不到的结构是移出了观察范围，还是被遮挡？ |
| [草履虫](../../docs/screenshots/ciliate.png) | 观察食物和水在不同结构中的去向。 | 食物泡和伸缩泡各起什么作用？ |
| [气道切面](../../docs/screenshots/airway.png) | 对照组织切面与局部放大图。 | 管腔和管壁位于哪里？ |
| [发电机](../../docs/screenshots/brushes.png) | 保持转动，移开一只电刷，再让它接触滑环。 | 为什么即使线圈仍在转，电路中也可能没有电流？ |
| [指南针](../../docs/screenshots/compass.png) | 忽略地磁，移动乙针，再翻转条形磁体。 | 条形磁体翻转后，原来两处磁针的北极分别指向哪里？ |
| [季风](../../docs/screenshots/monsoon.png) | 在 `geography.r854.003` 切换月份。 | 哪一季的风把水汽从海上带到陆地？ |
| [温泉](../../docs/screenshots/hot-spring.png) | 在 `geography.r854.006` 沿剖面追踪地下水。 | 地下水能否沿裂隙返回地表？ |

细胞图是分层绘制的空间示意，形状、距离和配色经过简化。物理实验和地理图解只展示指定条件下的关系。图中示例读数不代替测量数据。

## 定制互动

[查看操作示例](../../docs/screenshots/guided-comparison.png)

1. 打开有「离线编排对照」的知识点，在「定制互动」中选择该功能。给条件命名，点「记下第 1 组」。
2. 改变一个参数，记下第二组。每次只改一项，共记两至四组。填写预测问题和说明后点「预览活动」。
3. 逐组切换，尝试继续操作，点组名可恢复记录。点「保存到本机」下载 JSON。在同年级的同一要点用「导入活动」重放，可全程断网。
4. 可选用自己的模型。在解压目录运行 `python3 coach.py`，配置兼容接口、模型及密钥，打开终端显示的本机地址。选择「用 API 生成对照」。也可设置 `KNOWHOW_BASE_URL`、`KNOWHOW_MODEL` 和 `KNOWHOW_API_KEY`。费用取决于提供商。

[浏览器](guided.js)从支持的内置教具提取标题、选项和范围。[本机服务](coach.py)只在请求生成时把课程信息和所需的控件描述发给提供商。生成结果可指定预测问题、解释、组名和设置值。两端都检查要点、年级、格式、控件边界及相邻组的差异。活动文件只保存数据，密钥不写入文件，模型不能添加脚本或加载外部组件。学习者仍需对照讲解、原题和原件检查结论。

可编排的教具需有可识别的控件和可重放的状态。部分探究、媒体及排序任务暂不支持编排。电路、细胞、曲线和分层图沿用[原来的生成方法](../R849/README.md#接入自己的模型)和[离线样例](../R849/examples/)。本轮用本地模拟接口验证请求与回放，没有调用付费模型。

## 新内容与范围

[新增地理](geopoints.js)从 `geography.r854.001` 到 `geography.r854.015`，每个要点有可操作图解、基础题、迁移题和一条可双向浏览的关联，共 30 道原创题和 15 条关联。依据人教版地理七年级下册及库中地理课标印刷第 14 页相关条目。按编号对应教材印刷页 93、95、41、42、21、22、44、48、52、51、102、103、96、43、33，国家平台图号为印刷页加五，例如[第 22 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac.t/zh-CN/1772437430509/transcode/image/27.jpg)。新增内容保存在学习包中，九科图谱和教材原题数量不变。

[生物](cellplus.js)接入 134 项，[物理](physics.js)接入 104 项，含 9 项补充记录。按[原库一至九年级 14 科主任务](../R849/coverage.csv)去重，生物净增 128 项，物理净增 101 项。

| 主任务接入方式 | R853 | R854 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 1,865 | 2,094 |
| 使用所在卡片的共用教具 | 16,327 | 16,098 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

同一知识点可含多项任务，多个任务也可共用模型。数字只反映接入方式。每个变式的互动质量、教材和年级覆盖仍需逐项检查。[缺件记录](../R848/README.md)

## 核验

构建固定使用 R853 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 与 Chrome。

```sh
python3.13 handoff/R854/build.py
python3.13 -m zipfile -e handoff/R854/Knowhow-R854.zip target/r854-check
node tests/check_r849.cjs target/r854-check
node tests/check_r833_ui.cjs target/r854-check/index.html --r848
for version in 849 850 851 852 853 854
do
  node tests/check_r${version}_ui.cjs target/r854-check/index.html
done
node tests/check_r849_coach.cjs target/r854-check
node tests/check_r854_coach.cjs target/r854-check
node tests/check_r854_controls.cjs target/r854-check
```

修改映射时，先执行 `python3.13 handoff/R854/build.py --preview target/r854-check`、`node tests/check_r849.cjs target/r854-check --write`，再执行 `python3.13 handoff/R854/build.py --write`。将新包解压到干净目录后重跑核验。
