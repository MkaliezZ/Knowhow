# R686 · 高中生物学、地理与图册原页选练

接续 [R684 原图预核](../R684/review.json)和 [R685 物理与化学](../R685/README.md)，本批补齐其余 60 条高中目录记录，共新增 60 个知识点、120 道题、60 条同科关联、29 条数学关联及 31 条语文关联。[交接包](Knowhow-R686-handoff.zip)的 student 目录含题目和 8 张原创图，teacher 目录含答案、提示与解析。

## 一至九年级数学与英语

重新生成的[选练索引](../R680/Knowhow-R680-grade-routes.zip)与 R680 一致。[分年级题包](Knowhow-R686-grades-1-9.zip)保留 R685 的 20,551 道题，按同一条原页记录补入 465 道已有题，去重后共 21,016 道。题包增量未计入本批新编题数。

| 学科 | 知识点 | 补入题目 | 去重题目 |
| --- | ---: | ---: | ---: |
| 数学 | 3,713 | 116 | 8,575 |
| 英语 | 4,752 | 349 | 12,441 |

- 教师按“同页选练”查同一条原页记录上的两个题号。8,441 组来自同年级教材，21 组为低年级复习，3 组按义教英语课标资料选练。后者涉及活动主持交接、探险日记和合作简讯。选题时先排除高年级来源，优先使用教材，再按年级接近程度选择。用本地服务时将“栏目”填入 `scope.unit`。栏目可有多组题，固定题号以题包为准。
- “选练”保留课标或课堂活动、普通题组、同科理由和跨科路径，题号与同页题组可不同。一、二年级英语的 82 项预备级活动需另记课堂观察。六年级英语另附 20 组原创任务。
- 按题号在 student 查题目，在 teacher 查答案。383 张图随包提供，764 份录音按年级和学科分组去重，下载版使用基线提交链接。离线版内含 WAV。用完整导出和 `--grades` 可逐题核对全部 16,930 条同页选题记录的来源、年级和题型。

[高中数学与英语索引](Knowhow-R686-grade-routes.zip)覆盖 3,066 个知识点。3 条高一数学路径改用地月系、太阳系和银河系的包含关系，题号不变。

## 选练年级

平台 catalog_grade 只标“高中年级”。grade 沿用相应册次的建议起练年级，实际进度以学校安排为准。每条关联都检查了另一端的年级。地理图册与地理教材共用地理题库。

| 目录类别 | 高一必修 | 高二选择性必修 |
| --- | ---: | ---: |
| 生物学 | 8 | 12 |
| 地理 | 7 | 8 |
| 地理图册 | 10 | 15 |

