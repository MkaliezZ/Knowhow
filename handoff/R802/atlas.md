# 高三地理 · 对读两份政府报告

两份报告都注明了资料来源。下列页码只定位报告，原登记的两个网页仍无实印页码。沿用已有题号，见[核验表](atlas.json)。

## V051　分类表能确定干旱发生的先后吗？

对读 [Drought Basics 的五类干旱](https://www.drought.gov/what-is-drought/drought-basics#types-of-drought) 和[纽约州奥农达加县 2025 年减灾规划第 1 卷](https://onondaga.gov/planning/wp-content/uploads/sites/260/2026/05/Onondaga-County-HMP-Volume-1_new.pdf#page=99)。翻到 PDF 第 99 页，右下角的 **4-17** 是第 4 章的页码。表 4-22 列五类，脚注 84 指向原网页。

请学生分别找出偏干天气、水系缺水和作物受影响的证据。两处分类顺序一致，英文表述稍有改写。表中水文类排在农业类之前，不足以确定某地先缺水还是作物先受影响。判断先后须另读题设中的观测时间。

## V053　图注写左右，图片却排成上下，怎样核日期？

先打开[加州水资源控制委员会 2024 年 3 月最终报告](https://www.waterboards.ca.gov/water_issues/programs/sgma/docs/tulare-lake/202403-tulare-lake-pbh-final-staff-report.pdf#page=184) 的图 4-3。**184 是 PDF 文件页**，这张图页未印页码。图注保留左右说法，实物为上下排列。请学生对齐南侧水体轮廓，再比较中北部的深蓝色区域。

| 报告图 4-3 | NASA 原图和拍摄日期 | 卫星与仪器 |
| --- | --- | --- |
| 上图 | [2023 年 2 月 1 日](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/151000/151284/tulare653_oli2_2023032_lrg.jpg) | Landsat 9 · OLI-2 |
| 下图 | [2023 年 4 月 30 日](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/151000/151284/tulare653_oli_2023120_lrg.jpg) | Landsat 8 · OLI |

日期、卫星和颜色含义见 [NASA Earth Observatory 原稿](https://science.nasa.gov/earth/earth-observatory/tulare-lake-grows-151284/)的首组影像说明。制图 Lauren Dauphin，撰文 Emily Cassidy，数据来自 USGS。两期假彩色图支持比较积水范围，不能直接量出水深或损失。

在仓库根目录运行 `python -B tests/test_r802_atlas.py` 核对归档。若已保存[核验表](atlas.json)所列六份原件并安装 pypdfium2 与 Pillow，可设 `R802_EVIDENCE=target/R802` 复核文件摘要、五类定义的改写和上下两图的对应关系。
