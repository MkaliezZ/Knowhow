# R685 · 高中物理与化学原页选练

接续 [R684 原图预核](../R684/review.json)，为高中物理 23 条、化学 9 条目录记录新增 32 个知识点、64 道题。新增 32 条同科关联、17 条数学关联和 15 条语文关联。[交接包](Knowhow-R685-handoff.zip)中 student 目录含题目和 4 张原创图，teacher 目录含答案、提示与解析。

## 一至九年级数学与英语

[分年级题包](Knowhow-R685-grades-1-9.zip)按年级和学科分为 18 组，收录课标或课堂活动题组及普通题组，按题号去重后共 20,551 道，均来自已有题库。381 道配图题的 SVG 随包提供。录音按组去重后共 723 份，链接固定到本批基线提交，导出时核对每个录音文件。可用下方命令建立内含 WAV 的离线包。

学生使用 student 目录。教师使用 teacher 目录的选练、答案和教材三张表。选练表列出课标条目、同科名称和理由、跨科路径名称和逐步理由。教材表列出同年级明确关联题号的版本、位置和来源，覆盖本包全部 2,046 道教材专项题。未指定教材时选普通题组。观察活动和书面答题分开记录。六年级英语另附 20 组原创任务及跨科迁移活动，按 EN6B 编号对照示例和评价要点。EN6B-15 只使用卡片词库。任务卡不计入题量或教材原页覆盖。

## 选练年级

平台的 catalog_grade 只标“高中年级”。下表沿用同科已登记册次的模块安排，并核对关联知识的起始年级。grade 为建议起练年级，实际开课进度以学校为准。

| 科目 | 高一 | 高二 | 高三 |
| --- | --- | --- | --- |
| 物理 | 必修第一、二册 6 条 | 必修第三册和选择性必修第一册 7 条 | 选择性必修第二、三册 10 条 |
| 化学 | 必修第一、二册 5 条 | 选择性必修 1 化学反应原理 2 条 | 选择性必修 3 有机化学基础 2 条 |

- [物理](../../content/standards/physics.md)从速度图的始末读数求动量变化，从力随时间的图像求冲量。图中负值按题目约定的正方向判读。课标链接为可检索的修订版全文，印刷页沿用库内条目。
- [化学](../../content/standards/chemistry.md)对照金属在不同条件下的现象，辨认反应速率的时间窗和中和放热的比较基准。苏教版选择性必修 3 第 10 图的“专题 1”是专题编号。本次改用第 9 图的第一单元首页，页码依据[第 6 图目录](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ea2d167f-30e3-4c4b-9376-aa1c7be5929c.t/zh-CN/1772437767075/transcode/image/6.jpg)明确列出的起页，正文未印页码。课标链接定位到修订版 PDF。
- [逐册清单](pages.json)记录 first、reference 与对应原图 SHA-256。苏教版另列 toc、toc_slide 和 toc_sha256。standard_pages 是课标印刷页，section 是对应条目。questions 按基础、迁移排列，same 和 cross 指向同科与跨科的关联知识点。
- 重新生成的[高中数学与英语索引](Knowhow-R685-grade-routes.zip)覆盖 3,066 个知识点。4 条数学路径改连反应速率、弯道切线或速度图题，题号不变。[一至九年级索引](../R680/Knowhow-R680-grade-routes.zip)重新生成后与 R680 一致，覆盖数学 3,713 个、英语 4,752 个知识点。一、二年级英语的 82 项按表 21 活动记录，课前题不能代替课堂观察。

## 逐册对照

教材印刷页和平台图序分列在斜线两侧。课标页码另按课标本身计算。

