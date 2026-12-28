# V036 · 怎样把积云观察引用到具体一节？

高三地理选修 9 · 地理野外实习 · 9.8

课堂引用可写成 **WMO，International Cloud Atlas（WMO-No. 407），2017 年版，2.3.9.8**，附[英文原节](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html#printableArea)。从[图集首页](https://cloudatlas.wmo.int/en/home.html)手动查找时，依次进入[云 2.0](https://cloudatlas.wmo.int/en/clouds.html)、[云的描述 2.3](https://cloudatlas.wmo.int/en/descriptions-of-clouds.html)、[积云 2.3.9](https://cloudatlas.wmo.int/en/cumulus-cu.html)，再选补充说明与特殊云。前一节为积云的物理组成 2.3.9.7，后一节已转入积雨云 2.3.10。

## 读哪几段？

- **基础题**请看日变化列表的前两项。陆地与开阔海面的变化幅度不同。先按下垫面分组，再按时段对照。上午和午后的具体时窗来自题设。
- **迁移题**请看稳定层和垂直伸展两段。云顶铺展可提示上升受到抑制。单靠照片不能确定稳定层的高度，还需要独立的垂直观测资料。

同一网页在主库有两个入口。索引 0 供阅读，索引 2 挂接上述两题。[核验表](cloud.json)列明题号和段落。链接末端的 `#printableArea` 指向正文区，浏览器打印的页序不作为书页。

## 如何复核版本与引文？

| 核对项 | 原件与位置 | 能核实的内容 |
| --- | --- | --- |
| 发布形式 | [WMO 2017 年版前言](https://cloudatlas.wmo.int/en/foreword-to-the-2017-edition.html)及[香港天文台发布当日讲稿](https://www.hko.gov.hk/en/press/files/speech20170323e.pdf#page=1) | WMO 首次将图集制成网站。讲稿文件第 1 页记载当时上次更新纸本在 1987 年，[文件第 6 页图 3](https://www.hko.gov.hk/en/press/files/speech20170323e.pdf#page=6)展示网站与手机界面。 |
| 上线日期 | [香港天文台英文通讯第 66 期](https://www.hko.gov.hk/en/education/friends_hko/newsletter/Vol66_e/files/Vol66-e_p1.pdf#page=1)，实印第 1 页下半部 | 承建方确认 WMO 网站版于 2017 年 3 月 23 日发布。 |
| 引用顺序 | [WMO 2014 年写作指南](https://wmo.int/sites/default/files/WMO_Style_Guide_2014_en.pdf#page=38)，实印 36、38、40 页，对应 PDF 38、40、42 页 | 正文引文从出版物名称、编号写到具体层级。指南另给网址核对要求和在线书章示例。上面的课堂写法据此整理。 |
| 技术规则范围 | [WMO 第 49 号出版物第一卷](https://etrp.wmo.int/pluginfile.php/17441/mod_resource/content/0/49_I-2015-2017_en.pdf#page=12)，2015 年版、2017 年更新，实印罗马数字 x，PDF 第 12 页 | 第 9 条第 I 项列各云属的前四小节。积云定义 2.3.9.1 在内，本次引用的 2.3.9.8 在外。 |

**原登记仍待核印刷页。** 这些资料可证明网站版的发布时间和节号，无法证明后来是否另出同版印本。通讯、写作指南、技术规则及历版图集的页码只用于各自的原件。

从仓库根目录运行 `python -B tests/test_r803_cloud.py`。若有按核验表保存的原件，安装 pypdfium2 并设置 `R803_EVIDENCE=target/R803` 可再比对文件摘要、网页导航、印刷页和正文标记。
