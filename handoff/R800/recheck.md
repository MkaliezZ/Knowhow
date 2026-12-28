# 理科原件补查

[打开 55 处登记的核对表](recheck.csv) · [原待核清单](../R792/remaining.csv) · [复验脚本](recheck.py)

## 从登记号找到原段

在表中按登记号搜索，用“实读地址”打开原文，再按“定位提示”找章节、图注或条目。同一网页可能承担几个知识点，读到网页开头后还要核对问题标题。原址的 HTTP 状态只记录本次直接取回的结果，可能随访问方式和时间变化。

本轮核对 42 份材料。按登记计，35 处查到原网页，10 处查到出版社目录，7 处读到网页存档，另有课程源稿、词条接口和观测数据各一处。原址有 47 处返回 200、7 处返回 403、1 处返回 404。42 份材料均有实际文件摘要和定位标记。仍有 44 处网页、10 处目录或索引、1 处观测资料缺同版印刷页，保留原状态。

| 登记号 | 阅读时怎样核对 |
| --- | --- |
| V016 | [Mobile CSP 作者源稿](https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L92-L106)给出本课模拟器操作和排障段落。行号可找段落，教师排障单的页码仅属于该单。 |
| V020–V026、V027–V029 | [《算法初步》](https://www.sste.com/index.php/books1/2979.html)和[《移动应用设计》](https://www.sste.com/books1/2388.html)分别对应 ISBN 978-7-5428-7825-0 和 978-7-5428-7141-1。出版社列出项目目录，样章和附件栏未见学生正文。《移动应用设计》目录给出的起页不能定位到项目中的知识点。 |
| V031、V032 | [LearnChemE 同一课](https://learncheme.com/quiz-yourself/interactive-self-study-modules/recycle-mass-balances/recycle-mass-balances-screencasts/)有两个阅读位置。先看开头如何描述回流，再比较单程转化和总转化公式各自使用的进料量。 |
| V039 | [地调局试采大事记](https://m.cgs.gov.cn/ddyw/202004/t20200401_560842.html)第二轮写 30 天。与[《人民日报》2020 年 3 月 27 日国内版第 12 版](https://web.archive.org/web/20200427095918id_/http://www.pmo.cas.cn/xwdt2019/cmsm2019/202003/P020200327318503721124.pdf#page=1)右栏常钦、李刚的报道对读。报道写 1 个月，累计 86.14 万立方米，日均 2.87 万立方米。60 天指第一轮。第 12 版只属于这篇报道，试采量也不能直接当作储量。 |
| V041、V042 | [应急管理部原稿](https://www.mem.gov.cn/xw/yjglbgzdt/202601/t20260116_592135.shtml)第二、三节分别讨论不同灾种。V041 查主汛期和台风，V042 查西南地质灾害。表中记录解压后的 HTML 摘要，旧表记录压缩响应。 |
| V043 | [原站](https://www.mofa.go.jp/press/release/pressite_000001_01228.html#maincontents)直接请求返回 403，表内链接到 [2025 年 11 月存档](https://web.archive.org/web/20251101104317id_/https://www.mofa.go.jp/press/release/pressite_000001_01228.html#maincontents)。对照[中日公告](../R794/documents.md)时分别列出事件日期和公告日期。 |
| V046、V047 | [同一篇专家问答](https://www.mee.gov.cn/xxgk2018/xxgk/xxgk15/202002/t20200211_762584.html)第四问查气象预报，第二问查交通量、排放和监测。转载页的网页分页无法证明报纸版号。 |
| V057 | [旧站](https://www.fao.org/locusts/faqs/en/)返回 404。打开 [2025 年 9 月存档](https://web.archive.org/web/20250913142957id_/https://www.fao.org/locusts/faqs/en/#c729281)，核对危害问答的标题。旧页面唯一的 PDF 链接位于另一问。[现行问答](https://www.fao.org/locust-watch/resources/frequently-asked-questions-%28faqs%29-about-locusts/)有 25 项，未找到旧标题及 `c729281`。不同年份的同名锚点也可能指向不同问题，见[历版对照](../R780/web.json)。 |
| V059、V060 | 英国野外实习资料的同一页面上，V059 查横剖面测量，V060 查野外速写和照片说明。两行共用一份存档，分别保留 `#cross` 和 `#sketch`。 |
| V143 | 原网页需要加载词典内容。核对[英文患者版词条接口](https://webapis.cancer.gov/glossary/v1/Terms/cancer.gov/Patient/en/556412)的条目号、词名和定义字段。 |
| V206 | [鲗鱼涌观测说明](../R792/tide.md)对应 3292 号记录的 13 个整点值。时间用 UTC，水位单位为毫米。整点序列的局部高值不能直接当作高潮时刻。 |

## 怎样复验

在仓库根目录运行 `python3 -B handoff/R800/recheck.py`，离线对照 R792 的登记号、学科、知识点、原链接和版本。附加 `--sources 资料目录` 可按表中“复验文件”列核查 42 份文件的字节数、SHA-256 和定位标记。另将上面的《人民日报》整版和粮农组织现行问答分别保存为 `V039.paper.pdf`、`V057.current.html`。这两份对照文件单独计数，报纸版面复验需要 pypdfium2。

复验文件采用原始响应体解压后的字节，不经浏览器另存、转码或格式化。多个地址仅片段不同会共用一个文件。网页可能变动，摘要有变化时需回看标题、版本和锚点。定位标记用于检查文件是否包含指定文字或标识，不能单独证明页码。
