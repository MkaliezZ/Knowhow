# R694 高中信息科技移动应用设计选修核验

R693 末三项已有 Mobile CSP 网页选练。这次增加三个有印刷页码的补充材料定位和六道原创选练题。原网页、原题号和原关联全部保留，新增内容按高三选修编排。高三为本项目学习顺序，课标规定的是高中选修模块。

## 纸页、网页和迁移条件

| 课标 | 印刷材料 | 可从原页核验 | 迁移范围 |
| --- | --- | --- | --- |
| 选修 2.3，课标第 34–35 页 | 徐叶锋《App Inventor 安卓手机应用开发简易入门》第一章 1.3.4，[原页 8 / PDF 8](https://www.tup.tsinghua.edu.cn/upload/books/yz/067049-01.pdf#page=8) | 图 1-3-4 和 1-3-5 分列无线、模拟器及 USB 测试。正文提出验证应用能否实现设计意图。 | 从指定初态重放、取消换图后比较存储和预览、另测真机暗光表现均为原创任务。[Mobile CSP 1.4.2 源稿](https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L92-L106)另有启动后看界面、听声音和点击检查的例子。 |
| 选修 2.6，课标第 35 页 | Lyra Logan 教材配套《Learn to Program with App Inventor · “On Your Own” Solutions》第 5 章练习 1，[原页 9 / PDF 10](https://www.programwithappinventor.org/_files/ugd/9823ab_6bf1078848c54ccfb9b8903d3c2ed144.pdf#page=10) | 地点选择器以 SelectionIndex 取独立地址表的同一位置，图和文字均可核验。 | 按设备编号匹配是本组迁移。两表同步删改和写回 TinyDB 的直接出处在 [Mobile CSP 3.9.2](https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/_sources/Unit3-Creating-Graphics-Images/Map-Tour-With-TinyDB.rst#L124-L129)。第 9 页仅支持双表索引。 |
| 选修 2.7，课标第 35 页 | 同册第 8 章练习 1–2，[原页 17 / PDF 18](https://www.programwithappinventor.org/_files/ugd/9823ab_6bf1078848c54ccfb9b8903d3c2ed144.pdf#page=18) | 练习 1 通过选择序号取色。练习 2 在按键事件发起 GetText，在 AfterGettingText 事件取 result。 | [Mobile CSP 7.6.2](https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/_sources/Unit7-Using-Analyzing-Data/Clicker-App-with-CloudDB-optional.rst#L93-L145)交代异步数据库和按标签处理变化。服务器传送、画笔编号、请求序号和最新一轮显示规则由本题给出。印刷页没有承诺语音识别一定联网，亦未提供按序过滤网络回执的代码。 |

## 教材对象及证据边界

- [清华大学出版社书目](https://www.tup.tsinghua.edu.cn/booksCenter/book_06704901.html)列明徐叶锋、创客教育丛书、ISBN 9787302493112、2018 年 7 月出版。简介明确本书针对中小学生的教学设计需要，官网“样章下载”指向本次引用的 PDF。第 8 页旁及的在线项目保存与应用运行中的本地存储是两件事。第六章 HappyTinyWebDB 在书目列为第 153 页，样章仅 10 页，未引用该目录推断正文。
- [MIT App Inventor 书目](https://appinventor.mit.edu/explore/books)列有本英文读本并链接[作者网站](https://www.programwithappinventor.org/)。主书 ISBN 9781593279684。配套 PDF 来自[作者的 Book Updates & Downloads](https://www.programwithappinventor.org/book-updates-and-downloads)页面中的 On Your Own 练习解答，封面注明 Ages 12+，第 9 页和第 17 页指独立练习解答册右下角的印刷页码。没有把这些页码移给英文主书、Mobile CSP 或国内选修教材。
- [上海科技教育出版社《信息技术 选修2 移动应用设计》](https://www.sste.com/books1/2388.html)书目可核郑骏主编、ISBN 978-7-5428-7141-1、2020 年 10 月出版。复核时样章试读内容为空，附件下载列表也为空。第 30 页与第 81 页是目录列出的项目起始页，不能证明项目中某项操作的原页。仓内《高中信息科技十个模块的教材来源》已复核国家平台目录 493379552，该版目录未见本册。保留此项边界，不声称获得国内同册的印刷原页。
- 课标采用[普通高中信息科技课程标准（2017 年版 2025 年修订）PDF 第 37–38 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945045625ea9/1766130774_1552_68070.pdf#page=37)。2.3 的模拟器测试句在第 35 印刷页开头，2.6 和 2.7 的本地 API 与网络收发在同一页。六道题各归对应条目。三份网页源稿按 R690 的固定修订及文件摘要复核，保留原网页小节和选练。
- [Mobile CSP 官方材料入口](https://www.mobilecsp.org/curriculum/materials)分别介绍学生交互电子书和教师电子书。此次查得的公开入口未提供这三个教学小节的印刷版 PDF，网页节号与有页脚的补充册页码分别登记。[英文教材作者简介](https://www.programwithappinventor.org/learn-more)可核对 Lyra Blizzard Logan，图书链接使用 Lyra Logan。
