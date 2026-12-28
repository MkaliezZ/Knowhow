# 化学 · 先看流向，再选分母

## V033　11 MWh 的电池以最大功率放电，能维持多久？

[美国能源信息署 2018 年 1 月 8 日原文](https://www.eia.gov/todayinenergy/detail.php?id=34432)用能量与功率的比值说明时长。要查具体设备，按正文第 2 段进入[年度调查 EIA-860](https://www.eia.gov/electricity/data/eia860/)，下载 [2016 年数据包](https://www.eia.gov/electricity/data/eia860/archive/xls/eia8602016.zip)。文中两张图的图注另列月度调查 EIA-860M，不能据两图读出某台机组的储能量。

解压后并排打开 `Form EIA-860 (2016).pdf` 和 `Form EIA-860 Insturctions (2016).pdf`。第二份文件名保留压缩包里的拼写。下表各处的实印页码与 PDF 文件页一致。列号对应 `3_4_Energy_Storage_Y2016.xlsx` 中的 `Operable` 表，第 2 行为列名。

| 调查项目 | 原表页码与题号 | 填表说明页码 | 数据列 |
| --- | --- | --- | --- |
| 铭牌能量，MWh | 第 13 页第 34 题 | 16 | R |
| 最大充电功率，MW | 第 13 页第 35 题 | 16 | S |
| 最大放电功率，MW | 第 14 页第 36 题 | 17 | T |
| 储能技术代码 | 第 14 页第 37 题 | 17，表 5b | U 至 X |
| 报告年内承担的用途，可多选 | 第 14 页第 40 题 | 18 | AA 至 AK |

**先遮住 S、T 两列的列名。** 第 22 行是阿拉斯加州厂站代码 57583、机组号 BESS。R、S、T 分别填 11、4、40。两列功率的单位相同，哪一列才说明向外供电的能力？

假设满电、铭牌能量全部可用、恒功率放电且忽略损耗。按最大放电功率计算，11 ÷ 40 小时为 **16.5 分钟**。若误用充电功率，结果会变成 165 分钟。这个估算不能代替现场放电记录。再用表 5b 查 U22 的 NIB，确认它属于镍系电池。

**换一行再试。** 按 I 列筛选 `Batteries`，67 行里有 8 行的充、放电功率不同，原表行号为 5、22、30、34、35、45、46、71。第 18 行的 R、S、T 都空缺，无法计算时长。可用[储能实验](../R774/README.md)更改负荷与持续时间，再核对哪些设备满足条件。

## V031、V032　为什么反应器入口流量大于新料流量？

[LearnChemE 原讲解](https://learncheme.com/quiz-yourself/interactive-self-study-modules/recycle-mass-balances/recycle-mass-balances-screencasts/)的第一例给出三项条件。每小时加入 100 kmol 的 A，反应器消耗入口 A 的 60%，分离单元把**剩余 A 的 20%**随产物送出系统。下列数值由网页题干推算，题库中的课堂设例另有给定值。

1. **V032 看回流。** 设每小时进入反应器的 A 为 F kmol。未反应的 A 有 0.40F kmol，其中 80% 回到入口。稳态下 F = 100 + 0.32F，所以入口约为 147.06 kmol/h，其中回流约 47.06 kmol/h。
2. **V031 看分母。** 每小时约消耗 88.24 kmol 的 A。按反应器入口算，单程转化率为 60%。按新料算，全流程转化率约为 88.24%。剩下约 11.76 kmol/h 的 A 随产物离开系统，恰好与消耗量合计为新料流量。

**找同一段课。** 在课程站的 [Felder、Rousseau 第三版配套视频索引](https://learncheme.com/screencasts/mass-energy-balances/textbook-felder-3rd/#45-recycle-and-bypass)展开 4.5，首项 *Recycle in a Chemical Reactor* 连接到原课页使用的[同一视频](https://www.youtube.com/watch?v=K7cd3At6LUA)，另有[课程站备用入口](https://learncheme.com/wp-content/uploads/2021/08/video_K7cd3At6LUA.mp4)。4.5 是这份索引的节号。

上述三项的原登记都是网页。调查表与说明的页码只用于核对数据，视频索引只用于查课。[原题号与原文](../R806/chem.json)沿用原登记，三项仍待核同版印刷页。
