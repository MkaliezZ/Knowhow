# R715 · 一至九年级数学与英语年级适配

## 选择题包

[完整题包](Knowhow-R715-grades-1-9.zip)含 23,127 道去重诊断题和独立课堂活动，录音需联网。[教师补充包](Knowhow-R715-handoff.zip)只含本次新增的 18 张“年级与学段”表、数学建议和交接文件。已有 R714 的教师可以按相同年级和科目合并目录。只向学生发放 student 目录。

在 teacher 目录打开“年级与学段”，先按知识点找到版本、册次与教材原页，再看“同页用途”和“选练用途”。同页两题取自同一个教材定位，选练两题按知识点查课标或预备级活动。两列均可按题号回查学生题和教师解答。9,483 个知识点中，9,248 个对应同一条目，235 个要分条查阅，其中数学 68 个、英语 167 个。课标按条目给出学习目标，教学建议由项目编写。教材年级、原题和课标登记均保持原样。

## 数学

数学共 4,251 个知识点。按六三学制对照，一至二、三至四、五至六、七至九年级分别对应第一至第四学段。57 个点的登记学段与该对照不同，已逐点编写教学建议。[四年级表](../../content/textbooks/math-grade4-stage-links.md)列出 48 个点，[五、六年级表](../../content/textbooks/math-grade56-stage-links.md)分别列出 3 个和 6 个。原索引补入 7 项，并将升和毫升的题组链接改为[冀教版四上印刷第 11 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/cec9d1c2-f4d0-4f73-a971-66f03259f894.t/zh-CN/1787023625884/transcode/image/16.jpg)，可核对每次倒 100 毫升的实验。

- 42 个点供提前体验。北师大版六下第 46 页可先求 8 人各整理 15 本共多少本，再算 12 人均分每人 10 本。只观察能否解释乘积不变，函数表达式留待后学。
- 2 个点用于复习。五年级计算月平均降水量时先看记录是否覆盖全年，剪切图形时只比较消失和新增的边。
- 13 个点按五四学制衔接。[数学课标第 15 页](https://tiesto-math.com/standard-2025.pdf#page=18)说明五四学制三至五、六至七年级的目标安排。以所列册次和班级进度决定选练范围。

## 英语

英语共 5,232 个知识点。[英语课标第 13–14 页](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=16)说明预备级、一级至三级和五四学制的安排。一、二年级 82 个点以课堂观察为主。课前两题不能替代观察。

- 两组题任一组涉及级别加号的共 47 个点，按需选做。九年级“比对不同时期的英语图文材料时核对视角和日期”的同页题对照[表 19 表达性技能 +2](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=34)，选练题另查表 10 词汇知识第 2 项。
- [附录 4 第 138 页](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=141)说明语法表内加号仅要求理解，涉及 9 个点。另有 7 个点对应第 142 页限定性关系从句，以辨认 that、which、who 引导的从句和理解句意为准。词表、语音、语法和教学案例分别标记，避免从附录单独推定授课年级。

## 复核与交接

在仓库根目录用 Python 3.13 运行。验证脚本也可只传补充包，在本地核对表格与计数。

```sh
python3 handoff/R715/verify.py handoff/R715/Knowhow-R715-handoff.zip --grades handoff/R715/Knowhow-R715-grades-1-9.zip --previous handoff/R714/Knowhow-R714-grades-1-9.zip
python3 -m unittest discover -s tests -p 'test_r715*.py'
python3 tests/export_grade_practice.py grades-offline.zip --page-pairs
```

[状态与校验值](state.json)以 R714 为基准。两版均保留[六年级跨版选练](../R714/README.md)的 42 道课堂题。九科图谱、[同科与跨科索引](../R713/Knowhow-R713-grade-routes.zip)与计分题量未变。下一步仅核对[新版 PEP 六下英语 20 处](../R712/pep.md)和[数学网页拓展 1 处](../R711/ratio.md)的指定版本印刷页。只在取得对应原页后更新记录。
