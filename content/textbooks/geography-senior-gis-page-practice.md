# 高中地理 GIS 原页选练

在学习页选择“地理 → 高中 → 高三”，再按下方的版本、册次和活动名选练。11 个入口覆盖 8 个知识点，每项各有一道基础题和一道迁移题。两类高中补充资料分别提供软件操作说明和地图配准研究方法。 [地理课程与教材](../standards/geography.md)

## QGIS 3.40 官方软件手册

版本选“QGIS 项目（官方软件手册）”，册次选“QGIS Desktop 3.40 用户指南（简体中文下载版）”。下表按手册印刷页排列。第 185 页的两个入口分别练习选择集和空值，题中的地块编号、人口、面积与测站记录均为课堂示例。 [QGIS 3.40 用户指南](https://docs.qgis.org/3.40/zh-Hans/docs/user_manual/)

| 学习页活动名 | 基础与迁移 | 印刷页 | PDF 原页 |
| --- | --- | ---: | --- |
| 解释图层坐标并比较工程显示 | 找回图层原有的坐标参考系，再判断切换工程坐标系后，原文件里的坐标是否发生变化。 | 115 | [第 129 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=129) |
| 读懂工程的默认长度单位 | 读出“未知单位”的量测限制，再比较分别以英尺和米记录的两段长度。 | 116 | [第 130 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=130) |
| 按人口与公园面积筛选共同地块 | 保留恰好达到阈值的地块，再从两份名单中筛出同时满足人口和面积条件的地块。 | 185 | [第 199 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=199) |
| 用缺失条件识别空值 | 从模拟表中识别 NULL，再解释同一地块为何能同时出现在“人口缺测”和“公园面积为零”两份名单上。 | 185 | [第 199 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=199) |
| 从总人口和有效面积推算密度 | 确定人口密度的分母和单位，再读两个模拟片区的人口与面积，比较哪处更稠密。 | 214 | [第 228 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=228) |
| 用非空和唯一约束检查地块编号 | 核对每块地都有编号且编号互异，再判断为什么一个已重复的编号在出现警告后仍能保存。 | 582 | [第 596 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=596) |
| 保存带单位和精度的数值字段 | 把面积数值和单位分别记录，再为以千米表示、需要排序的路线长度选择合适的字段类型和精度。 | 622 | [第 636 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=636) |
| 保持相邻面的共边一致 | 判断移动共享顶点后两侧边界应如何变化，再核对跨图层维护共边所需的可见和编辑状态。 | 631 | [第 645 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=645) |
| 比较只共边的要素并复核点数 | 判读两个只共边的面是否相交、接触，再根据稳定点号合并两区边界上重复命中的监测点。 | 1300 | [第 1314 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=1314) |
| 核对坐标轴的排列次序 | 依据字段约定判断交换 X、Y 的作用，再用经纬度已知的测站复核一批轴序颠倒的记录。 | 1424 | [第 1438 页](https://docs.qgis.org/3.40/pdf/zh_Hans/QGIS-3.40-DesktopUserGuide-zh_Hans.pdf#page=1438) |

## 都灵历史地图配准研究论文

版本选“ISPRS Annals（地理信息研究论文）”，册次选“十九世纪都灵文化遗产的历史地图配准案例（2015）”。R. Tamborrino 与 F. Rinaudo 在第 2.1 节说明如何用坐标已知的独立检查点检验配准精度，图 1 展示了检查点的偏差。题中的路口是模拟示例。 [论文原文与作者信息](https://isprs-annals.copernicus.org/articles/II-5-W3/307/2015/)

| 学习页活动名 | 基础与迁移 | 印刷页 | PDF 原页 |
| --- | --- | ---: | --- |
| 用未参与拟合的已知点检查位置误差 | 挑选坐标已知、未用于拟合的路口做独立检查，再解释为何地图在拟合点附近吻合，南端仍有明显偏差。 | 308 | [第 2 页](https://isprs-annals.copernicus.org/articles/II-5-W3/307/2015/isprsannals-II-5-W3-307-2015.pdf#page=2) |
