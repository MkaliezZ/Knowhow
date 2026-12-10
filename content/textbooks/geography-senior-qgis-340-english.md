# 高三地理选修：QGIS 3.40 英文用户手册逐页选练

本册采用 QGIS 项目发布的英文版桌面用户手册。原版用于软件操作参考，本库用其中的图、参数表与示例做高三地理选修读图和资料判读。3.40 已停止维护。所列页码均单独核对英文 PDF；中文译本另有独立导读。 [英文版目录](https://docs.qgis.org/3.40/en/docs/user_manual/) · [官方英文 PDF](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf) · [中文版与历史地图案例](geography-senior-gis-page-practice.md)

| 印刷页／PDF文件页 | 原节与选练目标 | 原页证据 |
| --- | --- | --- |
| [117／129](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=129) | Layer coordinate reference systems · 分清原始坐标声明与工程的动态投影 | 图层参考系描述原数据的坐标；QGIS可把正确标注的不同图层动态投影到同一工程中显示。 |
| [197／209](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=209) | Layer metadata · 交接图层时核对资料的时间与空间范围 | 元数据分别保存空间或时间范围、来源说明与历史，支持核对共享图层的适用区域和时期。 |
| [219／231](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=231) | The Expression string builder · 在字段计算器按本区人口和平方千米面积求密度 | 表达式示例用区域人口除以面积。题中两片区的面积均换成平方千米，人口与边界使用同一口径。 |
| [375／387](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=387) | Operators · AND · 按两个阈值的交集复查入选地块 | 运算符表中的AND按两边的条件值计算；题目给定可逐行核对的模拟地块数据。 |
| [377／389](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=389) | Operators · IS · 把缺测属性和已观测的零值分别筛出 | IS运算符含空值处理；题中明确区分没有记录的人口和实测为零的公园面积。 |
| [378／390](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=390) | Operators · OR · 将满足任一条件的地块加入选择 | 运算符表给出OR的组合结果。课堂数据另设例外地块，用括号保留原有复合条件。 |
| [518／530](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=530) | Transformation algorithms · 区分控制点的拟合残差与边缘位置的核验 | 本节说明拟合会压低所用控制点的残差，控制点以外可能产生变形，尤其要留意外推到图幅边缘的情况。 |
| [540／552](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=552) | Graduated renderer · 对比两期专题图前核查分级界线及单位 | 分级渲染示例列出分级数、界值和图例标签。跨期比较使用题给的同一统计指标和相同分界。 |
| [586／598](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=598) | Field constraints · 让地块编号同时满足非空和唯一约束 | 字段约束分列Not null、Unique以及是否强制执行；配置提示与拒绝无效保存的效果不同。 |
| [626／638](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=638) | Editing attribute values · 为需要计算或排序的数值选字段类型 | 新建字段时分别指定名称、字段类型，以及数据源支持的长度和精度；字符与小数是不同类型。 |
| [634／646](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=646) | Snapping properties · 为共边描绘选择吸附的目标图层 | 吸附选项区分所有可见图层、当前图层以及分层配置，顶点或线段作为目标取决于设置。 |
| [636／648](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=648) | Topological editing · 核对移动共享顶点后两侧的界线 | 拓扑编辑会在移动共同顶点时维护相邻对象；跨图层还需要这些图层可见且可编辑。 |
| [894／906](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=906) | GPS Information Panel · 把定位时刻、水平精度和坐标记录在一起 | GPS信息面板报告经纬度、定位时刻和水平精度等项目。模拟样点比较资料保留原始位数和设备提示。 |
| [1091／1103](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=1103) | Network analysis · Direction · 把道路的允许方向用于检查路线是否可达 | 网络分析可从方向字段读出顺向、反向或双向通行规则；模拟有向路网中的最短路要满足这些规则。 |
| [1473／1485](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=1485) | Vector selection · 分别计算边界接触、相交和去重的点数 | 按位置选择的示意区分相交与包含，说明相交既可来自内部重叠也可来自接触；一个公共边界上的监测点可能同时与两块面相交。 |
| [1474／1486](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=1486) | Spatial predicates · Touch · 从面内与边界的共同点区分接触和重叠 | 本页说明Touch要求至少一个共同点且内部不交，还分别列出Disjoint、Overlap、Are within等谓词。 |
| [1611／1623](https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf#page=1623) | Offline Editing Plugin · 分清本地副本、所选要素和重新联网后的同步 | 离线编辑把所选远端图层存入本地数据库，可限定已选要素；离线更改要在重新连接后同步到主数据源。 |

原来登记的13个知识点均可从本册打开同页两题。题中模拟街区人口、公园面积、道路通行条件及卫星定位精度均由题干给定。手册说明拟合点的残差和图幅边缘的变形风险；检查点的独立性以及离线副本的披露范围，须在作业中另行说明。

学生可以在纸面判读字段、位置关系、图例与筛选结果。实际配准、采点、路网通行核实和离线同步要看课堂操作记录。
