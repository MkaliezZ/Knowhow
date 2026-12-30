# R856 · 跟着光线、水流和实物找依据

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R856/Knowhow-R856.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 教具 | 改变条件 | 再观察 |
| --- | --- | --- |
| [凸透镜](../../docs/screenshots/thin-lens.png) · [虚像](../../docs/screenshots/virtual.png) | 在 `physics.convex-lens-image` 保持焦距 6 cm，横拖绿色箭头，让物距依次为 9、6、4 cm。 | 什么时候光线真的相交，什么时候要沿虚线向回找？ |
| [部分遮挡](../../docs/screenshots/aperture.png) · [小孔成像](../../docs/screenshots/pinhole.png) | 遮住透镜上半，分别看两个物点。换到小孔模型，缩短光屏。 | 哪种改变影响亮度，哪种可能使屏接不到完整的像？ |
| [折射](../../docs/screenshots/refraction.png) · [平面镜](../../docs/screenshots/mirror-distance.png) | 切到由水射向空气，把入射角调到 60°。在平面镜模型中改变镜的位置。 | 还有折射支路吗？镜子移动一格时，像移动几格？ |
| [离子](../../docs/screenshots/magnesium.png) · [粒子守恒](../../docs/screenshots/atom-balance.png) | 切换钠和镁，移出一个电子。换到反应示意图，对照产物档案后再调系数。 | 核电荷数变了吗？两端元素计数相等是否就能确认产物？ |
| [筒车](../../docs/screenshots/waterwheel.png) · [滚印](../../docs/screenshots/seal.png) | 追踪一只竹筒的转动。再把一枚印章滚过泥面。 | 水由谁送到高处？一排重复图案能说明用了几枚印章吗？ |
| [荆江弯道](../../docs/screenshots/jingjiang.png) | 在 `geography.r856.003` 保持首尾水位不变，改变河道弯曲程度。 | 相同落差分配到不同长度的河道，每千米的落差有何变化？ |
| [季节性转场](../../docs/screenshots/pasture.png) · [藏袍](../../docs/screenshots/plateau.png) · [民居](../../docs/screenshots/stone-house.png) | 在 `.016`、`.020`、`.021` 比较转场、一天中的穿法和房屋剖面。 | 记录能说明什么条件，哪些因素还需要其他资料？ |

在「化学 → 元素周期律 → 定制互动」试用「编排教具」。在专项里加入第一周期，比较氢和锂。在共用周期表里拖动原子序数。两种活动都能单独保存，导入时按当前主题、年级、教具和参数核对，并自动恢复对应的教具。

## 内容和依据

- [光学](optics.js)接入 130 项，涉及透镜成像、光的反射与折射、平面镜和影子。两项归在透镜主题中的玻璃板实验按原题改用平面镜模型。光路图省略像差和衍射，有些图会随场景缩放，读数以标注为准。薄透镜和折射分别参考 OpenStax 的[透镜成像](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)及[折射定律](https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction)。幻日示意参考[美国国家气象局](https://forecast.weather.gov/glossary.php?word=parhelion)。
- [化学](chemplus.js)接入 164 项，覆盖九年级 24 个主题。电子层、粒子位置与间距都经过简化。化学式、系数和元素计数可以相互核对，符号图不代表实际实验方案。
- [历史](historyplus.js)接入 233 项，涉及 18 个主题。工艺、生产、交通和交换网络用原创图表复现关系。示意路线、假设数值和图案用于比较，史实须查阅所附资料。
- [地理](earthmore.js)新增 `geography.r856.001` 至 `.022`，每项含原页链接、课标条目、独立教具、两道原创新题与一条可双向查看的关联，共 44 题和 22 条关联。教材为国家平台人教版地理[八年级上册](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4e916d49-8495-4606-9a97-672ba6489eb8.t/zh-CN/1787023057647/transcode/image/47.jpg)和[下册](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f02521c3-69db-4125-ab18-16e2232863ea.t/zh-CN/1772437431300/transcode/image/28.jpg)，分别 12、10 个要点，平台图号为印刷页加五。课标印刷第 16、17 页对应库中 40、41、44、45、49、50、52 号条目。模拟水量、比降与材料记录用于理解变量之间的关系。

## 覆盖和限制

原库按一至九年级 14 科主任务去重，物理净增 124 项、化学 164 项、历史 191 项。48 份补充记录和 22 个新地理要点另计。九科图谱和教材原题数量不变。

| 主任务接入方式 | R855 | R856 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 2,431 | 2,910 |
| 使用所在卡片的共用教具 | 15,761 | 15,282 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R855 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R856/build.py
python3.13 -m zipfile -e handoff/R856/Knowhow-R856.zip target/r856-check
node tests/check_r849.cjs target/r856-check
node tests/check_r856_optics.cjs
node tests/check_r833_ui.cjs target/r856-check/index.html --r848
for version in 849 850 851 852 853 854 855 856
do
  node tests/check_r${version}_ui.cjs target/r856-check/index.html
done
node tests/check_r849_coach.cjs target/r856-check
node tests/check_r854_coach.cjs target/r856-check
node tests/check_r854_controls.cjs target/r856-check
```

更改映射时，运行 `python3.13 handoff/R856/build.py --preview target/r856-check` 和 `node tests/check_r849.cjs target/r856-check --write`，再执行 `python3.13 handoff/R856/build.py --write`。解压到新目录后重跑核验。