- [生物学](../../content/standards/biology.md)的鹿群折线图分别考查读数与增量。[同册目录](../../content/textbooks/biology-senior-chapter-openings.md)确认三册第一章从第 1 页起。北师大版选择性必修 3 的章首页码未明，改用本册第 36 图，印刷页码为 31。
- [地理](../../content/standards/geography.md)用风向箭头辨认近地面气旋，从地轴两端观察自转，结合面积比解释人口密度。资源枯竭型城市题取自选择性必修 3 图册，依据任务对应选择性必修 2 第 2.5 条。
- [逐册清单](pages.json)按 first、reference 和 toc 分别记录首图、选页及必要的目录图，附原图 SHA-256。questions 依次列基础题和迁移题，same 和 cross 指向关联知识点。practice_subject 是检索接口与题表使用的学科名。
- 课标链接打开[课标发布页](https://www.scmlzx.cn/news/202511/497838942620618752.html)，选择生物学或地理附件。standard_pages 为印刷页，standard_pdf 定位到对应 PDF 页，比印刷页大 3。standard_sha256 用于核对下载版本。表中保留课程目标、学业要求等对应层次。

## 逐册对照

教材印刷页和平台图序分列在斜线两侧。课标页码单列在条目中。

| 版本和编号 | 册次 | 教材印刷页 / 图序 | 选练任务 | 课标条目 |
| --- | --- | ---: | --- | --- |
| 北师大版生物学 · 1b48154c | 选择性必修1 稳态与调节 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1b48154c-67c1-4f48-9388-1f3178352a91.t/zh-CN/1787023663637/transcode/image/10.jpg) | 用物质交换模型区分细胞、内环境与外界环境 | [选择性必修1 稳态与调节 · 内容要求1.1.2（第 20 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 北师大版生物学 · dff90ad3 | 选择性必修3 生物技术与工程 | [31 / 36](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dff90ad3-175f-4c7d-acd4-1a7edb8becf7.t/zh-CN/1787023665187/transcode/image/36.jpg) | 由食品和医药产品的实例说明生物技术对生产生活的影响 | [选择性必修3 生物技术与工程 · 学业要求1（第 31 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科技版生物学 · 449c3aba | 必修1 分子与细胞 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/449c3aba-0d7e-4620-81b0-82fb1d893bd3.t/zh-CN/1787291654030/transcode/image/10.jpg) | 根据杂交水稻研究的时间和产量材料说明育种成果对粮食供给的意义 | [课程目标 · 生物学与社会发展（第 7 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科技版生物学 · 3a133cab | 必修2 遗传与进化 | [1 / 6](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3a133cab-78f3-4359-83e8-72aaf9dba364.t/zh-CN/1772437661427/transcode/image/6.jpg) | 结合章首科学史说明双螺旋结构模型与遗传信息研究问题的联系 | [必修2 遗传与进化 · 内容要求3.1（第 17 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科技版生物学 · adc5c83a | 选择性必修1 稳态与调节 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/adc5c83a-40bb-41b1-8c90-aaafa49d5234.t/zh-CN/1787023129187/transcode/image/10.jpg) | 依据示意图说明呼吸、循环、消化和泌尿系统在物质交换中的分工 | [选择性必修1 稳态与调节 · 内容要求1.1.3（第 20 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科技版生物学 · 17df4d83 | 选择性必修2 生物与环境 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/17df4d83-2991-4963-a827-f531089b5ecc.t/zh-CN/1787023660569/transcode/image/10.jpg) | 根据样方调查资料说明局部计数如何用于估算种群密度 | [选择性必修2 生物与环境 · 内容要求2.1.1（第 24 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科技版生物学 · 72db80ff | 选择性必修3 生物技术与工程 | [1 / 6](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/72db80ff-063e-4afc-a027-f2e0d9ecc26d.t/zh-CN/1787291654265/transcode/image/6.jpg) | 从章首的食物与工业产品实例区分产品用途和使用领域 | [选择性必修3 生物技术与工程 · 学业要求1（第 31 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科教版生物学 · 19ee712d | 必修1 分子与细胞 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/19ee712d-9ef8-4d67-9c1f-d08f8e8efef8.t/zh-CN/1772437653727/transcode/image/10.jpg) | 从水体生物示意图区分直接观察到的特征和需要进一步验证的判断 | [附录1 · 科学思维水平1（第 75 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科教版生物学 · 01aa24ab | 必修2 遗传与进化 | [2 / 9](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/01aa24ab-b4c7-4c08-ba80-e9d318653b85.t/zh-CN/1772437654568/transcode/image/9.jpg) | 按章首时间轴整理遗传信息研究中不同年代提出的问题 | [必修2 遗传与进化 · 内容要求概念3（第 17 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科教版生物学 · fd607dd9 | 选择性必修1 稳态与调节 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/fd607dd9-ef23-488b-bbc8-f39ad6b1c231.t/zh-CN/1772437655366/transcode/image/10.jpg) | 结合运动中出汗的材料说明水和电解质平衡的意义 | [选择性必修1 稳态与调节 · 内容要求1.2（第 21 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科教版生物学 · 1da14332 | 选择性必修2 生物与环境 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1da14332-cb18-4ca3-8d7a-44bdc776a645.t/zh-CN/1772437656430/transcode/image/10.jpg) | 区分种群增长数学模型中的时间与种群数量两个变量 | [选择性必修2 生物与环境 · 学业要求1（第 27 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 沪科教版生物学 · 29046737 | 选择性必修3 生物技术与工程 | [2 / 9](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/29046737-201f-4558-a10a-054af70f849e.t/zh-CN/1772437657199/transcode/image/9.jpg) | 在章首时间轴上区分传统食品的历史记载与近代科学认识 | [选择性必修3 生物技术与工程 · 学业要求1（第 31 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 浙科版生物学 · c2d7f565 | 必修1 分子与细胞 | [2 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c2d7f565-f856-4e4c-9bdc-de4bd89e827c.t/zh-CN/1787023661395/transcode/image/10.jpg) | 从元素组成表中找出人体细胞主要元素并比较所占比例 | [必修1 分子与细胞 · 内容要求1.1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 浙科版生物学 · ec55a812 | 必修2 遗传与进化 | [2 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ec55a812-315c-4301-b0d9-08baaa88f381.t/zh-CN/1787291654864/transcode/image/10.jpg) | 依据孟德尔研究的背景资料比较融合遗传与颗粒遗传的解释 | [必修2 遗传与进化 · 内容要求3.2.3（第 17 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 浙科版生物学 · 4c47b88f | 选择性必修3 生物技术与工程 | [1 / 9](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4c47b88f-6049-4c7a-a201-c540188f7bbb.t/zh-CN/1787291655044/transcode/image/9.jpg) | 根据章首资料区分社会需求和技术应用带来的成本变化 | [课程目标 · 生物学与社会发展（第 7 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 苏教版生物学 · f772c954 | 必修1 分子与细胞 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f772c954-440d-4a1f-b134-5718c02abc86.t/zh-CN/1754905496741/transcode/image/10.jpg) | 从科学家经历中区分研究兴趣、观察事实与解释 | [课程目标 · 科学探究（第 7 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 苏教版生物学 · 3a58cbac | 必修2 遗传与进化 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3a58cbac-f52d-4daa-a569-1889db49ab67.t/zh-CN/1772437658119/transcode/image/10.jpg) | 结合科学发现史说明新证据怎样修正已有认识 | [课程目标 · 科学思维（第 7 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 苏教版生物学 · edb20fce | 选择性必修1 稳态与调节 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/edb20fce-5f09-4bcc-988d-664d09bb4e96.t/zh-CN/1772437658966/transcode/image/10.jpg) | 用稳态与调节的学习导言说明多个系统协调活动的必要性 | [选择性必修1 稳态与调节 · 内容要求1.1.3（第 20 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 苏教版生物学 · 7ea582cb | 选择性必修2 生物与环境 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/7ea582cb-5cf9-45d2-97f5-a3d1c0827323.t/zh-CN/1772437659972/transcode/image/10.jpg) | 依据导言将能量流动和种群数量变化分别与物理、数学方法联系 | [选择性必修2 生物与环境 · 学业要求3（第 27 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 苏教版生物学 · 7571ad8f | 选择性必修3 生物技术与工程 | [3 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/7571ad8f-6735-46f8-ab07-a365be6c805d.t/zh-CN/1787291653901/transcode/image/10.jpg) | 从导言列举的社会议题中区分技术应用的收益和需要讨论的伦理问题 | [选择性必修3 生物技术与工程 · 学业要求3（第 31 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图中华地图版地理 · 7a8797ab | 必修 第一册 | [7 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/7a8797ab-dcee-4bb8-88f8-c6b67f0ac667.t/zh-CN/1787023677564/transcode/image/10.jpg) | 读地理信息系统图层叠加示意图区分道路、建筑和绿化等数据 | [高中必修 · 地理1 · 1.12（第 11 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图中华地图版地理 · 4561f44a | 必修 第二册 | [7 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4561f44a-dd77-4f82-8c10-b280522e80b1.t/zh-CN/1772422831850/transcode/image/10.jpg) | 用世界人口稠密区资料区分人口总量、人口密度和统计年份 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图中华地图版地理 · 416cedfa | 选择性必修1 自然地理基础 | [7 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/416cedfa-fac4-439e-a69c-e74404cf92f2.t/zh-CN/1787023678333/transcode/image/10.jpg) | 对照纬线示意图比较不同纬度的自转线速度和角速度 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图中华地图版地理 · a4180ebe | 选择性必修2 区域发展 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a4180ebe-60bd-4693-9e7c-0d59d772017f.t/zh-CN/1787023679866/transcode/image/10.jpg) | 结合318国道沿线地图和景观照片辨认跨越的不同区域 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图版地理 · ab77f3bd | 必修 第一册 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ab77f3bd-5fb6-4061-a8f3-8d843ebd4d55.t/zh-CN/1787023676779/transcode/image/10.jpg) | 用层级图比较地月系、太阳系和银河系的包含关系 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图版地理 · 52e14ba5 | 必修 第二册 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/52e14ba5-4e60-4be6-b9ad-bd310b6c80d8.t/zh-CN/1787023151417/transcode/image/10.jpg) | 结合海拔分组表比较不同大洲人口密度随海拔的变化 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图版地理 · d68ab621 | 选择性必修1 自然地理基础 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d68ab621-05bc-446b-a298-8b255d8e7fef.t/zh-CN/1773191393904/transcode/image/10.jpg) | 用公转轨道示意图辨认近日点与远日点及对应月份 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 中图版地理 · 19e3274b | 选择性必修3 资源、环境与国家安全 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/19e3274b-7671-43e6-8f0b-10881e8733ef.t/zh-CN/1787023151707/transcode/image/10.jpg) | 按水资源表区分咸水、淡水总量与较易利用的淡水 | [高中选择性必修3 · 资源、环境与国家安全 · 3.1（第 16 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 湘教版地理 · 79529883 | 必修 第二册 | [4 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/79529883-0f83-41ff-879e-57c2420f8020.t/zh-CN/1754905527327/transcode/image/10.jpg) | 比较各洲城镇人口比例并区分调查年份和预测年份 | [高中必修 · 地理2 · 2.4（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 湘教版地理 · 46b09a84 | 选择性必修1 自然地理基础 | [4 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/46b09a84-1e5d-41d9-8a3a-d2e8647fa3a7.t/zh-CN/1754905528706/transcode/image/10.jpg) | 根据地球自转和公转示意图区分恒星日与太阳日 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 湘教版地理 · 96c46317 | 选择性必修2 区域发展 | [2 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/96c46317-16ee-4a5d-bf24-41033203dc29.t/zh-CN/1754968739371/transcode/image/10.jpg) | 按图例说明我国自然区域的划分依据和主要范围 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 鲁教版地理 · 8fdae729 | 必修 第一册 | [3 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8fdae729-505e-47b2-b351-fc9bb3bd02a4.t/zh-CN/1787291664251/transcode/image/10.jpg) | 对照星云、流星和彗星图识别不同天体或天文现象 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 鲁教版地理 · d5e54b3b | 必修 第二册 | [5 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d5e54b3b-af1e-48d0-ad6e-a274c9cc3117.t/zh-CN/1787291663931/transcode/image/10.jpg) | 叠合黑龙江、吉林人口密度与黑土分布图讨论土壤条件的影响 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 鲁教版地理 · 4883514d | 选择性必修1 自然地理基础 | [5 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4883514d-585b-45fa-8d59-60edc1606847.t/zh-CN/1787291664347/transcode/image/10.jpg) | 依据地球自转偏向示意图判断南北半球水平运动物体的偏转方向 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 鲁教版地理 · 7a1e6be9 | 选择性必修3 资源、环境与国家安全 | [5 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/7a1e6be9-a4b6-4d5f-8039-a226b21b0040.t/zh-CN/1787291664231/transcode/image/10.jpg) | 将矿产资源储量、世界位次与人均占有量分栏比较 | [高中选择性必修3 · 资源、环境与国家安全 · 3.2（第 16 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图中华地图版地理图册 · 78746eeb | 必修 第一册 | [8 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/78746eeb-8487-4504-b10c-7e1385ad08a1.t/zh-CN/1787291703611/transcode/image/10.jpg) | 用示意图和分布图区分太阳辐射的能量传递与空间差异 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图中华地图版地理图册 · 9779b1cb | 必修 第二册 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9779b1cb-e27f-4c9d-b5ae-25b65d747e09.t/zh-CN/1776154502415/transcode/image/10.jpg) | 由世界人口纬度分布图与北美洲年降水量图比较人口分布的空间差异 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图中华地图版地理图册 · 66dcb89a | 选择性必修1 自然地理基础 | [8 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/66dcb89a-f1ee-46c1-b022-bef71b2b97fd.t/zh-CN/1787023658986/transcode/image/10.jpg) | 对照南北半球气旋图识别水平运动偏向及其方向差异 | [高中选择性必修1 · 自然地理基础 · 1.4（第 14 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图中华地图版地理图册 · 76399e76 | 选择性必修2 区域发展 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/76399e76-d2f2-4f72-bff2-cf26ef7b8e8f.t/zh-CN/1787023659775/transcode/image/10.jpg) | 用不同时期的城区图比较同一区域内部空间格局的变化 | [高中选择性必修2 · 区域发展 · 2.2（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图中华地图版地理图册 · 5c4b3a0e | 选择性必修3 资源、环境与国家安全 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5c4b3a0e-a154-4d1d-9fa7-9e6d0be3ebe2.t/zh-CN/1787291704524/transcode/image/10.jpg) | 将东亚、东南亚与南亚的地形、降水和水稻种植面积分布图按区域对照 | [高中选择性必修3 · 资源、环境与国家安全 · 3.1（第 16 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图版地理图册 · eaf90d3b | 必修 第一册 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/eaf90d3b-7a81-4e4f-ac1a-8b3f591f6218.t/zh-CN/1787291701384/transcode/image/10.jpg) | 由示意图识别太阳辐射影响地表和人类活动的不同途径 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图版地理图册 · 1f30bcf5 | 必修 第二册 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1f30bcf5-87de-4875-bc3f-b26a39dd42cd.t/zh-CN/1787291702138/transcode/image/10.jpg) | 对照四川省地形与人口分布图辨认人口较密集的地区 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图版地理图册 · 737da01b | 选择性必修1 自然地理基础 | [8 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/737da01b-7e31-441d-befb-26ae010600ed.t/zh-CN/1772440017435/transcode/image/10.jpg) | 用昼夜半球图与时区图区分昼夜交替和地方时差异 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图版地理图册 · f3d72573 | 选择性必修2 区域发展 | [8 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f3d72573-96e9-4451-be3f-e026ca35684b.t/zh-CN/1776155092424/transcode/image/10.jpg) | 对照全国、山东省和夏津县地图识别区域的层次性 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套中图版地理图册 · 1eddb455 | 选择性必修3 资源、环境与国家安全 | [8 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1eddb455-be81-468b-a35f-2f8041e11614.t/zh-CN/1776155271812/transcode/image/10.jpg) | 用不同范围的水资源图表比较水资源总量与空间分布 | [高中选择性必修3 · 资源、环境与国家安全 · 3.1（第 16 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套人教版地理图册 · c4a420be | 必修 第一册 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c4a420be-3e22-4b5f-8f79-ef2c7a5c3c69.t/zh-CN/1788769250804/transcode/image/10.jpg) | 按空间尺度将地球所在的天体系统与右侧图像配对 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套人教版地理图册 · 23094e58 | 必修 第二册 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/23094e58-73b9-4f6f-b42f-cf9bb0a53eca.t/zh-CN/1772439822864/transcode/image/10.jpg) | 比较世界人口密度图与人口超过一亿的国家分布图的图例和统计对象 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套人教版地理图册 · 9098cb0a | 选择性必修1 自然地理基础 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9098cb0a-0cd8-4d27-982b-d189d4e0ec6b.t/zh-CN/1688378185266/transcode/image/10.jpg) | 对照南北极上空俯视图判断地球自转方向 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套人教版地理图册 · da944a29 | 选择性必修2 区域发展 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/da944a29-9de3-4277-b29a-b1316c43270d.t/zh-CN/1688378283652/transcode/image/10.jpg) | 区分中国四大地理区域与干湿区两幅图采用的划分标准 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套人教版地理图册 · 88d7cf7a | 选择性必修3 资源、环境与国家安全 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/88d7cf7a-f066-4a7a-b4d2-80bb9d802a56.t/zh-CN/1688378173592/transcode/image/10.jpg) | 对照示意图把自然环境服务类型与人类福祉的具体需求配对 | [高中选择性必修3 · 资源、环境与国家安全 · 3.6（第 17 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套湘教版地理图册 · 664359b6 | 必修 第一册 | [6 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/664359b6-7f26-466e-bb00-7d6e11324dfb.t/zh-CN/1788769301749/transcode/image/10.jpg) | 将自然地理环境组成图与人类活动示意图中的要素相联系 | [高中必修 · 地理1 · 1.2（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套湘教版地理图册 · 01cef873 | 必修 第二册 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/01cef873-7362-4ed4-9583-faf5f5d43502.t/zh-CN/1772437595896/transcode/image/10.jpg) | 将世界人口分布图与分纬度统计图对应并辨认人口集中的纬度带 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套湘教版地理图册 · d9c29723 | 选择性必修1 自然地理基础 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d9c29723-e6a9-4c39-b6d6-577f9dec11b9.t/zh-CN/1688378283298/transcode/image/10.jpg) | 结合自转特征表和北极星附近星辰的运动轨迹解释自转现象 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套湘教版地理图册 · 4954f64e | 选择性必修2 区域发展 | [6 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4954f64e-8a2f-4f4b-82d7-fbf35f201db1.t/zh-CN/1688378079176/transcode/image/10.jpg) | 对照东南亚和中国三大自然区图比较区域尺度与划分角度 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套湘教版地理图册 · 8333775d | 选择性必修3 资源、环境与国家安全 | [6 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8333775d-90b7-4ca2-ad93-93e2f23fe02c.t/zh-CN/1688378165091/transcode/image/10.jpg) | 对照自然资源分类图和更新周期表解释可再生资源的利用限制 | [高中选择性必修3 · 资源、环境与国家安全 · 3.1（第 16 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套鲁教版地理图册 · 56a3b3f2 | 必修 第一册 | [8 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005913083/transcode/image/10.jpg) | 对照太阳大气结构图和地表太阳辐射分布图区分两种图示的对象 | [高中必修 · 地理1 · 1.1（第 10 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套鲁教版地理图册 · 0a8cc816 | 必修 第二册 | [8 / 10](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005914074/transcode/image/10.jpg) | 比较中国城市分布与气候区图、北京市地形与人口分布图的空间联系 | [高中必修 · 地理2 · 2.1（第 12 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套鲁教版地理图册 · 9bea0763 | 选择性必修1 自然地理基础 | [8 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005915084/transcode/image/10.jpg) | 对照偏向示意图和河岸图辨认运动方向、偏转方向与河岸位置 | [高中选择性必修1 · 自然地理基础 · 1.1（第 13 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套鲁教版地理图册 · 3809366b | 选择性必修2 区域发展 | [8 / 10](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005916034/transcode/image/10.jpg) | 结合两类区域图说明不同目的如何影响区域划分 | [高中选择性必修2 · 区域发展 · 2.1（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |
| 配套鲁教版地理图册 · a5b1f2b8 | 选择性必修3 资源、环境与国家安全 | [8 / 10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005916919/transcode/image/10.jpg) | 从中国资源枯竭型城市分布图提取统计年份及区域分布特点 | [高中选择性必修2 · 区域发展 · 2.5（第 15 页）](https://www.scmlzx.cn/news/202511/497838942620618752.html) |

## 复核与重建

解压后可用包内 verify.py 核验交接 ZIP。若已保存原图，追加 `--images 图片目录`，按 `资源编号-图序.jpg` 核验 123 张图片（60 张首图、60 张选页和 3 张目录）的 SHA-256。可加 `--standards 课标目录` 核对 biology.pdf 与 geography.pdf。交接包不含教材扫描件和课标 PDF。完整导出摘要见 [state.json](state.json)。以下命令在仓库根目录运行，导出和打包需使用新的输出路径。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R686/verify.py handoff/R686/Knowhow-R686-handoff.zip --grades handoff/R686/Knowhow-R686-grades-1-9.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R686
python3 tests/export_grade_practice.py target/R686/grades-offline.zip --page-pairs
python3 tests/export_grade_practice.py target/R686/Knowhow-R686-grades-1-9.zip --page-pairs --audio-commit e91fcd8935efdcd637b6410f3dee552b437ab4e5
python3 tests/export_core_nine.py . target/R686/Knowhow-R686-core-nine.zip
python3 tests/export_core_practice.py . target/R686/Knowhow-R686-practice.zip
python3 tests/grade_nine_routes.py --senior target/R686/routes.zip
python3 handoff/R686/verify.py target/R686/Knowhow-R686-core-nine.zip target/R686/Knowhow-R686-practice.zip --routes target/R686/routes.zip --grades target/R686/grades-offline.zip
python3 tests/export_handoff.py handoff/R686 target/R686/Knowhow-R686-core-nine.zip target/R686/Knowhow-R686-practice.zip target/R686/rebuilt.zip
python3 handoff/R686/verify.py target/R686/rebuilt.zip
```

## 后续核查

平台目录版本 493379552 的九科 1,050 条记录含义教 802 条、高中 248 条，每条至少有一组原页练习。逐册全部章节、所有版本及课堂表现仍需核验。review/textbooks.csv 另列 21 条尚未确认的教材出处，含六年级下册人教版 PEP 新教材 20 条及高中生物学 1 条。核到对应原页前，继续使用表中另列的选练来源。