| 版本和编号 | 册次 | 教材印刷页 / 图序 | 选练任务 | 课标条目 |
| --- | --- | ---: | --- | --- |
| 教科版物理 · b9b62fbb | 必修 第一册 | [2 / 11](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b9b62fbb-f770-4294-906f-12d5aa5d9705.t/zh-CN/1787291667476/transcode/image/11.jpg) | 结合运动照片说明描述运动前为何要先选定参考系 | [1.1.3 位移、速度、加速度与匀变速直线运动（印刷第11页）](https://www.enjoyphysics.cn/Article3616) |
| 教科版物理 · 700a0ee7 | 必修 第三册 | [5 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/700a0ee7-8d29-ec53-0434-8a353554d633.t/zh-CN/1787023178899/transcode/image/10.jpg) | 根据带电体靠近验电器时金属箔的变化解释静电感应 | [3.1.1 静电现象与电荷守恒（印刷第17页）](https://www.enjoyphysics.cn/Article3616) |
| 教科版物理 · 62835cb6 | 必修 第二册 | [5 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/62835cb6-fd7b-410b-bbe5-a3aebc09fff3.t/zh-CN/1787023178379/transcode/image/10.jpg) | 在汽车转弯轨迹上按运动先后判断各点的速度方向 | [2.2.1 曲线运动的方向与条件（印刷第14页）](https://www.enjoyphysics.cn/Article3616) |
| 教科版物理 · 0c70ed75 | 选择性必修 第三册 | [5 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0c70ed75-dbf3-48d3-9aef-b1dd40dc3151.t/zh-CN/1772437752312/transcode/image/10.jpg) | 从空气体积和单位体积的分子数估算一次呼吸涉及的分子数 | [3.1.1 分子动理论与油膜估测（第 31 页）](https://www.enjoyphysics.cn/Article3616) |
| 教科版物理 · b0be47bc | 选择性必修 第二册 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b0be47bc-e545-c754-fb69-7d1bbb916996.t/zh-CN/1772437750962/transcode/image/10.jpg) | 根据导线方向和磁场方向判断安培力大小公式的适用条件 | [2.1.1 安培力（第 27 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科技版物理 · 81d864da | 必修 第一册 | [3 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/81d864da-a6ea-464e-bde6-8e8e948b94d8.t/zh-CN/1787023692676/transcode/image/10.jpg) | 从橡皮擦下落的例子判断研究运动时可以忽略哪些因素 | [1.1.2 质点模型的建立与取舍（印刷第10页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科技版物理 · 49504557 | 选择性必修 第一册 | [5 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/49504557-319c-4a33-a584-7482aafb6cd8.t/zh-CN/1772437762576/transcode/image/10.jpg) | 从汽车速度时间图读取两个时刻的速度并求动量变化 | [1.1.1 动量、冲量与系统边界（第 23 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科技版物理 · b2774427 | 选择性必修 第三册 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b2774427-227a-496b-805e-59b510c87ebe.t/zh-CN/1787023695040/transcode/image/10.jpg) | 根据分子直径与摩尔体积估算阿伏加德罗常量的数量级 | [3.1.1 分子动理论与油膜估测（第 31 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科技版物理 · 640f2aea | 选择性必修 第二册 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/640f2aea-c9c5-4a2d-9e90-a56a9690f3ef.t/zh-CN/1787023694252/transcode/image/10.jpg) | 用天平重新平衡时的砝码质量推断导线所受安培力 | [2.1.1 安培力（第 27 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · 2c518b19 | 必修 第一册 | [9 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2c518b19-968d-4083-8d1b-ac989c031d3d.t/zh-CN/1772437755901/transcode/image/10.jpg) | 根据物理学史材料比较粒子物理学和天体物理学研究的尺度 | [1.1.2 质点模型的建立与取舍（印刷第10页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · 846df0ee | 必修 第三册 | [9 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/846df0ee-4951-4746-82f8-75a285e699f6.t/zh-CN/1772437758673/transcode/image/10.jpg) | 通过摩擦起电前后的电荷转移解释电荷守恒 | [3.1.1 静电现象与电荷守恒（印刷第17页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · 75a175ee | 必修 第二册 | [9 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/75a175ee-981b-40e3-9c28-456843e588ff.t/zh-CN/1772437756707/transcode/image/10.jpg) | 在气垫导轨示意图中定位速度测量装置并说明动能定理的验证思路 | [2.1.2 动能定理（印刷第13—14页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · 74c7acb1 | 选择性必修 第一册 | [9 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/74c7acb1-7d10-4091-9290-f91bfdac0deb.t/zh-CN/1772437757798/transcode/image/10.jpg) | 比较落地时屈膝和直腿两种情况的缓冲时间与平均作用力 | [1.1.1 动量、冲量与系统边界（第 23 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · dc7e256d | 选择性必修 第三册 | [9 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dc7e256d-80e5-42bd-90d2-4cecc8bafe51.t/zh-CN/1772437760888/transcode/image/10.jpg) | 根据水分子和氧分子直径的估计值比较长度数量级 | [3.1.1 分子动理论与油膜估测（第 31 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科教版物理 · 737efb83 | 选择性必修 第二册 | [9 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/737efb83-7597-4199-903d-a0d2c2a42725.t/zh-CN/1772437759699/transcode/image/10.jpg) | 从电流天平的图和表中区分改变的量与保持不变的量 | [2.1.1 安培力（第 27 页）](https://www.enjoyphysics.cn/Article3616) |
| 粤教版物理 · b319a84d | 必修 第三册 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b319a84d-10f1-4ba0-8530-9a459f978eff.t/zh-CN/1787023691162/transcode/image/10.jpg) | 按靠近、分开和移走带电体的顺序解释导体两端的感应起电 | [3.1.1 静电现象与电荷守恒（印刷第17页）](https://www.enjoyphysics.cn/Article3616) |
| 粤教版物理 · 04a1fb1f | 选择性必修 第一册 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/04a1fb1f-56b2-423b-91d0-22786c474490.t/zh-CN/1754905608061/transcode/image/10.jpg) | 区分恒力冲量的方向和力随时间图线下的面积 | [1.1.1 动量、冲量与系统边界（第 23 页）](https://www.enjoyphysics.cn/Article3616) |
| 粤教版物理 · 8260ffe3 | 选择性必修 第三册 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8260ffe3-5065-4f32-bdc3-dd048f75ff7e.t/zh-CN/1787023691854/transcode/image/10.jpg) | 由油膜面积与油的体积估算分子直径并判断读图误差的影响 | [3.1.1 分子动理论与油膜估测（第 31 页）](https://www.enjoyphysics.cn/Article3616) |
| 粤教版物理 · 660e00ae | 选择性必修 第二册 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005931972/transcode/image/10.jpg) | 对照电流和磁场各自反向时的记录判断安培力方向 | [2.1.1 安培力（第 27 页）](https://www.enjoyphysics.cn/Article3616) |
| 鲁科版物理 · 5843dc73 | 必修 第一册 | [6 / 11](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5843dc73-d545-4766-8d1e-8476cde67e12.t/zh-CN/1772437753019/transcode/image/11.jpg) | 从空间站和蒸汽机实例说明物理学研究与技术发展的联系 | [1.1.1 近代实验方法的形成（印刷第10页）](https://www.enjoyphysics.cn/Article3616) |
| 鲁科版物理 · 927bd70c | 选择性必修 第一册 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/927bd70c-f2b3-401e-937b-047691bfa8e7.t/zh-CN/1688378187948/transcode/image/10.jpg) | 在恒力作用的直线运动中将合力冲量与动量变化对应 | [1.1.1 动量、冲量与系统边界（第 23 页）](https://www.enjoyphysics.cn/Article3616) |
| 鲁科版物理 · 49910438 | 选择性必修 第三册 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/49910438-fdab-4f61-a972-558818436b24.t/zh-CN/1772437755015/transcode/image/10.jpg) | 用悬浮颗粒的布朗运动说明液体分子运动的无规则性 | [3.1.2 扩散、布朗运动和速率分布（第 31 页）](https://www.enjoyphysics.cn/Article3616) |
| 鲁科版物理 · 2627e1d1 | 选择性必修 第二册 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2627e1d1-bacc-47a7-83f8-f6f7bc57f3a9.t/zh-CN/1688378030382/transcode/image/10.jpg) | 对照磁场分解图判断导线与磁场夹角改变时安培力的变化 | [2.1.1 安培力（第 27 页）](https://www.enjoyphysics.cn/Article3616) |
| 沪科技版化学 · 1982834a | 必修 第一册 | [7 / 12](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1982834a-3522-49d2-91b4-367ba2d9e5d0.t/zh-CN/1787023695847/transcode/image/12.jpg) | 为一组常见物质选择分类依据并说明同一物质可以按不同标准归类 | [内容要求2.1 元素与物质（第 14–15 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=17) |
| 沪科技版化学 · e4b37691 | 必修 第二册 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/e4b37691-459d-46c2-8807-dd36b3199348.t/zh-CN/1787023187138/transcode/image/10.jpg) | 由金属在不同条件下的变化对比反应产物和现象 | [内容要求2.4 金属及其化合物（第 15 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=18) |
| 沪科技版化学 · 31313b43 | 选择性必修1 化学反应原理 | [3 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/31313b43-2159-469c-9ee8-142b29ca1b7d.t/zh-CN/1772437770790/transcode/image/10.jpg) | 比较等质量的冰、水和水蒸气在物态变化过程中的内能变化 | [内容要求1.1 体系与能量（第 27 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=30) |
| 沪科技版化学 · a630b839 | 选择性必修3 有机化学基础 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a630b839-ed1d-40cb-99a0-aabfab26ab20.t/zh-CN/1787023696651/transcode/image/10.jpg) | 根据有机化学与其他学科的关系图举出一个交叉研究领域 | [内容要求2.4 有机化合物性质和转化的应用（第 47 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=50) |
| 苏教版化学 · 208b49ab | 必修 第一册 | [4 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/208b49ab-747d-4742-80a5-9e15c3e62241.t/zh-CN/1787291667226/transcode/image/10.jpg) | 按物质分类树区分单质、化合物和混合物 | [内容要求2.1 元素与物质（第 14–15 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=17) |
| 苏教版化学 · 404be997 | 必修 第二册 | [3 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/404be997-70ad-41c4-94cc-4230de60ab36.t/zh-CN/1772437764172/transcode/image/10.jpg) | 从浓度随时间的变化计算平均反应速率并标明单位 | [内容要求3.3 化学反应的限度和快慢（第 18 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=21) |
| 苏教版化学 · ea2d167f | 选择性必修3 有机化学基础 | [2 / 9](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ea2d167f-30e3-4c4b-9376-aa1c7be5929c.t/zh-CN/1772437767075/transcode/image/9.jpg) | 从生活用品的用途说明合成纤维等有机材料的性能要求 | [内容要求3.3 合成高分子（第 49 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=52) |
| 鲁科版化学 · 9c979989 | 必修 第二册 | [3 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9c979989-5bdc-43ef-87f9-3b0007924996.t/zh-CN/1772437763462/transcode/image/10.jpg) | 从微粒表读出质子和中子的电荷并由质量数推算中子数 | [内容要求3.1 原子结构与元素周期律（第 18 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=21) |
| 鲁科版化学 · 97ac34e8 | 选择性必修1 化学反应原理 | [4 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/97ac34e8-e154-44b3-9188-301d40a70501.t/zh-CN/1688378194529/transcode/image/10.jpg) | 对照不同酸碱组合的离子反应判断中和放热量相近的条件 | [内容要求1.2 化学反应与热能（第 28 页）](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=31) |

## 复核与重建

解压后可用包内 verify.py 核验交接 ZIP。若已保存原图，追加 `--images 图片目录`，按 `资源编号-图序.jpg` 核验 65 张图片（32 张首图、32 张选页和 1 张目录）的 SHA-256。交接包不含教材扫描件。完整导出摘要见 [state.json](state.json)。以下命令在仓库根目录运行，导出和打包需使用新的输出路径。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R685/verify.py handoff/R685/Knowhow-R685-handoff.zip --grades handoff/R685/Knowhow-R685-grades-1-9.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R685
python3 tests/export_grade_practice.py target/R685/grades-offline.zip
python3 tests/export_grade_practice.py target/R685/Knowhow-R685-grades-1-9.zip --audio-commit 290fd217e8d9845a8403773aee1ec13c4a27e2f8
python3 tests/export_core_nine.py . target/R685/Knowhow-R685-core-nine.zip
python3 tests/export_core_practice.py . target/R685/Knowhow-R685-practice.zip
python3 tests/grade_nine_routes.py --senior target/R685/routes.zip
python3 handoff/R685/verify.py target/R685/Knowhow-R685-core-nine.zip target/R685/Knowhow-R685-practice.zip --routes target/R685/routes.zip --grades target/R685/grades-offline.zip
python3 tests/export_handoff.py handoff/R685 target/R685/Knowhow-R685-core-nine.zip target/R685/Knowhow-R685-practice.zip target/R685/rebuilt.zip
python3 handoff/R685/verify.py target/R685/rebuilt.zip
```

## 后续核查

目录版本 493379552 中，高中物理 36 条、化学 20 条记录均已配题。九科 1,050 条中，990 条已配题。后续继续核查高中生物学 20 条、地理 15 条和地理图册 25 条，其中 4 张生物学章首未印页码。[同册目录复核](../../content/textbooks/biology-senior-chapter-openings.md)确认沪科技版两册及浙科版一册的章起页，北师大版一册仍待核。另有 21 条教材原页记录待核，两类清单可能重叠。每册一组选练不足以认定整册覆盖或课堂达标。
