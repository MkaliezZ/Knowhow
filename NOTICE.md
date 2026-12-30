# Knowhow 许可与资料来源

Knowhow 的原创 Rust 服务、界面及随程序发布的原创资源采用 AGPL-3.0-only。通过网络向用户提供修改版服务时，使用 `/source` 公布所运行版本的对应源码。[AGPL 许可全文](LICENSE)

本版原创教学内容随项目采用同一许可。资料来源中列出的许可只适用于相应的第三方材料。此前发布的版本及 R648 交接包保留各自的[原有授权说明](https://github.com/MkaliezZ/Knowhow/blob/f590b8f4fcdd70840806a9fa69f75b1e1cfbd525/NOTICE.md)。

各学科保留课程标准、教材、出版机构和页码等定位，供教师核对。第三方作品、教材、外部页面及依赖沿用各自权利与许可。依赖版本可在 `Cargo.lock` 核对，原创合成录音的脚本和制作来源见录音说明。[录音来源](content/audio/AUDIO-SOURCES.md)

## 互动教具

R848 的月相、昼长和影长计算使用 [SunCalc 1.9.0](https://github.com/mourner/suncalc/tree/v1.9.0)，作者为 Vladimir Agafonkin。项目保留其 [BSD 两条款许可和免责声明](handoff/R848/vendor/suncalc/LICENSE)，同时将全文嵌入服务端与离线包的脚本。[来源与使用范围](handoff/R848/interaction.md)

## 历史版本与使用示例

[许可变更提交](https://github.com/MkaliezZ/Knowhow/commit/4cbe9d7dbd99a4c7ff6491b271012f90f1b53b84)记录了从 MIT 到 AGPL 的变更。此前按 MIT 发布的版本保留[原许可](docs/licenses/MIT-historical.txt)。当前版本不提供 MIT 选项。

[查看分发、网络部署和教学改编示例](docs/licensing.md)。部署修改版时，将 `KNOWHOW_SOURCE_URL` 指向实际运行版本的完整对应源码。
