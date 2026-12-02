# Knowhow 后续版本的许可方案

建议新版本的原创 Rust 服务和随服务发布的原创界面采用 **AGPL-3.0-only**，原创题目、解说、课堂任务和可授权的数据库内容采用 **CC BY-SA 4.0**。这是后续版本的许可建议。当前公开的 MIT 版本依其原许可提供。[GNU AGPL 正文](https://www.gnu.org/licenses/agpl-3.0.html) · [CC BY-SA 4.0 正文](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en) · [MIT 正文](https://opensource.org/license/mit)

| 下游使用方式 | 建议许可下的效果 |
| --- | --- |
| 分发修改过的 Knowhow 服务，或分发与其构成一个受许可覆盖的程序 | AGPL 第 5–6 节要求按条款提供对应源代码。应结合代码的结合方式判定受许可覆盖的范围。 |
| 修改 Knowhow 服务并通过网络让他人使用 | AGPL 第 13 节要求给这些用户提供免费取得该修改版对应源代码的方式。 |
| 对原创题目或讲解做改编，并公开分享改编材料 | CC BY-SA 第 3 节要求保留署名并标注改动，按同一或兼容许可分享改编材料。第 4 节按适用的数据库特别权利处理全部或实质部分的复用。 |
| 独立开发的应用只调用公开 HTTP API | 该调用本身通常不足以让客户端成为衍生程序。是否复制了题库的受保护内容、形成改编或分发受许可程序，分别按实际使用方式判断。 |

学校改编并公开一组诊断题时，署名和同方式共享约束主要落在改编题。平台修改 Knowhow 运行逻辑并对外提供网络服务时，对应源代码的获取范围落在受许可覆盖的服务及相关代码。单凭调用 API 要求第三方公开整个项目，超出了上述标准开源许可可普遍覆盖的范围。[GNU 对独立与组合程序的说明](https://www.gnu.org/licenses/gpl-faq.html#MereAggregation) · [Creative Commons 对改编的说明](https://creativecommons.org/faq/#when-is-my-use-considered-an-adaptation)

正式换许可前，应按文件核对参与者权属和授权、历史 MIT 文件的署名与通知、第三方依赖及听力素材来源。具备再授权权利的原创增量可在新版本采用所选许可。已获得 MIT 授权的既有版本仍可按原许可使用。发布时应在 Cargo 元数据、根许可说明、内容目录许可声明及发布记录中明确适用范围，并在修改后的服务中给用户保留获取源码的入口。[当前公开版本的许可记录](https://github.com/MkaliezZ/Knowhow/blob/9cb433967a0d0ed7206f23bf5ce60af65faae02e/LICENSE)
