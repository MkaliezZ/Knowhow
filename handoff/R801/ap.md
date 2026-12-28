# OpenStax 高中生物拓展读本页码对照

[按页查登记和题号](ap.csv) · [打开 2018 年版 PDF](https://d3bxy9euw4e147.cloudfront.net/oscms-prodcms/media/documents/APBiology-LR.pdf) · [版次与逐页核对记录](ap.json)

这份读本单独列为拓展资料。它保留原有的按章选练方式，不进入 30 册高中生物教材的按页选练索引。

## 怎样查页

先用知识点编号或题号筛选表格，再打开“原页地址”。浏览器未自动定位时，输入“PDF页”列的数字，在页眉左上或右上核对印刷页码和章名。例如打开[文件第 1709 页](https://d3bxy9euw4e147.cloudfront.net/oscms-prodcms/media/documents/APBiology-LR.pdf#page=1709)，左上角印 1700，右上为第 37 章。24 页均经逐页核对，不用固定差值推算其他版本的页码。

同一书页可能有多条登记。“登记索引”从 0 开始，须与“知识点编号”合用。两列题号留空的登记只供阅读。表中题号指向 Knowhow 现有练习，不代表原书题号。

## 统计范围

74 处登记涉及 27 个知识点、24 个书页。按用书年级，高一 36 处，高二 38 处。51 处有配题，23 处只读。按基础题号和迁移题号组合去重后有 29 组，共 57 个不同题号。其中 21 个知识点、8 组完整题对和 25 个题号也见于本轮 30 册教材的配题登记，统计时不能直接相加。

## 版本和复核

OpenStax, Rice University，*Biology for AP® Courses*，2018 年，修订号 `APB-2018-001(03/18)-BKB`。全书 PDF 共 1,802 页。[版权页](https://d3bxy9euw4e147.cloudfront.net/oscms-prodcms/media/documents/APBiology-LR.pdf#page=3)列出 PDF ISBN 978-1-947172-41-8、纸本 ISBN 978-1-947172-40-1 及 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。表中印刷页取自这份 PDF 的实印页眉，未另核实体纸本。

在仓库根目录使用 Python 3.11 或更高版本。第一条命令离线比对登记、页序与配题。第二条从现有题库和核对记录重建表格。

```sh
python3 -B handoff/R801/ap.py
python3 -B handoff/R801/ap.py --write
```

复核原件还需安装 pypdfium2。将上述 PDF 原文件保存为 `target/R801/ap/APBiology-LR.pdf`，运行下列命令核对文件长度、SHA-256、版次信息与 24 个页眉。

```sh
python3 -B handoff/R801/ap.py --sources target/R801
```
