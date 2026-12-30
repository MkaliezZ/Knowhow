// Original offline teaching models. All example values are synthetic.
const itPlusLabs=(()=>{
  const it=[
    ["it.limit-profile-details-to-the-sharing-purpose","按用途选择公开资料并管理在线行为"], // 0
    ["it.pause-before-sharing-a-private-detail","遇到索要个人资料时暂停并向可信成人核实"], // 1
    ["it.minimize-identifiable-device-traces","识别可能拼出个人轨迹的设备记录"], // 2
    ["it.inspect-the-shared-copy-for-unintended-personal-details","从收件人实际拿到的副本核查隐私"], // 3
    ["it.check-permission-before-collecting-and-reusing-records","按授权范围采集和再使用他人数据"], // 4
    ["it.separate-login-secrets-across-accounts","区分不同账号的口令并判断何时需要更换"], // 5
    ["it.explain-protected-transport-with-limited-trust","分清加密连接保护的环节与网页内容的可信度"], // 6
    ["it.separate-view-and-control-permissions-on-iot-devices","区分物联身份核验与查看、操作的授权范围"], // 7
    ["it.separate-detecting-a-face-from-matching-an-enrolled-identity","区分找到面部区域和匹配已登记身份"], // 8
    ["it.distinguish-face-detection-from-identity-matching","在图像处理结果中区分脸部定位与身份匹配"], // 9
    ["it.distinguish-a-device-identifier-from-a-users-record","区分设备标识和关联到个人的使用记录"], // 10
    ["it.distinguish-current-presence-from-an-identity-match","按两类结果分别判断当前在场与身份匹配"], // 11
    ["it.select-an-information-source-for-place-and-date","按发布者、日期和地点核验搜索结果"], // 12
    ["it.check-a-surprising-message-with-a-known-source","把网上看到的新消息与可信的原通知核对"], // 13
    ["it.check-a-live-caption-against-the-original-speech","用原始内容核对智能工具生成的媒体信息"], // 14
    ["it.refine-a-search-with-object-place-and-purpose","把查找目标化为能缩小范围的关键词"], // 15
    ["it.trace-and-correct-a-redistributed-update","追踪转发链并使更正回到原受众"], // 16
    ["it.check-qr-readability-and-destination","分别检查二维码能否读取、所指内容是否可信"], // 17
    ["it.trace-independent-confirmation-before-sharing-a-claim","识别多次转发是否只有同一出处"], // 18
    ["it.distinguish-a-generated-picture-from-an-observation-record","区分按描述生成的图与现场观察记录"], // 19
    ["it.distinguish-search-index-from-live-page","区分搜索索引、结果摘要与网页当前内容"], // 20
    ["it.compare-independent-views-outside-a-repeating-feed","跳出重复推荐并比较不同来源的论据"], // 21
    ["it.assemble-media-to-answer-a-specific-audience-question","按表达目的选择和编排多种媒体"], // 22
    ["it.choose-a-medium-that-preserves-the-observation","按想保留的细节选择照片、声音或录像"], // 23
    ["it.choose-sampling-to-answer-a-real-world-question","按问题选择采集位置、时段和记录方式"], // 24
    ["it.express-a-feeling-with-a-symbol-the-recipient-can-interpret","为感受选合意的图符，必要时补上文字"], // 25
    ["it.choose-devices-by-capture-and-presentation-constraints","根据采集、编辑和展示的条件选择设备"], // 26
    ["it.frame-and-focus-on-the-intended-photo-subject","按拍摄目的取景并让主体清楚"], // 27
    ["it.match-crop-rotate-or-brighten-to-a-photo-problem","根据照片的问题选择裁剪、旋转或明暗调整"], // 28
    ["it.trim-a-media-clip-between-checked-endpoints","用起止位置裁出完整的声音或视频片段"], // 29
    ["it.improve-a-recording-by-checking-the-raw-sound","用试录和回听改善原始采音"], // 30
    ["it.group-a-heading-caption-and-image-for-the-reader","让标题、配图和说明的对应关系一眼可见"], // 31
    ["it.choose-scenes-and-assets-that-support-a-video-theme","按短视频主题为每段解说选择场景和素材"], // 32
    ["it.recognize-technical-limits-on-digital-media-use","从预览样例辨认时长、内容、画质和水印的区别"], // 33
    ["it.recover-from-a-tested-independent-copy","区分同步删除与可恢复的备份"], // 34
    ["it.verify-a-copy-on-the-destination-device","复制文件后在接收设备核对可用副本"], // 35
    ["it.sort-digital-items-for-a-retrieval-purpose","按查找目的给数字资料分类"], // 36
    ["it.save-and-reopen-the-intended-digital-file","为资料取可辨的名字并从保存位置重新打开"], // 37
    ["it.test-data-portability-before-retiring-a-tool","检查资料能否自主导出并在替代工具中复原"], // 38
    ["it.organize-personal-online-resources-for-reuse","给自己的在线学习资料标用途并再次找到它"], // 39
    ["it.retrieve-a-file-by-following-two-classification-levels","按两层分类路径归放并找回本地文件"], // 40
    ["it.distinguish-a-data-file-snapshot-from-a-later-retrieval","核对离线导出和后续取数的记录范围"], // 41
    ["it.read-the-named-field-in-an-iot-data-response","按字段名称和单位提取终端所需的返回数据"], // 42
    ["it.structure-collected-observations-as-comparable-rows","用一致的字段整理可比较的原始记录"], // 43
    ["it.preserve-input-field-meaning-when-using-a-trained-model","按训练时的字段与单位提交新样例"], // 44
    ["it.identify-recorded-data-in-a-familiar-system","说清设备记录的对象、数值和含义"], // 45
    ["it.assign-separate-copy-identifiers-for-circulation","用副本标识区分同名物品的借还记录"], // 46
    ["it.join-two-record-tables-with-an-unchanging-identifier","用同一标识把不同表的记录对应起来"], // 47
    ["it.turn-text-evidence-into-labeled-relations","从原文提取对象、关系和方向并回指出处"], // 48
    ["it.translate-between-symbols-and-a-shared-codebook","用约定的数字、字母或文字表记传递状态"], // 49
    ["it.use-a-check-total-to-detect-a-transmission-error","利用校验信息发现传送中的差错"], // 50
    ["it.reverse-a-wraparound-shift-on-the-designated-symbols","按指定方向做循环移位，再逆向还原"], // 51
    ["it.encrypted-file-and-key-separation","区分文件加密与改名，并分别保管密钥"], // 52
    ["it.keep-a-shared-file-readable-only-to-its-recipients","按资料风险选择备份或加密并检查接收结果"], // 53
    ["it.trace-branch-and-loop-exit","逐次检验分支和循环的停止条件"], // 54
    ["it.flowchart-read-decision-exits","沿判断框的出口核对流程"], // 55
    ["it.trace-order-of-updates","按先后次序追踪数值更新"], // 56
    ["it.read-an-irrigation-decision-table-by-its-primary-condition","按主条件和次条件读取多层灌溉决策表"], // 57
    ["it.compare-model-and-rule-on-held-out-cases","用未参与开发的同一批样本比较规则与模型"], // 58
    ["it.test-a-trained-classifier-on-unseen-and-out-of-scope-examples","用未参加训练的样例检查分类器并识别类别范围"], // 59
    ["it.recommendation-output-reflects-input-limits","结合推荐所用信息说明便利与遗漏"], // 60
    ["it.evaluate-ai-assistance-with-human-corrections","从使用前后的人工复核记录评价智能辅助的作用"], // 61
    ["it.separate-ai-data-algorithm-compute","区分训练数据、学习算法和算力造成的瓶颈"], // 62
    ["it.audit-unequal-errors-and-provide-review","从分组错例识别智能决定中的不公平并保留复核渠道"], // 63
    ["it.revise-a-digital-artifact-against-audience-tests","用使用者的反馈检验并修订数字作品"], // 64
    ["it.evaluate-an-ai-development-claim-with-testable-assumptions","用已能验证的功能和待检验条件评价智能技术的发展设想"], // 65
    ["it.keep-task-constraints-when-transferring-a-simple-model","把实际约束写进模型并检验换场景后是否仍适用"], // 66
    ["it.test-a-small-decision-tree-with-labeled-examples","用新样例沿决策树找到分类结果和误分位置"], // 67
    ["it.verify-negation-and-conditions-in-machine-translation","回查机器译文是否保留否定和条件"], // 68
    ["it.distinguish-a-visible-expression-from-a-persons-feeling","区分图像分类标签与当事人的感受"], // 69
    ["it.disclose-generated-content-and-verify-before-sharing","公开智能生成作品时区分合成与观察并留下核验记录"], // 70
    ["it.check-generated-reasoning-against-task-constraints","用原条件与可重做的步骤检验模型给出的推理"], // 71
    ["it.compare-service-simulations-under-matched-demand","用相同需求比较服务方案的模拟结果"], // 72
    ["it.locate-a-scene-announcement-error-before-or-after-speech","对照场景、描述和语音定位播报误差"], // 73
    ["it.check-which-game-positions-become-indistinguishable-after-grid-encoding","判断粗网格编码合并了哪些位置"], // 74
    ["it.resolve-hostname-before-requesting-web-content","区分域名解析与网页内容获取"], // 75
    ["it.distinguish-ip-address-purpose-and-version","辨认IP地址的寻址作用和版本"], // 76
    ["it.separate-service-port-from-host-address","借助地址和端口把消息送到对应服务"], // 77
    ["it.distinguish-local-connectivity-from-gateway-access","在校园模型图上区分局域连接与对外通路"], // 78
    ["it.separate-the-web-from-other-internet-services","区分万维网和借助互联网的其他服务"], // 79
    ["it.trace-a-web-request-to-the-named-resource","从网址辨认向哪台服务请求哪份资源"], // 80
    ["it.localize-a-web-failure-from-provided-observations","用课堂访问记录限定故障可能发生的位置"], // 81
    ["it.store-and-forward-packets-through-a-shared-link","用逐段转交解释分包如何共享链路"], // 82
    ["it.assign-protocol-tasks-to-layers","按任务区分网络协议的层次"], // 83
    ["it.choose-reliable-delivery-for-complete-data","按完整性与时效需要选择传输方式"], // 84
    ["it.trace-layer-headers-around-a-payload-in-a-paper-model","用纸面封装图解释数据与各层首部的关系"], // 85
    ["it.trace-sensor-gateway-display","沿传感、传输与显示环节解释读数来路"], // 86
    ["it.verify-prototype-message-identity-time-and-unit","用来源、时间和单位核对物联原型端到端记录"], // 87
    ["it.verify-the-time-of-an-api-reading","从请求时间和观测时间判断接口数据是否新鲜"], // 88
    ["it.aggregate-iot-readings-with-comparable-units-and-groups","按同一设备、时段和单位汇总传感读数"], // 89
    ["it.infer-a-height-from-a-fixed-range-reference","依据固定参照面把测得距离换成物体高度"], // 90
    ["it.compare-sensor-sites-before-locating-a-change","对齐测点、时刻与指标以缩小环境变化的范围"], // 91
    ["it.separate-a-local-observation-from-a-dated-forecast","区分设备的现场观测与网络预报的适用时段"], // 92
    ["it.recognize-feedback-by-remeasuring-result","用再次测得的结果辨认反馈"], // 93
    ["it.improve-control-rule-with-response-log","根据目标与观察记录改进控制规则"], // 94
    ["it.match-reading-tool-to-language-task","为识字、朗读和阅读选择有用的数字功能"], // 95
    ["it.repair-a-simple-device-conversation","看设备的回应，再补清指令"], // 96
    ["it.explore-one-feature-and-report-what-changed","带着自己的小问题试一个数字功能"], // 97
    ["it.find-a-learning-item-by-device-platform-and-resource","分清手里的设备、打开的平台和要找的学习材料"], // 98
    ["it.distinguish-a-device-part-from-a-program-in-use","分清设备部件与运行中的程序"], // 99
    ["it.select-an-input-mode-that-fits-the-interaction","按现场条件选择触屏、手写、扫描或语音输入"], // 100
    ["it.distinguish-speech-recognition-from-synthesis","用输入输出方向区分语音识别和语音合成"], // 101
    ["it.review-own-digital-message-before-sharing","回看自己的数字作品并核对收件对象"], // 102
    ["it.respond-to-a-classmate-with-a-specific-kind-comment","用作品中的具体细节作友善回应"], // 103
    ["it.take-turns-and-respect-others-in-digital-conversation","把轮流发言与尊重同伴带到在线交流中"], // 104
    ["it.coordinate-asynchronous-study-with-a-shared-note","让不同时间上线的伙伴接得上同一学习任务"], // 105
    ["it.share-a-learning-resource-with-access-and-purpose","分享学习资源时说明用途并检查伙伴能否打开"], // 106
    ["it.assign-and-verify-deliverables-in-a-shared-project","用在线分工记录合并成果并检查遗漏"], // 107
    ["it.reconcile-concurrent-edits-in-a-shared-document","从共用底稿识别并解决协同修订冲突"], // 108
    ["it.weigh-an-account-record-when-trusting-a-commitment","据可核对的账号履约记录判断一项约定"], // 109
    ["it.respond-to-a-harmful-post-without-amplifying-it","识别伤害性的转发并有依据地回应分歧"], // 110
    ["it.distinguish-product-feedback-from-teamwork-feedback","按作品效果和合作过程分别收集评价"], // 111
    ["it.set-up-a-comfortable-clear-viewing-position","调整坐姿、屏幕位置和清晰度"], // 112
    ["it.plan-screen-time-with-a-real-stopping-point","按任务安排用屏时间并在约定处停下"], // 113
    ["it.adapt-device-sound-and-use-to-the-shared-space","按公共场所的人和规则调整设备使用方式"], // 114
    ["it.use-a-device-activity-log-to-adjust-a-study-plan","用设备使用记录调整学习与休息安排"], // 115
    ["it.compare-how-a-learning-task-works-online-and-in-person","依学习任务比较线上与当面学习的条件"], // 116
    ["it.evaluate-a-study-method-with-a-transfer-check","用独立完成学习任务的结果检验数字学习方法"], // 117
    ["it.credit-the-maker-within-the-agreed-sharing-scope","转用他人数字作品时标注来源并遵守约定"], // 118
    ["it.select-an-online-collection-by-format-and-use-rights","按素材形式和使用说明选择线上资源平台"], // 119
    ["it.match-media-clues-and-review-rights","区分相似素材提示与权利核实"], // 120
    ["it.curate-searchable-reusable-resources","筛选检索结果并留下可复用的资源记录"], // 121
    ["it.assemble-a-traceable-evidence-set-for-a-group-inquiry","把小组探究资料加工成可回查的证据集"], // 122
    ["it.trace-an-online-service-from-request-to-result","指出在线服务改变了办理事情的哪一步"], // 123
    ["it.shared-state-online-service","从共享状态解释联网服务的变化"], // 124
    ["it.distinguish-cloud-computation-from-file-storage","沿任务记录区分远端存储、远端计算和本地处理"], // 125
    ["it.distinguish-integrated-services-from-media-and-interface-changes","从任务记录分清应用功能整合、内容形式与交互变化"], // 126
    ["it.match-a-mobile-service-to-a-changed-communication-condition","从移动连接条件的变化解释应用能提供的服务"], // 127
    ["it.order-subtasks-by-what-each-step-needs","用箭头或文字表示小任务之间的先决条件"], // 128
    ["it.algorithm-make-each-step-executable","把操作写到别人能照着执行"], // 129
    ["it.show-task-steps-with-picture-cards","把小任务的主要步骤排成图符卡"], // 130
    ["it.trace-how-a-module-changes-a-whole-system-function","根据部件和连接的变化解释整体功能"], // 131
    ["it.distinguish-an-account-identifier-from-a-display-name","区分可重复昵称与用于归属记录的账号标识"], // 132
    ["it.distinguish-independent-login-factors","分辨独立身份验证因素并选择合适的恢复途径"], // 133
    ["it.maintain-account-registration-and-recovery","注册或更新教学账号时核对身份归属与恢复途径"], // 134
    ["it.recognize-when-an-online-step-would-authorize-a-payment","分清查看页面与确认支付并核对实际授权"], // 135
    ["it.explain-when-a-digital-persona-needs-an-identity-check","区分网络形象与可核验的身份归属"], // 136
    ["it.select-an-information-protection-rule-for-shared-equipment","从共用设备规范中辨认信息保护措施"], // 137
    ["it.recognize-maintenance-control-in-an-online-service","从维护情境解释自主可控技术的作用"], // 138
    ["it.check-local-maintenance-and-recovery-options","用维护与恢复能力判断系统是否可控"], // 139
    ["it.validate-interoperable-iot-replacement","用接口和数据对照验证物联关键模块能否替换"], // 140
    ["it.trace-dependencies-in-a-smart-service","在智慧服务依赖图中判断关键环节与人工接管条件"], // 141
    ["it.explain-how-an-original-method-supports-long-term-development","用可检验的新方法说明原始创新的长期价值"], // 142
    ["it.distinguish-provider-remediation-from-user-prevention","辨认平台面对错误传播和数据失误的处置责任"], // 143
    ["it.trace-the-handoff-from-research-to-service-trial","对照研究、试制和现场试用的交接证据"], // 144
    ["it.distinguish-automating-a-task-from-replacing-a-role","从工作环节判断自动化改变了哪些职责"], // 145
    ["it.classify-an-iot-incident-from-documented-effects","根据已记录的影响区分服务中断与信息披露"], // 146
    ["it.assess-maintenance-dependencies-and-permission-to-replace-a-module","根据接口资料和许可评估模块能否持续维护"], // 147
    ["it.choose-a-chart-and-cite-the-underlying-values","让统计图和引用的数字共同支持观点"], // 148
    ["it.read-a-word-cloud-against-token-counts","依据分词和词频解释词云中的字号"], // 149
    ["it.check-a-prediction-against-later-observations","对照后续记录检验并修订预测"], // 150
    ["it.explain-what-many-examples-add-to-a-prediction","判断一批历史记录能给预测提供什么依据"], // 151
    ["it.design-algorithm-and-verify-by-running","先定预期输出再运行程序验算"], // 152
    ["it.split-control-system-at-function-interfaces","按功能分模块并约定传递的信号"], // 153
    ["it.locate-the-decision-in-manual-or-automatic-control","从谁作出每次动作决定区分人工与自动控制"], // 154
    ["it.select-a-sensing-channel-for-a-classification-task","为要辨认的特征选择能记录它的感知渠道"], // 155
    ["it.distinguish-a-measured-quantity-from-the-sensor-output","从传感器结构图区分被测量与输出信号"], // 156
    ["it.respond-to-missing-input-with-safe-control","为控制系统的异常读数选择保护动作"], // 157
    ["it.publish-page-with-portable-assets","发布网页时核对正文、图像资源与访问权限"], // 158
    ["it.use-html-elements-to-express-page-structure","按标题、段落、列表的作用选择网页结构标签"], // 159
    ["it.apply-a-css-rule-only-to-the-intended-elements","用样式选择范围检查网页改动"], // 160
    ["it.resolve-relative-page-links-after-moving-a-site","按页面所在目录复核站内相对链接"], // 161
    ["it.follow-a-site-link-to-the-intended-exhibition-page","沿网站栏目打开指定的内容页"], // 162
    ["it.plan-a-site-from-theme-sources-and-navigation","根据网站主题、素材和导航组织子页"], // 163
    ["it.use-markdown-to-preserve-heading-levels-in-preview","用 Markdown 标题层级保留协作文档的结构"], // 164
    ["it.connected-object-versus-online-document","从物理状态是否入网区分物联与普通发布"], // 165
    ["it.trace-cloud-decision-and-actuator-verification","在物联日志中核实决策、执行与回传结果"], // 166
    ["it.choose-an-iot-link-for-distance-and-data-needs","依据覆盖距离、供电和数据量选择物联传输方式"], // 167
    ["it.trace-a-passive-rfid-tag-reading","沿读写器与无源标签解释一次识读"], // 168
    ["it.distinguish-a-local-bluetooth-link-from-an-internet-uplink","区分蓝牙本地连接与通往远端平台的上行链路"], // 169
    ["it.route-mqtt-messages-by-subscribed-topic","依据已订阅的主题判断物联消息发给谁"], // 170
    ["it.distinguish-local-feedback-from-a-remote-notification","对照事件记录区分本地提示与远端通知"], // 171
    ["it.separate-a-monitoring-alert-from-a-confirmed-response","用事件编号区分监测提醒、接收和人员确认"], // 172
    ["it.tell-search-rules-and-learning-apart","根据决策怎样产生辨别搜索、推理和学习预测"], // 173
    ["it.interpret-the-limits-of-a-blind-dialogue-test","解释匿名对话测试究竟测到了什么"], // 174
    ["it.identify-symbolic-connectionist-and-interaction-based-ai","从推理、网络学习和环境反馈辨别智能方法"], // 175
    ["it.relate-ai-milestones-to-the-tasks-they-enabled","把人工智能发展的技术进展放回相应任务"], // 176
    ["it.distinguish-generating-a-new-example-from-retrieving-a-stored-one","从输出来源区分生成新样例与检索已有作品"], // 177
    ["it.match-multimodal-input-evidence-and-output-to-a-task","按任务核对多模态输入及输出所需的证据"], // 178
    ["it.refine-a-generation-request-and-check-the-result","按用途修改生成要求并逐项检验输出"], // 179
    ["it.evaluate-style-transfer-with-content-and-style-references","将风格迁移结果分别与内容图和风格图对照"], // 180
    ["it.distinguish-adversarial-image-training-from-diffusion-generation","从训练反馈和逐步去噪区分两种图像生成方法"], // 181
    ["it.use-aligned-text-and-image-representations","依据图文语义对齐比较描述与图像的匹配"], // 182
    ["it.match-a-sound-generation-method-to-its-source","依据生成材料区分波形合成、录音拼接与模型生成"], // 183
    ["it.test-temporal-continuity-in-generated-video","跨相邻画面核查生成视频的物体与运动连续性"], // 184
    ["it.distinguish-prompted-denoising-from-restoring-a-unique-original","用逐步去噪记录判断能否找回唯一原图"], // 185
    ["it.test-a-ranked-result-against-weighted-criteria","按链接投票规则算一轮权重并解释排名的限度"], // 186
    ["it.explain-network-interchange-and-alternative-paths","从互通规则和备用路径解释网络创新"], // 187
    ["it.choose-next-hop-with-a-destination-table","在模型转发表中按目的地选择下一站"], // 188
    ["it.distinguish-features-from-verified-training-labels","区分样例的输入特征与经过核实的类别标签"], // 189
    ["it.compare-candidate-tree-splits-on-labeled-training-cases","根据带标签样例比较候选决策树分支"], // 190
    ["it.interpret-unlabeled-clusters-through-features-and-group-count","按所选特征和组数解释无标签聚类"], // 191
    ["it.distinguish-known-targets-from-unlabeled-learning-signals","看训练记录中有没有已知的目标输出"], // 192
    ["it.distinguish-token-identifiers-from-contextual-meaning","分清词元编号与随语境变化的语义表示"], // 193
    ["it.build-a-token-vocabulary-by-merging-frequent-neighbors","按相邻词元的实际频数迭代构建词表"], // 194
    ["it.score-complete-tokenizations-of-the-same-text","按词表和整句得分比较合法分词方案"], // 195
    ["it.relate-pixel-inputs-and-class-scores-in-a-digit-network","按图像表示和类别表解释数字识别网络的输入输出"], // 196
    ["it.trace-learned-representations-from-local-cues-to-patterns","追踪多层模型怎样把局部线索组合成较抽象的特征"], // 197
    ["it.infer-only-licensed-relations-in-a-knowledge-graph","依实体、关系方向和给定规则核验图谱推理"], // 198
    ["it.reconstruct-a-game-position-from-an-ordered-move-log","用轮次和格号还原棋局并检查下一步是否合法"], // 199
    ["it.credit-a-played-action-in-its-recorded-state","按当前局面调整实际走过的选择分值"], // 200
    ["it.balance-exploration-and-use-of-a-learned-game-policy","区分训练时尝试新动作与调用已有策略"], // 201
    ["it.test-a-game-reward-rule-against-the-intended-goal","累计模拟回报并检查奖惩是否鼓励预期行为"], // 202
  ];
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,chip,tree,person}=projectLabKit('it-plus');
  const navy='#193d60',night='#102e49',ice='#e9f3fb',slate='#55738d',grid='#bfd6e4',green='#196356',purple='#6451a3',lilac='#e6e1fc',
    warm='#ffe5c1',red='#a74027',peach='#fcd3c5',charcoal='#273d50',skyline='#559dc8',cyan='#a7e5e7';
  const words=(x,y,t,w=330,c=ink,s=15)=>txt(x,y,t,c,Math.min(s,w/String(t).length));
  const tag=(x,y,t,w=100,bg=paper,c=ink,s=15)=>rect(x-w/2,y-14,w,28,bg,6)+words(x,y+5,t,w-9,c,s);
  const arrow=(x,y,u,v,c=navy,w=2,d='')=>line(x,y,u,v,c,w,d)+place(u,v,path('M0 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const track=(i,n,max,x=28,w=304,y=177)=>line(x,y,x+w,y,grid,5)+line(x,y,x+w*n/max,y,jade,5)+grip(x+w*n/max,y,i,w/max);
  const board=(c=ice)=>rect(0,0,360,200,c,0);
  const frame=(x,y,w,h,bg=paper,s=grid)=>rect(x+1,y+2,w,h,'#143a5a13',9)+rect(x,y,w,h,bg,9,s,1);
  const strip=(labels,k,i=0,y=176)=>repeat(labels.length,j=>{const w=346/labels.length;return tap(i,j,tag(7+(j+.5)*w,y,labels[j],w-5,k===j?navy:paper,k===j?paper:ink))});
  const panel=(x,y,w,h,title)=>frame(x,y,w,h)+rect(x,y,w,29,navy,7)+rect(x,y+17,w,12,navy,0)+words(x+w/2,y+20,title,w-10,paper);
  const status=(s,b,y=177)=>tag(180,y,s,326,b?mint:warm,b?green:red,14);
  const split=(a,b)=>board()+panel(6,7,171,144,a)+panel(183,7,171,144,b);
  const icon=(name,x,y,s=1,c=teal)=>place(x,y,({
    page:rect(-18,-25,36,50,paper,4,c,2)+repeat(4,i=>line(-10,-13+8*i,i%2?3:10,-13+8*i,c,2)),
    phone:rect(-15,-24,30,48,night,5)+rect(-12,-19,24,34,c,2)+dot(0,19,2,paper),
    pc:rect(-31,-21,62,39,navy)+rect(-27,-17,54,31,c,2)+path('M-8 17V22H-18V26H18V22H8V17Z',navy),
    sensor:rect(-21,-21,42,42,navy)+dot(0,0,15,c)+dot(0,0,6,paper)+repeat(3,i=>line(-10+10*i,21,-10+10*i,27,slate,3)),
    service:repeat(3,i=>rect(-24,-24+i*17,48,15,navy,2)+dot(-16,-17+i*17,3,c)+line(-7,-17+i*17,15,-17+i*17,grid,2)),
    file:path('M-26 -17H-5L3 -10H26V20H-26Z',gold,ochre)+rect(-22,-8,44,25,ivory,1)+path('M-26 -4H28L23 20H-27Z',c),
    bulb:dot(0,-7,19,c,navy,2)+rect(-9,9,18,13,navy,2)+line(-7,15,7,15,paper,1),
    person:person(0,22,c,1),
    lock:path('M-12 0V-13Q0 -34 12 -13V0','none',navy,5)+rect(-21,-4,42,28,c,6,navy,2)+dot(0,8,4,navy)+line(0,9,0,15,navy,3),
    box:rect(-20,-19,40,38,c,2,navy,2)+rect(-5,-19,10,16,ivory,1)+rect(-16,8,18,7,paper,1),
    lens:line(6,8,22,24,navy,8)+dot(-5,-5,17,sky,navy,4)+dot(-9,-10,5,paper),
    flag:path('M-13 24V-23H23L14 -10L23 1H-13',c,navy,2),
    cloud:dot(-17,2,14,c)+dot(0,-8,18,c)+dot(19,3,13,c)+rect(-17,2,36,14,c,0),
    scene:rect(-26,-19,52,38,sky,2,navy)+dot(13,-9,6,gold)+path('M-25 16L-6 -8L7 9L15 0L25 16Z',c)
  })[name],s);
  const mark=(x,y,ok)=>dot(x,y,10,ok?jade:red)+place(x,y,path(ok?'M-5 0L-1 4L6 -4':'M-4 -4L4 4M4 -4L-4 4','none',paper,2.5));
  const tile=(x,y,name,t,w=98,bg=paper,c=teal)=>rect(x-w/2,y-35,w,83,bg,8,grid)+icon(name,x,y-5,.76,c)+words(x,y+37,t,w-6,navy,14);
  const fmt=n=>Number(n.toFixed(2));
  function register(rows,schemas){
    for(const [i,kind,...args] of rows){
      const [id,title]=it[i],limit=args.pop();
      if(labs[id])throw Error('duplicate it model '+id);
      const [prompt,controls,draw,check='检验判断依据']=schemas[kind](...args);
      lab(id,title,'it-lab-'+i+'-'+kind,prompt,controls,check,(state,show)=>{
        const [art,story,answer='']=draw(state,show);
        return [art,story,answer+limit];
      });
    }
  }
  // Scope, consent and access are separate decisions. The labels below
  // describe fictitious classroom cards only. Nothing is collected or sent.
  const scope=[
    [0,'copy','读书推荐','书名','阅读心得','联系方式标记','面向读者只保留与荐书有关的内容。扩大分享范围前重新检查。'],
    [1,'copy','贴纸赠送','活动名','领取说明','地址请求','遇到索要住址等私人信息的弹窗先暂停，请可信成人通过已知渠道核实。'],
    [2,'copy','活动看板','时段','人数合计','逐人轨迹','即使没有姓名，持续出现的同一设备标识与地点时间也可能拼出轨迹。'],
    [3,'copy','小组简报','组别','人数合计','隐藏明细页','只隐藏工作表仍可能保留内容。制作只含必要项目的新副本，再实际打开核对。'],
    [4,'scope','社团报名','仅报名管理','校外展览','取得报名同意不代表可以再次用于展览。先核对新用途和范围。'],
    [5,'permission','两个模拟账号','不同口令','同一口令','日常使用','一处有泄露风险','两个账号应使用不同口令。若共用的口令出现泄露风险，应及时分别更换并核查账号。'],
    [6,'limits','网页阅读','连接已验证','内容已核实','传输连接','内容依据','经过验证的加密连接主要保护传送过程，不能把它当作网页观点真实的证据。'],
    [7,'scope','模拟设备','查看读数','操作开关','身份核对与授权范围是两次判断。只读角色不应发出操作。'],
    [8,'match','卡通头像框',0,'定位框只表示检测到了脸部区域。即便模型达到示例阈值，也只得到候选匹配，不能代替授权。'],
    [9,'match','图像处理表',1,'没有对照记录时无法确定匹配结果。找到区域与命中已登记角色应分栏报告。'],
    [10,'copy','单车看板','站点','可用车数','关联借用记录','车号指向设备。与借用者、时间、地点等关联后，记录的含义和适宜范围都会变化。'],
    [11,'limits','模拟签到','在场确认','角色匹配','当前在场','身份比对','确认在场不自动说明是谁，匹配登记记录也不能单独证明此刻在场。'],
    [52,'limits','文件交接','文件已改名','保护已启用','名称变化','访问保护','改名不改变文件的保护状态。按授权使用已有保护功能，必要的密钥与文件分别妥善保管。'],
    [53,'limits','资料留存','有独立备份','限制访问','可恢复性','访问范围','独立备份用于恢复，访问保护用于限定谁能读取。交接时还要核对指定收件人的实际结果。'],
    [102,'scope','作品交流','小组预览','公开展览','发送前先看最终作品和接收名单。发现不符先停止，改好副本再复核。'],
    [118,'scope','插图授权','课堂展示','公开发布','署名和授权范围要一起确认。课堂展示允许的材料未必适用于公开发布。'],
    [120,'limits','相似提示','有相似提示','有许可记录','相似线索','用途授权','相似度提示不能直接决定权属。追溯原出处与使用说明，仍不清楚的先不发布。'],
    [132,'owners','投稿者','小星','作品','相同昵称下仍可有不同账号。记录归属要看平台的唯一账号标识。'],
    [133,'limits','验证方式','已核知识因素','已核持有因素','本人知道','本人持有','账号名称主要用于标识。两种独立因素来自不同类别，设备停用时走平台正式恢复途径。'],
    [134,'limits','账号变更','负责人已确认','新渠道已验证','账号归属','恢复途径','先核对负责人和变更许可，再确认新渠道确实可用。课堂中不收集任何真实账号。'],
    [135,'scope','模拟书店','查看资料','确认支付','浏览页面不等于同意支付。核对对象、项目和实际授权，遇到意外请求先暂停。'],
    [136,'owners','社团成员','同一头像','徽章','昵称头像可以相同。核对作品归属需查授权范围内的登记标识，不能凭形象判断身份。'],
    [137,'limits','共享设备','设备已归位','账号已退出','设备整理','会话结束','物品归位不表示登录状态结束。退出账号，按共用设备规定检查临时副本。'],
    [146,'limits','运行记录','服务中断','越权可见','可用性影响','披露记录','暂停更新不能证明出现信息披露。是否有越权可见记录需要另核。'],
    [46,'owners','图书副本','同一书名','借还','同名书要靠每册的独立副本号追踪借还。书名相同不能合并成一条记录。'],
    [47,'owners','设备表','同名设备','读数','两个表需要用一致、能唯一对应的标识连接，不能依赖记录的行序或相同名称。']
  ];
  register(scope,{
    copy:(title,a,b,extra)=>['只演示字段名称，不显示个人资料。比较屏幕预览和接收副本，检查不需要的项目是否真正移走。',[C('处理',['保持原样','暂时隐藏','另制精简版']),C('检查',['屏幕预览','接收副本'])],([k,n])=>{
      const gone=k===2||k===1&&!n;
      return [split(title,n?'收到的副本':'当前预览')+repeat(2,j=>repeat(3,i=>{
        const y=59+i*34,hide=j&&i===2&&gone;
        return tag(91+177*j,y,hide?'本栏不可见':[a,b,extra][i],145,hide?ice:i===2?peach:mint,hide?slate:i===2?red:green);
      }))+status(k===2?'新副本只含必要项目':k===1?'仅隐藏 · 原副本仍有该项':'需核对额外项目',k===2),
        (n?'收到的副本':'眼前的预览')+(gone?'看不到「'+extra+'」。':'仍包含「'+extra+'」。')+(k===1?'当前只切换了显示状态。':'')];
    }],
    scope:(name,a,b)=>['纸面权限模型，不执行任何操作。改变已有许可与当前请求，查看是否在许可范围内。',[C('已确认',['仅'+a,'两项均有','尚未确认']),C('请求',[a,b],1)],([k,n])=>{
      const ok=k===1||k===0&&!n;
      return [board()+tag(180,24,name,215,navy,paper)+repeat(2,i=>tap(1,i,tile(93+174*i,84,i?'lock':'page',i?b:a,145,i===n?lilac:paper)+mark(143+174*i,63,k===1||k===0&&!i)))+
        status(ok?'模拟条件相符':'先暂停 · 核查范围',ok),
        '当前请求「'+(n?b:a)+'」，'+(k===2?'许可还未确认。':ok?'本例的许可包含此项。':'超出已经确认的范围。')];
    }],
    permission:(title,a,b,c,d)=>['不输入任何口令。改变两个账号的设置关系，比较风险涉及的范围。',[C('设置',[a,b]),C('记录',[c,d])],([k,n])=>{
      return [board()+tag(180,23,title,210,navy,paper)+line(87,78,273,78,k?red:grid,k?4:1,'6 4')+repeat(2,i=>tile(87+186*i,84,'lock',i?'平台乙':'平台甲',132,n&&(!i||k)?peach:paper,i&&!k?lilac:gold))+
        status(n?k?'两处都需要检查':'先检查平台甲':'当前没有风险报告',!n||!k),
        (k?'两处设置相同。':'两处分别设置。')+(n?'平台甲出现风险提示，需经正式渠道处理。':'日常记录未报告异常。')];
    }],
    limits:(title,a,b,x,y)=>['点选两份模拟记录，分别切换“有记录”和“未提供”。缺少记录时保留待查状态。',[C(x,['未提供',a],1),C(y,['未提供',b])],([i,j])=>{
      const states=[i,j],names=[x,y];
      return [board()+tag(180,24,title,234,navy,paper)+repeat(2,k=>tap(k,1-states[k],tile(92+176*k,85,states[k]?'page':'lens',names[k],151,states[k]?mint:paper)+tag(92+176*k,166,states[k]?[a,b][k]:'仍待查证',152,states[k]?mint:warm))),
        names[0]+(i?'有对应记录。':'尚待核对。')+names[1]+(j?'也有对应记录。':'还缺少记录。')];
    }],
    owners:(a,b,c)=>['两条登记显示相同名称。调整第二张表的顺序与匹配规则，检查归属会不会随行序改变。',[C('根据',['所在行','唯一编号']),C('第二表',['原顺序','倒序'],1)],([k,n])=>{
      return [board()+tag(80,23,a,129,navy,paper)+tag(280,23,c+'表',129,navy,paper)+repeat(2,i=>{
        const y=72+56*i,z=72+56*(i^n);
        return tag(78,y,b+' · '+(i?'B':'A'),144)+tag(282,y,((i^n)?'B':'A')+' · '+((i^n)?'乙':'甲'),133)+arrow(151,y,213,k?z:y,i?purple:jade,2);
      })+status(k?'按编号对应':n?'同号未对应':'本次碰巧同序',k||!n),
        '左表 A 连到了右表 '+(n&&!k?'B':'A')+'。'+(k?'换行后仍按编号匹配。':'若改变排序，连线可能会对应到另一条。')];
    }],
    match:(title,q)=>['仅用虚构图标和给定记录，不读取图像。切换定位和登记状态，再比较给定分值与课堂门槛。',[C('记录',['仅定位','有登记','未定位'],q),R('示例分值',60,95,75,'分',5)],([k,n])=>{
      return [split(title,'示例判断')+dot(91,87,33,gold)+dot(79,81,4,ink)+dot(103,81,4,ink)+path('M78 98Q91 110 104 98','none',ink,3)+
        (k<2?rect(49,45,84,84,'none',2,jade,2):'')+tag(269,69,k===1?'给定门槛 80':'无可用对照',144,lilac)+tag(269,112,k!==1?'不报告匹配':n>=80?'候选匹配':'低于门槛',139,k===1&&n>=80?mint:warm)+track(1,n-60,35),
        '演示分值 '+n+'。'+(k===2?'未报告定位结果。':k===0?'只有定位，没有登记对照。':n>=80?'分数达到示例门槛。':'分数没有达到示例门槛。')];
    }]
  });

  // Evidence boards operate on two pieces of information that are easily
  // conflated. The second control changes the actual simulated record.
  const sources=[
    [12,'notice','体育馆','本周开放','上月开放','需要核对场馆、发布时间和适用日期。相同场馆的旧公告不能直接回答本周安排。'],
    [13,'notice','图书馆','东馆闭馆','西馆闭馆','先回到图书馆的原始通知，对准具体场馆和使用日期，再决定是否转发。'],
    [14,'notice','自动字幕','蜜蜂采蜜','蜜峰采蜜','图像只能提示可能的错误。应回看相应时间的原始讲解，校对字幕再采用。'],
    [20,'notice','网页摘要','周二开放','周一开放','索引和摘要对应先前采集的版本，应打开当前页面并查看更新说明。'],
    [68,'notice','翻译回查','未预约不入场','未预约可入场','保留条件与否定词。语句流畅也可能改变意思，需逐项对照。'],
    [73,'notice','展品播报','两只蓝鸟','一只蓝鸟','先核对场景与文字描述，再核对实际播报。若描述已错，应从上游修正。'],
    [15,'search','红桥公园','开放时间','周末','组合对象、目的和时间可排除同名内容。结果过少时撤去不必要条件。'],
    [121,'search','本地植物','花期','今年','筛选后还要保留页面标题、出处和查阅日期，便于下次重新打开。'],
    [16,'relay','活动改期','更正记录','取消转发','找到原来看到消息的群体，逐处补发更正和原始依据，再核实是否覆盖后续转发。'],
    [143,'relay','名单撤回','纠错通知','撤下页面','平台还应检查错误推送的范围、停止继续传播并跟踪受影响的环节。'],
    [17,'two','模拟二维码','读取内容','目标核实','图形可读','来源可信','可读取不代表内容可信。改变遮挡大小再试读，不要对未知目标执行操作。'],
    [18,'origins','闭馆消息','同一截图','场馆原通知','转发数量不同于独立来源数量。检查是否都追溯到同一份原材料。'],
    [21,'origins','校园绿地','相同采访','独立调查','主动寻找不同立场之外，还要检查调查方法和证据是否真正独立。'],
    [19,'proof','运动会图像','按描述合成','有时间的实拍','生成图可以说明创作意图。研究现场发生了什么，要找能追溯到现场的观测。'],
    [70,'proof','简报配图','合成插画','核实过的记录','公开合成作品应说明生成方式和核验情况，不能用虚构细节替代观察。'],
    [69,'proof','表情标签','软件给的词','本人表达','图像模型输出的是模拟标签，并不直接代表当事人内心感受。'],
    [109,'proof','履约记录','账号简介','按时提交记录','与本次约定有关的可核实行为比简介更有参考价值。以往表现也不保证这次结果。'],
    [111,'two','小组评价','读者找对地点','成员分工表','作品效果','合作过程','试读结果回答图画是否有效，分工记录说明合作过程。投票不能代替两类证据。'],
    [117,'two','学习效果','无提示完成','起点水平可比','独立完成','可比基础','比较学习方法先确认起点和任务一致，再看独立完成情况，不能只看使用时长。'],
    [119,'two','插图选择','形式满足任务','允许目标用途','内容合适','适用范围','展示范围发生变化时应重新核对授权条件，保留原始来源记录。'],
    [122,'two','测温照片','可回到原图','有测点与日期','来源索引','观察条件','整理原始照片、编号和观察条件，结论须能回到原始证据。'],
    [142,'two','新方法试验','方法有新意','重复试用记录','方法创新','可重做验证','研究原始方法与重复验证有助于判断长期价值。不能只凭一次演示下结论。'],
    [144,'two','阅览室试点','试制验证','现场试用','研究试制','实际应用','研究记录、样机试制和现场使用各有责任和证据，应留下交接条件。'],
    [145,'two','校刊断句','自动初稿','编辑已复核','辅助处理','人工审定','自动生成初稿改变了工作分工，最终核实与责任仍需明确。'],
    [65,'two','智能新设想','样机已演示','新环境已测','现有功能','推广条件','把已经验证的能力和下一步设想分开，说明在什么条件下可以检验。'],
    [64,'two','读者试用','首次问题记录','同任务再测','反馈来源','复测依据','根据读者遇到的具体问题改一处，回到同一任务复查，不能只以作者感觉判断。'],
    [106,'two','学习资源','用途已说明','同伴能打开','阅读任务','访问测试','让同伴从自己的入口测试打开，检查拿到的资源是不是指定内容。'],
    [158,'two','展览网页','图片已发布','访客可读取','资源上传','访问权限','编辑者本机能看见还不够，要核查图片是否随页面发布及目标访客是否获准访问。'],
    [38,'two','图书目录','文件能导出','替代工具复原','独立导出','可恢复性','把导出结果用替代工具实际重开，对照字段、记录数量和联系是否保留。'],
    [139,'two','模型农场','离线可运行','已演练恢复','继续工作','维护恢复','能短时离线运行与能自行维护恢复不是同一件事，后者需要材料、人员和演练。'],
    [147,'two','模块替换','接口资料完整','获准持续维护','技术条件','维护许可','试用一天能显示数值仍不够。长期维护还要有可用接口资料和相应许可。'],
    [138,'two','阅读工具','关键功能保留','维护可接续','持续服务','维护能力','判断可控程度需核对关键依赖和替代能力，而不只看工具外观。']
  ];
  register(sources,{
    two:(title,a,b,x,y)=>['在下方切换已核对的材料。两项有各自的证据，未提供表示还有待核查。',
      [C(x,['待查','有记录'],1),C(y,['待查','有记录'])],([i,j])=>{
        const names=[x,y],evidence=[a,b],flags=[i,j];
        return [board()+tag(180,22,title,227,navy,paper)+repeat(2,k=>tap(k,1-flags[k],
          frame(9+174*k,48,167,101,flags[k]?mint:paper)+icon(flags[k]?'page':'lens',92+174*k,76,.67)+
          words(92+174*k,111,names[k],152,navy)+words(92+174*k,134,flags[k]?evidence[k]:'尚无材料',152,flags[k]?green:red,13)))+
          status('已核对 '+(i+j)+' 项 · 待核 '+(2-i-j)+' 项',i&&j),
          names[0]+(i?'已有记录。':'仍待查。')+names[1]+(j?'已有记录。':'仍待查。')];
      }],
    notice:(title,primary,copy)=>['选择模拟转述稿，再打开原始记录逐项核对。改变一处后重新比较。',[C('转述',['草稿甲','修订乙']),C('依据',['只看转述','核对原始记录'])],([k,n])=>{
      return [split(title+' · 转述','原始材料')+icon('page',92,71,.85)+icon(n?'page':'lens',268,71,.85)+
        tag(91,120,k?primary:copy,154,mint)+tag(268,120,n?primary:'未展开',154,n?lilac:warm)+
        status(!n?'还不能核对':k?'两处文字相符':'出现一处差异',k&&n),
        '转述写「'+(k?primary:copy)+'」。'+(n?'原始记录为「'+primary+'」。':'尚未查看原始记录。')];
    }],
    search:(topic,purpose,time)=>['在四张模拟索引卡中逐项增减条件。卡片色块显示匹配情况，命中条数不代表可靠程度。',[C('条件',[topic,topic+'＋'+purpose,'再加'+time]),C('对象',['保留对象','去掉对象'])],([n,k])=>{
      const rows=[[topic,purpose,time],[topic,purpose,'往年'],[topic,'图片',time],['同名异地',purpose,time]];
      let count=0;
      const art=board()+repeat(4,i=>{
        const on=(k||i!==3)&&(n<1||i!==2)&&(n<2||i!==1);if(on)count++;
        return rect(10,8+i*37,340,33,on?mint:paper,5)+repeat(3,j=>words(63+j*102,30+i*37,rows[i][j],93,on?green:slate,14))+mark(326,25+i*37,on);
      });
      return [art+status('命中 '+count+' / 4 条 · 模拟索引',count>0),'当前保留 '+count+' 条。'+(k?'已去掉对象限制。':'只保留指定对象。')+(n===2?'时间也必须符合。':'还未限定时间。')];
    }],
    relay:(title,a,b)=>['顺着箭头追踪资料传到的三个位置。推进更正范围，再核对哪处仍持有旧内容。',[R('已纠正',0,3,1,'处'),C('记录',[a,b])],([n,k])=>{
      return [board()+tag(180,23,title,205,navy,paper)+repeat(2,i=>arrow(107+117*i,77,133+117*i,77,i+1<n?jade:slate))+
        repeat(3,i=>tap(0,i+1,tile(62+117*i,83,'page',['原页面','群组甲','再转乙'][i],91,i<n?mint:warm,i<n?teal:orange)+mark(96+i*117,55,i<n)))+track(0,n,3),
        (k?'模拟逐处撤下。':'模拟逐处通知。')+'已处理 '+n+' 处，仍有 '+(3-n)+' 处待核。'];
    }],
    origins:(title,a,b)=>['追到三张信息卡的原始来源。增加同源转述，再把末张换成独立记录，比较两种计数。',[R('信息卡',1,3,3,'张'),C('末张',['同源转述','独立记录'])],([n,k])=>{
      const count=k&&n>1?2:1;
      return [board()+tag(180,21,title,213,navy,paper)+repeat(n,i=>{
        const y=57+i*40;
        return tag(48,y,'信息 '+(i+1),84)+arrow(96,y,192,k&&i===n-1?120:72,k&&i===n-1?purple:teal,2);
      })+tag(271,72,a,144,mint)+tag(271,120,b,144,lilac)+track(0,n-1,2),
        '看到 '+n+' 张卡，追溯到 '+count+' 个来源。'+(k?'末张改用另一个来源。':'末张与其他转述来自同一份材料。')];
    }],
    proof:(title,a,b)=>['切换材料类型，查看这条信息是否可以回到原始记录。给同一主题的两种证据分别留注。',[C('资料',[a,b]),C('来源',['未注明','能回查'])],([k,n])=>{
      return [board()+tag(180,21,title,255,navy,paper)+tile(81,82,k?'page':'scene',k?b:a,139,k?mint:lilac)+arrow(152,81,207,81,n?jade:grid,3,'4 4')+
        tile(280,82,n?'file':'lens',n?'原始出处':'出处待查',135)+status(k&&n?'可继续核对原始依据':'证据范围还有限',k&&n),
        '选择「'+(k?b:a)+'」。'+(n?'有回查线索，仍要核对内容与范围。':'缺少回查线索。')];
    }]
  });

  const studio=[
    [22,'caption','校园春天','操场','阅读区','按相册主题替换模板图文，逐幅预览检查场景和文字。'],
    [31,'caption','实验小报','种子','幼苗','把标题和对应插图放在同一组，调整后请读者回指，验证是否误读。'],
    [32,'caption','水渠短片','引水端','田间','对照每段解说中的对象和动作，保留能显示该过程的素材。'],
    [23,'format','风铃声音','展开过程','静止形状','声音可保留听觉细节，连续变化需要按时间记录，单张照片便于辨认静态细节。'],
    [26,'format','现场讲述','连续动作','纸雕外形','根据采集目标选设备，后续还要看能否导入、编辑并用目标设备打开。'],
    [100,'input','陌生汉字','手写','语音','知道写法但不知读音时可试手写。现场不便出声时，还可按设备条件选触屏或扫描。'],
    [101,'input','通知转写','语音识别','语音合成','声音转文字与文字转声音方向相反。识别出错和后续播放出错要分环节核对。'],
    [25,'reply','找回跳绳','水滴图符','替你高兴','同一个符号可能有多种读法。补充简短文字说明感受，再确认接收者理解。'],
    [103,'reply','叶尖水滴','真不错','水滴挂在叶尖很清楚','友善回应可指向一处看得见的细节，再提出具体问题。'],
    [104,'reply','海报选色','必须用蓝','一起试两版再轮流说','留给同伴表达机会，比较两版而不评价对方本人。'],
    [110,'reply','萌芽时间','你说错了','能对照两次观察时间吗','把分歧转到证据上。遇到伤害同学的截图不要继续转发，向可信成人求助。'],
    [95,'reply','朗读练习','播放内容','重听这句话','先明确找字音、重听一句还是从头播放，再观察工具提供的功能。'],
    [96,'reply','查询颜色','查彩虹','告诉我彩虹有哪些颜色','根据设备的实际回应补足对象和动作。这里仅比较文字，不调用语音服务。'],
    [97,'reply','功能测试','试试看','检查这句话能否重播','把笼统愿望变成能尝试的小任务，记录点了什么、出现什么变化。'],
    [27,'photo','叶尖取景',0,'调整取景范围与对焦位置是不同操作。拍叶尖时先看水滴是否清楚，再检查背景。'],
    [28,'photo','修正构图',1,'方向颠倒先旋转，无关边缘过多可裁剪。画面明暗应另调，别误裁关键部分。'],
    [29,'clip','剪取动作',0,'起点放在动作开始前，终点覆盖动作完成处，再顺序预览，避免只保留中间部分。'],
    [33,'clip','预览限制',1,'能看到多长和能看多清楚是不同维度。水印、内容完整性和使用约定也应分别核对。'],
    [30,'level','试录比较',0,'试录和回听要优先辨认目标声是否清楚。单纯增大全段音量也会放大背景。'],
    [112,'screen','阅读示意',0,'用放大文字和调整反光条件改善可读性，保持自然坐姿。示意不提供健康测量。'],
    [114,'screen','安静阅读角',1,'遵守现场规则。安静场所避免外放，停下查看内容时别挡住通道。'],
    [113,'timer','按约定停下',0,'到约定节点暂停，按任务切换到纸面制作或休息。不把示例时长作为通用建议。'],
    [115,'timer','比较计划与记录',1,'比较计划中和实际使用记录的差异，按学习与休息安排调整，而不只看总时长。'],
    [34,'files','删除与同步',0,'同步可能传播删除操作。独立保留并实际验证可以恢复的副本，才能为恢复提供依据。'],
    [35,'files','接收机上还能打开吗',1,'快捷方式可能指向原设备。断开对原件的依赖后在接收设备实际打开，才能验证复制。'],
    [36,'tree','参观日记','第一天','第二天','录音','照片','按媒体类型查找和按日期回顾需要不同分类线索，名称与用途要对应。'],
    [37,'tree','绘画稿','昨天','今天','猫初稿','猫改稿','用能区分日期与版本的名称保存，并从实际目录重新打开验证。'],
    [39,'tree','学习收藏','朗读','图画','旧入口','新入口','标明用途、来源和版本。链接变动后用正式入口复查，避免只凭相同标题打开。'],
    [40,'tree','资料架','植物','动物','图片','录音','两级路径同时包含父目录和子目录。不同展区的同名子夹并非同一个。'],
    [162,'tree','网站首页','展览','交通','介绍','详情','找到栏目只是第一步。进入详情页后还要核对页面标题与具体内容。'],
    [163,'tree','植物展','叶片','花朵','实拍','观察卡','先确认主题包含哪些资料，再按栏目组织现有素材。缺少材料的页面先标为待补。'],
    [105,'merge','异步协作','时间','分工','交接时记录任务、负责人、完成状态与下一步，方便晚些上线的同伴接续。'],
    [107,'merge','访谈汇总','摘录','出处','合并后逐条核对内容和来源。不同人各交一份不保证最后成品没有遗漏。'],
    [108,'merge','共用底稿','起始时间','场地','不同字段可分别保留。两人改了同一字段时要先对照共同底稿并协商，不按最后保存自动决定。'],
    [159,'page','网页分块',0,'标题、段落、列表表达结构，单独放大文字不会把段落变成标题。'],
    [160,'page','样式范围',1,'选择器决定修改范围。先数目标元素，再核对没有被选中的项目。'],
    [164,'page','文档目录',2,'Markdown 的井号层级表示标题关系，文字加粗不产生同样的目录层级。'],
    [161,'path','相对路径',0,'相对链接从当前页面所在目录解释，移动页面后还要复查相对位置。'],
    [128,'order','相册制作','收集照片','选片','制作相册','先决材料尚未准备时，后续工作会缺少输入。还有独立任务时可另行安排。'],
    [129,'order','收纳积木','确认颜色','拿起积木','放入对应盒','每次取哪个对象、移往哪里和何时停止都应明确，试着让同伴照步骤复做。'],
    [130,'order','问候录音','开始记录','说问候语','结束并保存','按实际先后安排行动图卡。先说后开始记录会漏掉开头。'],
    [98,'order','打开学习资源','平板设备','进入平台','打开材料','设备提供运行条件，平台提供入口，具体材料才是要使用的内容。'],
    [99,'order','绘图任务','鼠标输入','绘图程序','显示线条','硬件和程序分别承担输入、处理和显示工作。指针能移动不说明绘图功能已经开启。'],
    [116,'order','线上与当面','观看示范','自己练习','获得反馈','线上可重复观察细节，当面便于及时反馈。要看学习任务中哪个环节还缺条件。']
  ];
  register(studio,{
    caption:(a,b,c)=>['点上方图卡交换对应关系，再试着把图注贴近图片。核对画面编号与文字编号。',[C('配对',['交换图注','按画面对应']),C('位置',['分开放','贴近图'])],([n,k])=>{
      const names=[b,c];
      return [board()+tag(180,21,a,207,navy,paper)+repeat(2,i=>tap(0,1-n,frame(12+174*i,45,161,66)+icon(i?'scene':'sensor',51+174*i,78,.74)+words(119+174*i,82,names[i],78)+
        line(92+174*i,111,92+174*(i^(1-n)),k?122:152,n?jade:red,2,'4 4')+tag(92+174*i,k?137:167,'图注 · '+names[i^(1-n)],160,n?mint:warm))),
        (n?'图注与画面一致。':'两条图注交叉错配。')+(k?'图注紧贴各图。':'图文之间留了较大距离。')];
    }],
    format:(a,b,c)=>['更换观察目的和记录媒介。查看该媒介能保留哪些线索。示例中的录像含声音，只用图标说明。',[C('目标',[a,b,c]),C('记录',['照片','录音','录像'])],([n,k])=>{
      const ok=k===2||k===0&&n===2||k===1&&n===0;
      return [board()+tag(180,23,[a,b,c][n],249,navy,paper)+repeat(3,i=>tap(1,i,tile(61+i*119,85,['scene','sensor','pc'][i],['静态形状','声音变化','连续声画'][i],110,k===i?mint:paper)))+
        status(ok?'所需细节可以记录':'还缺少对应信息',ok),'当前选择'+['单张照片','一段录音','带声音的录像'][k]+'。'+(ok?'可以继续检查质量。':'目标信息没有被充分保留。')];
    }],
    input:(a,b,c)=>['切换设备输入与输出，沿箭头检查处理方向。图标仅作教学示意。',[C('方法',[b,c]),C('环境',['安静可说话','不便出声'])],([n,k])=>{
      const voice=b==='语音识别',from=voice?n?'文字':'说话声':n?'读音':'手写字',to=voice&&n?'朗读声':'屏幕文字';
      return [board()+tag(180,22,a,185,navy,paper)+tile(63,86,from==='文字'?'page':'person',from)+tile(297,86,to==='朗读声'?'sensor':'pc',to)+arrow(116,72,242,72)+tag(180,105,n?c:b,123,mint)+status(k?'现场不便出声':'可正常口述',!k),
        from+' → '+(n?c:b)+' → '+to+'。'+(k&&(from==='读音'||from==='说话声')?'当前场合不适合出声输入。':'再核对现场条件和输出。')];
    }],
    reply:(t,a,b)=>['在两份文字草稿之间切换，打开对照栏，看看另一方能够知道哪些信息。不会发出消息。',[C('草稿',['甲','乙']),C('对照',['只看一份','两份并看'])],([n,k])=>{
      return [board()+tag(180,22,t,207,navy,paper)+icon('person',39,79,1,teal)+tag(199,76,n?b:a,238,mint)+
        (k?icon('person',321,130,1,blue)+tag(159,127,n?a:b,236,lilac):'')+strip(['草稿甲','草稿乙'],n),
        '当前文字「'+(n?b:a)+'」。'+(k?'比较另一稿，哪些字具体说明了意图？':'想象第一次看到这句话的人会怎样理解。')];
    }],
    photo:(t,q)=>['移动取景窗口。切换对焦或方向，检查水滴和叶尖是否仍在画幅里。',[R('取景位置',-3,3,0,'格'),C('调整',q?['倒置','转正']:['对焦背景','对焦水滴'])],([n,k])=>{
      const x=180+22*n;
      return [board()+place(180,79,rect(-164,-68,328,136,sky,7)+repeat(6,i=>rect(-155+i*54,-52,44,45,k?sky:grid,4))+
        path('M-147 58Q-82 -54 51 -20Q-5 37 -147 58Z',teal,green,2)+line(-147,58,51,-20,green,2)+
        path('M51 -20Q15 20 51 20Q87 20 51 -20Z',k||q?skyline:sky,k||q?navy:grid,2)+dot(45,4,5,paper),1,q&&!k?180:0)+
        rect(x-90,23,180,112,'none',0,navy,3)+track(0,n+3,6),
        t+'。水滴中心'+(Math.abs(x-(q&&!k?129:231))<=90?'在取景框内。':'已离开画框。')+(q?k?'方向已转正。':'仍然倒置。':k?'水滴边界强调显示。':'背景纹理更明显。')];
    }],
    clip:(t,q)=>['深色段是目标内容。拖动选区两端，检验有没有切掉开头或结尾。仅表示虚构视频时间，不播放媒体。',[R('起点',0,8,2,'秒'),R('终点',9,16,12,'秒'),C('标记',q?['完整清晰','降低清晰度','添加水印']:['原素材','查看选段'])],([a,b,k])=>{
      return [board()+tag(180,21,t,206,navy,paper)+rect(20,60,320,53,grid)+rect(100,60,180,53,navy)+repeat(16,i=>line(20+i*20,62,20+i*20,111,paper,1))+
        rect(20+a*20,53,(b-a)*20,68,'none',3,orange,3)+grip(20+a*20,48,0,20)+grip(20+b*20,126,1,20)+
        tag(180,169,q?['清晰','低清','水印'][k]:k?'已选 '+(b-a)+' 秒':'目标区间 4～13 秒',211,mint),
        a+'～'+b+' 秒，共 '+(b-a)+' 秒。'+(a>4?'开头有缺失。':'开头完整。')+(b<13?'结尾有缺失。':'结尾完整。')];
    }],
    level:()=>['比较翻页声与背景的相对强弱。格数只是示意，所有试录均为无声图。',[R('背景',1,6,5,'格'),C('总体显示',['原值','同时放大'])],([n,k])=>{
      return [board()+repeat(2,i=>tag(58,50+68*i,i?'背景':'翻页声',97)+repeat((i?n:3)*(1+k),j=>rect(120+j*18,32+68*i,15,36,i?orange:teal,2)))+track(0,n-1,5),
        '目标 '+3*(1+k)+' 格，背景 '+n*(1+k)+' 格。'+(k?'同时放大，两者比例未变。':'试着让背景单独减弱。')];
    }],
    screen:(t,q)=>['切换当前场合和设备状态，对比哪处条件还会妨碍阅读或影响旁人。',[C('设备',q?['外放','静音']:['小字','放大']),C('位置',q?['通道中','旁侧空位']:['反光处','避开反光'])],([n,k])=>{
      return [board()+tag(180,23,t,250,navy,paper)+rect(70,51,220,91,navy,8)+rect(77,58,206,77,!k&&!q?sky:paper)+
        words(180,103,q?n?'静音阅读':'声音外放':'看清文字',178,!q&&!k?'#88aebb':ink,!q&&n?28:13)+
        status(q?k?'旁侧阅读':'仍在通道':k?'已减少反光':'有反光干扰',!!k),
        (q?n?'已经静音。':'当前外放。':n?'已放大文字。':'当前字号较小。')+(k?'位置也做了调整。':'还可改变位置再看。')];
    }],
    timer:(t,q)=>['虚构安排，预留一段屏上任务，剩余时间做纸面活动。调节实际时长，检查是否遵守约定。',[R('实际用时',2,20,12,'分',2),C('约定',['8 分','12 分'],q)],([n,k])=>{
      const m=8+4*k;
      return [board()+tag(180,22,t,245,navy,paper)+repeat(2,i=>tag(58,70+53*i,i?'实际':'约定',96)+repeat(10,j=>rect(115+j*23,52+i*53,19,34,j*2<(i?n:m)?teal:lilac,3)))+track(0,n-2,18),
        '实际 '+n+' 分钟，'+(n>m?'超过约定 '+(n-m)+' 分钟。':'没有超过约定。')+'浅色部分留给其他任务。'];
    }],
    files:(t,q)=>['先模拟生成副本，再让原件不可用。看看接收端是否还剩能独立打开的文件。不会接触本机文件。',[C('方式',['同步','独立副本','快捷方式'],q?2:0),C('原件',['正常','模拟删除'])],([n,k])=>{
      const ok=n===1||!k;
      return [board()+tag(180,21,t,230,navy,paper)+tile(69,85,k?'file':'page',k?'原件已删':'原始文件',113)+arrow(130,73,223,73,ok?green:red,2,'4 4')+
        tag(178,111,['同步','独立副本','快捷方式'][n],100,lilac)+tile(291,85,n===2?'flag':ok?'page':'file',ok?'可用':'不可用',112,ok?mint:warm)+
        status(n===1?'接收端独立保留':n===0?'示例同步删除已启用':'仍指向原件',n===1),
        (k?'原件已模拟删除。':'原件可用。')+['两端保持同步。','独立副本仍在。',ok?'快捷方式指向原件。':'原链接找不到文件。'][n]];
    }],
    tree:(title,a,b,c,d)=>['点上下两级节点，查看最终路径。只改上一级，看看同名末级内容是否仍指向原位置。',[C('一级',[a,b]),C('下一级',[c,d])],([n,k])=>{
      return [board()+tag(180,21,title,184,navy,paper)+repeat(2,i=>line(180,37,90+180*i,62,i===n?jade:grid)+tap(0,i,tag(90+180*i,75,i?b:a,147,i===n?mint:paper))+
        line(90+n*180,90,90+i*180,113,i===k?jade:grid)+tap(1,i,tag(90+180*i,127,i?d:c,147,i===k?lilac:paper)))+
        status(title+' / '+(n?b:a)+' / '+(k?d:c),true),
        '从「'+title+'」进入「'+(n?b:a)+'」，再打开「'+(k?d:c)+'」。'];
    }],
    merge:(t,a,b)=>['从同一底稿产生两份修订。改变乙的修改位置，再选择合并方法，查看有没有覆盖信息。',[C('乙修改',[a,b],1),C('处理',['直接用乙版','并排核对'])],([n,k])=>{
      return [board()+tag(180,21,t,204,navy,paper)+repeat(2,i=>tile(79+202*i,81,'page',(i?'乙改':'甲改')+(i&&n?b:a),130,i?lilac:mint))+
        tag(180,79,'＋',46,navy,paper,20)+status(!k?'甲版修改被覆盖':n?'两处可分别保留':'同一处需要协商',n&&k),
        '甲改「'+a+'」，乙改「'+(n?b:a)+'」。'+(k?'先保留两份差异。':'当前仅留乙版。')];
    }],
    page:(t,q)=>['切换结构标记，再调整样式范围，比较目录含义与视觉效果。',[C('第二行',['普通段落','二级标题','加粗段落'],q),C('高亮',['标题','段落'])],([n,k])=>{
      const rows=[['一级标题','校园展览'],[n===1?'二级标题':n===2?'加粗段落':'普通段落','植物组'],['普通段落','记录叶片变化'],['列表项目','叶形 · 叶脉']];
      return [board()+repeat(4,i=>tag(75,28+i*39,q===2?(i===0?'#':i===1&&n===1?'##':rows[i][0]):rows[i][0],129)+
        tag(249,28+i*39,rows[i][1],192,rows[i][0].includes(k?'段落':'标题')?mint:paper,navy,i===1&&n===2?19:15))+
        status('目录中有 '+(1+(n===1))+' 个标题',true),t+'。第二行标为'+rows[1][0]+'，当前突出'+(k?'段落。':'标题。')];
    }],
    path:()=>['目标画册始终在站点顶层。把当前页移进 news 目录，再切换相对链接。只计算纸面路径。',[C('页面',['顶层','news 内']),C('链接',['album.html','../album.html'])],([n,k])=>{
      const result=n&&!k?'news/album.html':'album.html';
      return [split('页面位置','目标画册')+icon('page',91,79,.9)+icon('scene',269,79,.9)+words(91,125,n?'news/page.html':'page.html',152)+words(269,125,'album.html',152)+status('定位到 '+result,!n||k),
        (k?'先返回上一级，':'从当前目录，')+'寻找 album.html。'+(n&&!k?'落在 news 内，不是指定位置。':!n&&k?'站点根目录已不能再向上。':'到达指定画册。')];
    }],
    order:(a,b,c,d)=>['逐步推进任务。试着省去中间一环，观察后面的工作还缺什么。连线表示先决条件。',[R('进度',1,3,2,'步'),C('安排',['按顺序','跳过中间'])],([n,k])=>{
      const names=[b,c,d];
      return [board()+tag(180,22,a,222,navy,paper)+repeat(2,i=>arrow(108+i*117,83,133+i*117,83,k?grid:jade))+
        repeat(3,i=>tap(0,i+1,tile(63+i*117,91,['file','sensor','pc'][i],names[i],104,i===1&&k?warm:i<n?mint:paper)))+track(0,n-1,2),
        '第 '+n+' 步「'+names[n-1]+'」。'+(k?'计划跳过「'+c+'」，检查后续是否缺少条件。':'当前保留各个环节。')];
    }]
  });

  // Abstract topology with named paper stations and synthetic messages only.
  const webModels=[
    [75,'chain','域名与页面','名称|返回地址|获取网页','pc|service|page','名称查询返回地址，页面内容仍须另行请求。已有地址不说明资源可用。'],
    [81,'chain','访问记录','已获地址|首页返回|插图返回','service|page|scene','首页可显示只支持部分环节成功。插图还要单独核对其资源和授权，不能把现象直接当作唯一原因。'],
    [86,'chain','教室读数','感知|传递|显示','sensor|phone|pc','显示屏的值来自被测对象，经感知转换、传输才呈现。还应查单位和观测时间。'],
    [124,'chain','共享状态','柜台更新|共享记录|另一端更新','pc|cloud|phone','共享记录让不同终端获知状态变化。终端更新可能有时差，不能把显示变化等同实物移动。'],
    [153,'chain','模块接口','亮度输入|输出指令|灯的状态','sensor|service|bulb','需要约定信号名称、单位、方向和取值。读数、控制指令与实际状态属于不同接口。'],
    [156,'chain','感知转换','环境亮度|感光部件|输出信号','bulb|sensor|pc','外部亮度是被测量，传感部件输出的是用于表示它的信号，需要已知对应关系才可解释。'],
    [166,'chain','开窗日志','决定开窗|执行回报|现场复测','pc|service|sensor','平台发出指令不能证明窗户已开。开关回报与实际环境变化也需分别核对。'],
    [168,'chain','无源标签','读写器供能|读得编号|查询物品','sensor|box|service','无源标签在读写器作用范围内回应。若只保存编号，名称和借还信息需从登记表另查。'],
    [171,'chain','提醒去向','按钮事件|本地亮灯|远端通知','sensor|bulb|phone','此处按日志顺序列举。本地提示不保证远端收到了消息，两个结果分别查记录。'],
    [78,'link','教室网络','电脑','本地打印','校外资源','电脑与打印机仍可通过已连通的局域网络交换资料。对外访问还依赖出口。'],
    [169,'link','蓝牙数据','温度牌','平板接收','远端看板','蓝牙解决近距离连接。平板向远端上传另需上行链路和相应服务。'],
    [141,'link','智慧公交','站点数据','现场显示','远端预测','关键服务中断时要核对本地功能、人工接管条件与职责。系统图不保证实际可接管。'],
    [131,'link','模型小车','主控','移动模块','提示模块','两个分支有各自的部件和连接。一个功能失效不能仅据此断定整个装置都失效。',true],
    [187,'link','互通示意','站点甲','站点乙','站点丙','物理连接还需要共同的解释规则。备用路径能否采用取决于是否连通且满足转交通则。',false,true],
    [76,'socket','地址版本',0,'IPv4 使用32位，IPv6 使用128位。地址空间大小与可同时在线设备数不是同一概念。'],
    [77,'socket','主机与服务',1,'网络地址用于分辨主机等目标，端口帮助在传输协议下区分不同服务。不同主机可以使用相同端口号。'],
    [79,'socket','互联网服务',2,'万维网是互联网支持的服务之一。浏览器和独立邮件客户端可以通过不同方式接入邮箱。'],
    [80,'socket','网址中的目标',3,'域名标出要访问的站点，路径定位所需资源。换路径不必换站点。'],
    [82,'packet','两组消息共用通道',0,'中转站可先转交已到的一包，不必等齐整条消息。共享通路可把不同消息穿插安排。'],
    [84,'packet','及时还是完整',1,'文件要求完整时应补齐缺包并核对。实时位置更重视当前状态，过期信息可能不再适用。'],
    [83,'layers','分层任务',0,'应用说明内容和任务，传输层区分服务，网络层处理跨网寻址转交，链路层处理本段传送。'],
    [85,'layers','纸面封装',1,'发送时逐层添加相应说明，接收时由外到内逐层取出，内部数据交给下一层。'],
    [123,'service','在线查询图书','查询库存','到馆取书','改变了查库存的步骤，不等于取书等其他环节也移到线上。'],
    [125,'service','在线转换','视频转换','保存结果','先在本机完成再上传与先上传再由服务端处理不同。远端存储和计算要看实际记录。'],
    [126,'service','地图服务','查询路线','预约服务','同一应用整合多个功能与增加配音等媒体形式不同，用户能改变结果才涉及新的交互。'],
    [127,'capacity','移动连接',0,'短消息传出不代表可以稳定传输连续画面。覆盖、可用速率和连续性都会限制服务。'],
    [167,'capacity','花圃与展厅',1,'电池探头短读数和展厅连续画面的需求不同。还须核对距离、供电和数据量。'],
    [170,'topics','主题订阅',0,'本例按完全相同的主题名转发。两个获准终端可以同时订阅同一个主题。'],
    [172,'topics','事件闭环',1,'提醒产生、终端接收与人员确认是三个阶段。核对同一事件号，不能拿另一条确认来补。'],
    [165,'service','站点状态','余量采集','网络更新','只有静态位置图未必采集物体状态。设备实测结果能自动传到平台，才可据此讨论物联更新。'],
    [188,'routing','下一站查表',0,'转发表根据最终目的地选择下一站。反复回到同一站表示未按预期抵达，应先核对给定表。'],
    [186,'vote','一轮链接投票',0,'纸面分数按给定规则传递。链接数量、分来票数和资料是否权威是三个不同问题。']
  ];
  register(webModels,{
    chain:(title,names,kinds)=>['沿记录向右推进。模拟缺一条凭据，再判断哪一步已经得到证明。箭头表示查证顺序。',[R('记录进度',1,3,2,'条'),C('凭据',['齐备','中间缺一项','末项缺失'])],([n,k])=>{
      const labels=names.split('|'),icons=kinds.split('|'),known=labels.map((_,i)=>i<n&&(!k||i!==k));
      return [board()+tag(180,21,title,220,navy,paper)+repeat(2,i=>arrow(110+117*i,82,133+117*i,82,known[i]&&known[i+1]?teal:slate,2,'5 3'))+
        repeat(3,i=>tap(0,i+1,tile(62+i*117,87,icons[i],labels[i],99,known[i]?mint:ice)+mark(97+i*117,61,known[i])))+track(0,n-1,2),
        '已见记录为'+labels.filter((_,i)=>known[i]).join('、')+'。'+(known.every(Boolean)?'三个环节均有依据。':'仍待核对'+labels.filter((_,i)=>!known[i]).join('、')+'。')];
    }],
    link:(title,a,b,c,fork=false,backup=false)=>['在纸面示意图中改变各段状态，绿色为可达，虚线为停用。假定其余工作条件均满足。',[C('第一段',['连通','停用']),C('第二段',['连通','停用'],1),...(backup?[C('备用直达',['无','有'])]:[])],([n,k,h])=>{
      const last=!!h||!k&&(fork||!n),cx=fork?61:179;
      return [board()+tag(180,22,title,211,navy,paper)+line(60,82,179,82,n?red:jade,4,n?'5 4':'')+
        (fork?path('M61 84V133H299V82','none',k?red:jade,3):line(cx,82,299,82,k?red:jade,4,k?'5 4':''))+
        (h?path('M60 79V139H299V79','none',purple,3):'')+
        repeat(3,i=>tile(60+119*i,81,['sensor','pc','cloud'][i],[a,b,c][i],101,i===0||(i===1?!n:last)?mint:warm))+
        status(last?'末端在当前模型中可达':'末端未接通',last),
        b+(n?'未接通。':'可达。')+c+(last?'可达。':'未接通。')+(h?'已启用紫色备用通道。':'')];
    }],
    socket:(t,q)=>['改变左侧定位卡和右侧目标，比较哪一处变了、哪一处保持不变。地址与服务仅为纸面标签。',[C('定位',[['IPv4','IPv6'],['主机甲','主机乙'],['浏览器','邮件程序'],['站点甲','站点乙']][q]),C('目标',q===0?['地址长度','地址组合']:q===3?['首页','画册']:['阅读','留言'])],([n,k])=>{
      const bits=n?128:32,names=[['IPv4','IPv6'],['主机甲','主机乙'],['浏览器','邮件程序'],['art.example','map.example']][q];
      const value=q===0?k?'2 的 '+bits+' 次方':bits+' 位':q===1?k?'留言服务 B':'阅读服务 A':q===2?n?'邮件服务':'网页服务':k?'/album':'/home';
      return [board()+tag(180,23,t,219,navy,paper)+tile(82,87,q===0?'page':'pc',names[n],136,mint)+arrow(153,85,206,85)+tile(279,87,k?'service':'page',value,142,lilac)+
        (q===0?repeat(bits/8,i=>rect(20+20*i,162,16,22,teal,2)):status((k?'第二个目标':'第一个目标')+' · '+value,true)),
        names[n]+' 对应 '+value+'。'+(q===0?'下方每一格表示 8 位。':q===2?'当前任务是'+(k?'发送消息。':'阅读消息。'):'切换另一张定位卡比较。')];
    }],
    packet:(title,q)=>['按时隙移动指针，每格最多交出一包。数字表示同一消息中的先后编号，比较已经到达的包。',[R('时隙',1,6,3,'格'),C('安排',q?['齐全','漏一包']:['依次','穿插'])],([n,k])=>{
      const seq=q?k?['甲1','甲2','—','甲4','甲5','甲6']:['甲1','甲2','甲3','甲4','甲5','甲6']:k?['甲1','乙1','甲2','乙2','甲3','甲4']:['甲1','甲2','甲3','甲4','乙1','乙2'];
      const got=seq.slice(0,n).filter(t=>t!=='—');
      return [board()+tag(180,23,title,215,navy,paper)+repeat(6,i=>tap(0,i+1,tag(35+i*58,74,seq[i],53,i<n?(seq[i][0]==='甲'?mint:peach):paper)))+
        arrow(28,105,330,105,slate,2,'4 3')+tag(180,133,'已收到 '+got.length+' 包',171,lilac)+track(0,n-1,5),
        '当前时隙 '+n+'，已交出 '+got.join('、')+'。'+(q?k&&n>2?'甲3 尚缺。':'当前序号连续。':got.includes('乙1')?'乙消息已开始送达。':'乙消息仍等待。')];
    }],
    layers:(title,q)=>['蓝色外层逐步包住内容。切换接收方向，从最外层开始拆读。这里是简化的四层模型。',[R('步骤',1,4,2,'步'),C('方向',['发送','接收'],q)],([n,k])=>{
      const count=k?4-n:n-1,names=['应用内容','传输 · 服务','网络 · 地址','链路 · 本段'];
      return [board()+repeat(count+1,j=>{const i=count-j;return rect(107-29*i,61-18*i,146+58*i,40+36*i,[paper,mint,lilac,navy][i],6,slate,1)+
        words(180,i?76-18*i:86,names[i],125,i===3?paper:ink,13)})+track(0,n-1,3),
        title+'，当前最外层是「'+names[count]+'」。'+(k?'按由外到内处理。':'按由内到外添加。')];
    }],
    service:(title,a,b)=>['点选办理步骤，切换具体记录。查看数据来自哪里，哪一步真的由平台处理。',[C('步骤',[a,b]),C('记录',['线下或本机','接入服务'])],([n,k])=>{
      const desc=title==='在线查询图书'?['到柜台查询','线上查询库存','到馆取书','仍需到馆取书']:title==='在线转换'?['本机转换','平台转换','存入本机','远端保存']:title==='地图服务'?['查看纸图','在线查路线','现场预约','平台内预约']:['手工登记','终端感知','静态图','自动上报'];
      return [board()+tag(180,22,title,210,navy,paper)+tile(75,82,'person',n?b:a,123,mint)+arrow(144,82,210,82)+
        tile(280,82,k?'cloud':'pc',desc[2*n+k],139,lilac)+strip([a,b],n),
        (n?b:a)+'的记录为「'+desc[2*n+k]+'」。'+(k?'结合实际记录判断服务改变了什么。':'先看原来如何完成。')];
    }],
    capacity:(title,q)=>['课堂模型中每次发送短读数需要1格，连续画面需要6格。数值不是实际网络参数。',[R('可用容量',1,8,3,'格'),C('任务',['短消息','连续画面'],q),C('覆盖',['到达','超出'])],([n,k,h])=>{
      const need=k?6:1;
      return [board()+tag(180,24,title,205,navy,paper)+repeat(2,i=>tag(56,70+i*58,i?'需要':'可用',83)+repeat(8,j=>rect(112+j*30,53+i*58,25,36,j<(i?need:h?0:n)?(i?purple:teal):grid,4)))+track(0,n-1,7),
        '需求 '+need+' 格。'+(h?'超出覆盖，可用量按零计。':n>=need?'示例容量足够。':'示例容量不足。')];
    }],
    topics:(title,q)=>['切换消息标记与终端记录。检查相同标记能连接到哪些接收项，事件号不同的记录不合并。',[C('消息',q?['提醒甲','提醒乙']:['温度','湿度']),C('记录',q?['确认甲','确认乙','无确认']:['两端订温度','两端订湿度','各订一种'])],([n,k])=>{
      const labels=q?['提醒甲','提醒乙']:['温度','湿度'],matches=q?[true,k===n]:[n===(k===2?0:k),n===(k===2?1:k)];
      return [board()+tag(180,22,title,217,navy,paper)+tile(65,87,'service',labels[n],104)+repeat(2,i=>{
        const y=68+60*i;
        return arrow(121,89,189,y,matches[i]?jade:slate,2,matches[i]?'':'5 4')+tag(268,y,q?(i?k===2?'待确认':'确认'+(k?'乙':'甲'):'接收'+(n?'乙':'甲')):(i?'乙订':'甲订')+labels[k===2?i:k],142,matches[i]?mint:warm);
      })+status('匹配记录 '+matches.filter(Boolean).length+' 条',matches.every(Boolean)),
        q?'终端已收到'+labels[n]+'，'+(k===n?'有同号确认。':'缺少同号确认。'):'符合指定主题的终端有 '+matches.filter(Boolean).length+' 个。'];
    }],
    routing:()=>['查纸面转交表。甲去丁先交乙，去丙先交戊。切换下一站记录，看看能否抵达。',[C('目的地',['丁','丙']),C('中转记录',['继续前进','交回原站']),R('步数',0,4,2,'步')],([n,k,h])=>{
      const station=['甲',n?'戊':'乙',n?'丙':'丁'],pos=k?h%2:Math.min(h,2);
      return [board()+tag(180,23,'目的地 · '+station[2],176,navy,paper)+repeat(2,i=>arrow(94+117*i,87,144+117*i,87,i&&k?grid:jade))+
        (k?path('M180 118Q120 165 63 118','none',red,3)+arrow(73,126,62,118,red):'')+
        repeat(3,i=>dot(63+117*i,87,30,i===pos?gold:paper,navy,2)+words(63+117*i,93,station[i],51))+track(2,h,4),
        '第 '+h+' 步，在'+station[pos]+'。'+(pos===2?'已到目的地并停止。':h>=2&&k?'再次经过相同站点，尚未到达。':'继续查下一步。')];
    }],
    vote:()=>['甲把票分均分给其出链目标，乙另有固定两票全部投丙。本轮只传一次，不累计原始分。',[R('甲起始',2,10,6,'票',2),C('甲投给',['只投丙','丙和丁'])],([n,k])=>{
      const part=n/(1+k),tot=part+2;
      return [board()+tag(51,44,'甲 '+n,84,lilac)+tag(51,118,'乙 2',84,lilac)+tag(304,44,'丙 '+tot,89,mint)+tag(304,118,'丁 '+(n-part),89,mint)+
        arrow(97,44,255,44,teal,3)+arrow(97,118,255,44,blue,3)+(k?arrow(97,44,255,118,purple,3):'')+track(0,n-2,8),
        '甲给每个目标 '+part+' 票，丙收到 '+part+' ＋ 2 = '+tot+' 票，丁收到 '+(n-part)+' 票。'];
    }]
  });

  const readings=[
    [24,'measure','花坛缺水问题','花坛土壤','展区空气','土壤湿度','空气湿度','%','问题针对根部土壤，不能直接用空气湿度替代。还应选择相应时段与重复记录。'],
    [42,'measure','气象屏字段','气象站','阅览室','温度','相对湿度','℃','字段位置会变。按地点、字段名和单位提取，不能只读固定列号。'],
    [43,'measure','苗高记录','甲花苗','乙花苗','高度','叶片数','厘米','统一对象、日期和长度单位再比较。叶片数量不能放进高度列。'],
    [44,'measure','训练输入','行程甲','行程乙','路线长度','最终选择','米','新样例的字段定义和单位应与训练时相同，实际结果不能提前放入输入。'],
    [45,'measure','借书终端','图书柜','归还箱','借出数量','柜号','本','柜号用作标识，数量才用于计数。单独一个数字不说明测量对象和含义。'],
    [87,'measure','终端对照','温度牌甲','温度牌乙','温度','声强示值','℃','从探头到终端的记录要核对编号、采样时间、字段和单位，不能只看显示数相同。'],
    [91,'measure','同点比较','上游站','中游站','水温','水深','℃','空间比较要保持测量时间与指标一致，不同站点的差异也不单独证明变化原因。'],
    [92,'measure','花盆实况','盆旁探头','区域预报','实测湿度','降雨概率','%','预报针对一定范围和未来时段，不能替代当前花盆所在位置的实测。'],
    [140,'measure','替换网关','原网关','新网关','摄氏温度','华氏温度','℃','插头相同仍要逐项对照字段、单位、数值和历史资料，检验替换后能否继续解释。'],
    [155,'measure','识别表面','同组样品','别组样品','表面起伏','颜色','毫米','若按凹凸区分，应选能记录表面起伏的渠道。声音节奏则需记录随时间改变的声音。'],
    [41,'fresh','离线副本','导出','最新资料','离线文件只含导出时已有记录，后来重新取得在线资料不会自动更新旧副本。'],
    [88,'fresh','接口新鲜度','采样','请求','请求和响应时间都不能代替采样时间。应按使用要求核对允许的最大间隔。'],
    [89,'mean','水深汇总','按同一时段、装置和计量单位筛选。缺测不当作零，合并两组要用总和除以总样本数。'],
    [90,'height','从上方测高度','物高等于探头到底面的距离减去探头到物顶的距离。基准改变时要重新换算，不能只比较两个空隙。'],
    [93,'control','风扇反馈',0,'读取、显示不一定构成反馈。只有复测结果重新参与决定，才形成这条控制回路。'],
    [94,'control','制冷目标',1,'用同一条输入记录比较两版规则，先看目标是否达到，再看是否频繁切换。'],
    [154,'control','谁决定下一步',2,'按键可执行人的指令。是否自动控制要看每次决定来自人还是预定规则。'],
    [157,'control','无读数怎么办',3,'没有读数不能当作零。这里的虚构设备遇到缺测先暂停并提示人工复核，具体保护方式应按设备要求确定。'],
    [49,'code','图符与含义',0,'符号只有在双方约定相同并知道顺序时才传递同一含义。'],
    [50,'code','核对黑格个数',1,'数量不同提示需回查原件。位置互换后数量可能相同，单看总数不能保证完全一致。'],
    [51,'cycle','路线站牌环','循环移动只数走过的步数。逆向走相同步数回到原位，不参与移动的固定标记保持不变。'],
    [54,'counter','循环判断','先判断是否执行，再更新计数器。最后一次不再执行时仍有一次条件检查。'],
    [55,'branch','活动桌分配',0,'等于边界的输入最能检验包含不包含等号。两个出口各自应该通向明确的动作。'],
    [57,'branch','花盆决策',1,'先根据干湿程度选主分支。只有处在中间区间才需要进一步核对第二个条件。'],
    [56,'sum','展签累计',0,'第几组的个数和到这一组为止的总数是两个不同量。每轮只将本轮新增数量加入累计。'],
    [148,'sum','用图支持数字结论',1,'比较哪天较多和合计几张需要不同计算。图中没有记录的日期不能拿来推断。'],
    [149,'words','词频和字号','字号只反映选定规则下的出现次数。分词方式和是否合并词形会改变词频。'],
    [150,'forecast','下一次播报',0,'由过去固定间隔推得的时间只是预测。要与后来记录核对，规则变化后及时修订。'],
    [151,'forecast','雨天借阅估计',1,'选择与目标日期、天气和活动条件接近的历史记录。样本多不表示自动适合新场景。'],
    [152,'cash','模拟摊位','先按给定价格独立列式，再与程序输出比较。某一类输入一致不说明另一分支正确。'],
    [66,'packing','图书装箱','有余数时需再开箱。两类书不能混装时，应先分别计算所需箱数再相加。'],
    [71,'counterexample','验证一句推断','只要有符合限制却不满足结论的实例，就能推翻全称判断。有限次符合不足以证明一定正确。'],
    [74,'grid','格子里的位置','粗格把多个细位置记作同一个编号，细节一旦未保存就不能仅靠放大恢复。']
  ];
  const rows=(names,y=25)=>repeat(names.length,i=>tag((i+.5)*360/names.length,y,names[i],350/names.length-5,navy,paper,13));
  register(readings,{
    measure:(title,a,b,x,y,u)=>['上行为目标记录，下行为待核记录。改变来源和字段，检查同一个数能不能直接填入目标栏。数值只示格式。',[C('来源',[a,b]),C('字段',[x,y]),C('时点',['10时','11时'])],([n,k,h])=>{
      const names=['对象','时点','指标','记录'],first=[a,'10时',x,'12'+u],other=[n?b:a,h?'11时':'10时',k?y:x,k?'另项':'12'+u];
      return [board()+rows(names)+repeat(2,j=>repeat(4,i=>{
        return tag(45+90*i,69+51*j,(j?other:first)[i],86,j&&first[i]!==other[i]?warm:paper,ink,14);
      }))+status(title+' · '+(n||k||h?'条件有别':'示例字段一致'),!(n||k||h)),
        '待核记录为'+other.slice(0,3).join('、')+'。'+(n||k||h?'和目标不同的列为'+names.filter((_,i)=>other[i]!==first[i]).join('、')+'。':'本例各项条件一致。')];
    }],
    fresh:(title,a,b)=>['把两次记录放在同一小时的时间轴上。拖动时刻并切换允许间隔，看看早先的记录能否满足要求。',[R(a,0,20,5,'分'),R(b,20,40,25,'分'),C('容许间隔',['5分','20分'])],([n,k,h])=>{
      const ok=k-n<=(h?20:5);
      return [board()+tag(180,20,title,200,navy,paper)+repeat(2,i=>{
        const y=65+62*i;
        return line(30,y,330,y,grid,5)+line(30,y,30+7.5*(i?k:n),y,i?purple:teal,5)+grip(30+7.5*(i?k:n),y,i,7.5)+tag(i?88:270,y,(i?b:a)+' '+(i?k:n)+' 分',133);
      })+status('相隔 '+(k-n)+' 分 · '+(ok?'在允许范围':'超过约定范围'),ok),
        k+' − '+n+' = '+(k-n)+' 分。示例允许 '+(h?20:5)+' 分。'];
    }],
    mean:()=>['第一行记录来自甲探头，第二行来自乙探头。每格表示同一小时内一次水深测量，先筛选再统计。',[C('对象',['甲','乙','两者']),C('末格',['有效','缺测']),C('单位',['厘米','毫米'])],([n,k,h])=>{
      const d=h?10:1,u=h?'毫米':'厘米',arr=[[3,4,5],[5,6,k?null:7]],selected=arr.flatMap((a,i)=>n===2||i===n?a.filter(t=>t!==null):[]);
      const sum=selected.reduce((a,b)=>a+b,0)*d;
      return [board()+repeat(2,j=>tap(0,j,tag(43,51+j*68,j?'乙':'甲',52)+repeat(3,i=>tag(115+90*i,51+j*68,arr[j][i]===null?'缺测':d*arr[j][i]+u,84,n===2||n===j?mint:paper))))+
        status('平均 '+fmt(sum/selected.length)+' '+u,true),
        '总和 '+sum+u+'，有效 '+selected.length+' 次。平均约 '+fmt(sum/selected.length)+u+'。'+(k?'乙末次缺测。':'所有记录齐全。')];
    }],
    height:()=>['固定底板位置，拖动顶面间距，再改变测量架高度。探头竖直朝下，所有长度用厘米。',[R('顶部空隙',10,80,35,'厘米',5),C('架高',['100厘米','120厘米'])],([n,k])=>{
      const total=100+20*k,t=160-total,y=t+n;
      return [board()+line(18,161,345,161,navy,5)+line(38,t,38,159,slate,5)+line(38,t,183,t,slate,6)+icon('sensor',159,t-12,.42)+
        rect(87,y,144,total-n,mint,3,jade,2)+arrow(159,t+4,159,y,blue,2,'3 3')+grip(225,y,0,1,true)+
        tag(286,36,'架高 '+total,106)+tag(286,86,'空隙 '+n,106)+tag(286,136,'物高 '+(total-n),106,lilac),
        '架高 '+total+' − 空隙 '+n+' = 物高 '+(total-n)+' 厘米。'];
    }],
    control:(title,q)=>['纸面风扇模型。规则为读数高于目标就开，否则停。拖动查看每次更新，比较复测参与和只显示。',[R('轮次',1,5,2,'次'),C('控制',['复测决定','手动保持']),C('输入',['常规','第三次缺测','第三次为零'],q===3?1:0)],([n,k,h])=>{
      const readings=[29,27,h===1?null:h===2?0:26,25,27],val=readings[n-1],on=val!==null&&(k||val>26),states=readings.slice(0,n).map(t=>t===null?'核查':k||t>26?'开':'停');
      return [board()+tag(180,20,title+' · 目标 26℃',241,navy,paper)+repeat(5,i=>tap(0,i+1,
        tag(37+71*i,68,readings[i]===null?'缺测':readings[i]+'℃',66,n===i+1?gold:paper)+tag(37+71*i,104,states[i]||'待查',66,states[i]==='开'?mint:ice)))+
        words(180,146,val===null?'缺测 · 暂停并核查':k?'手动开 · 读数仅显示':on?'读数高于目标 · 开':'读数不高于目标 · 停',330)+track(0,n-1,4),
        '第 '+n+' 次，'+(val===null?'没有记录。':'收到 '+val+'℃。')+'当前为「'+states.at(-1)+'」。'+(k?'人工固定开机，缺测除外。':'逐次用新读数判断。')];
    }],
    code:(title,q)=>['上方是原始符号，下方为收到的一组。选择改动，查看约定的读法和独立计数。',[C('收到',['照抄','少一黑格','交换两格']),C('约定',['黑为甲','黑为乙'])],([n,k])=>{
      const seq=[[1,0,1,0],[0,0,1,0],[0,1,1,0]][n],total=seq.filter(Boolean).length;
      return [board()+tag(180,21,title,232,navy,paper)+repeat(2,j=>tag(56,68+j*57,j?'接收':'原始',83)+
        repeat(4,i=>rect(109+i*59,47+j*57,44,43,(j?seq[i]:1-i%2)?ink:paper,5,slate)))+
        status(q?'黑格数 '+total+' · '+(total===2?'计数相符':'计数有差异'):'译读 '+seq.map(v=>v^k?'甲':'乙').join('、'),total===2),
        '约定下读成 '+seq.map(v=>v^k?'甲':'乙').join('、')+'。原有2个黑格，收到 '+total+' 个。'];
    }],
    cycle:()=>['五站构成一条环线。选站后从下一站开始计步，切换行进方向，看何时回到出发站。',[C('起点',['湖','塔','街','桥','山']),R('步数',0,6,2,'步'),C('方向',['顺行','逆行'])],([n,k,h])=>{
      const names=['湖','塔','街','桥','山'],end=(n+(h?-k:k)+10)%5;
      return [board()+dot(115,82,59,'none',teal,3)+repeat(5,i=>{
        const a=i*Math.PI*.4,x=115+75*Math.sin(a),y=82-57*Math.cos(a);
        return tap(0,i,dot(x,y,19,i===end?gold:paper,i===n?purple:slate,2)+words(x,y+5,names[i],31));
      })+tag(272,59,'出发 · '+names[n],126)+tag(272,109,'到达 · '+names[end],126,warm)+track(1,k,6),
        names[n]+'站出发，'+(h?'逆行':'顺行')+k+' 步，到'+names[end]+'站。'];
    }],
    counter:()=>['计数从1起，每轮先判断再输出，输出后加1。改变边界规则，看看最后一次检查会发生什么。',[R('检查轮次',1,6,3,'轮'),C('条件',['小于 5','不超过 5'])],([n,k])=>{
      const limit=4+k,round=Math.min(n,limit+1);
      return [board()+tag(180,25,k?'计数 ≤ 5':'计数 ＜ 5',189,navy,paper)+repeat(6,i=>tap(0,i+1,tag(35+58*i,78,i+1,52,i+1===round?gold:paper)+
        tag(35+58*i,116,i>=round?'—':i<limit?'输出':'停',52,i<limit&&i<round?mint:ice)))+track(0,n-1,5),
        '检查到 '+round+'。'+(round>limit?'条件不成立，循环已经停止。':'本轮输出 '+round+'，下一次检查 '+(round+1)+'。')];
    }],
    branch:(title,q)=>['先读判断条件再改输入。黄色标出选中的出口。数字与分区仅用于课堂推演。',q?[C('土壤',['干','适中','湿'],1),C('其次',['预报有雨','无雨'])]:[R('人数',9,15,12,'人'),C('规则',['至少12人','超过12人'])],([n,k])=>{
      const go=q?n===0||n===1&&k:k?n>12:n>=12,lab=q?['补水','不补水']:['大桌','小桌'];
      return [board()+tag(180,20,title,230,navy,paper)+path('M180 42L279 81L180 120L81 81Z',lilac,purple)+words(180,86,q?['干','适中 · 看预报','湿'][n]:n+(k?' ＞ 12？':' ≥ 12？'),162)+
        repeat(2,i=>arrow(i?254:106,92,i?280:80,127,(i===0)==go?jade:grid,3)+tag(i?280:80,147,lab[i],106,(i===0)==go?gold:paper)),
        q?'干则补水，湿则不补。适中时无雨才补。预报'+(k?'无雨。':'有雨。')+'当前'+lab[go?0:1]+'。':'当前 '+n+' 人，按'+(k?'超过':'至少')+'12人选择'+lab[go?0:1]+'。'];
    }],
    sum:(t,q)=>['依次展开记录。比较当前一个数与到目前为止的合计，改变分组再核查。',[R('展开',1,5,3,'组'),C('观察',['本组','累计'])],([n,k])=>{
      const values=q?[6,4,8,5,9]:[3,5,7,9,11],s=values.slice(0,n).reduce((a,b)=>a+b);
      return [board()+tag(180,22,t+' · '+(k?'累计 '+s:'本组 '+values[n-1]),251,navy,paper)+repeat(5,i=>tap(0,i+1,
        rect(31+64*i,146-7*values[i],43,7*values[i],i===n-1||k&&i<n?teal:grid,3)+words(52+64*i,136-7*values[i],values[i],42)))+track(0,n-1,4),
        '第 '+n+' 组为 '+values[n-1]+'，合计 '+values.slice(0,n).join(' ＋ ')+' = '+s+'。当前突出'+(k?'所有已计组。':'本组。')];
    }],
    words:()=>['比较分词表和词云。调节出现次数，改变一种切分方法，看字号与数值如何一起变。',[R('校园出现',1,6,4,'次'),C('处理',['保留校园','拆成校与园'])],([n,k])=>{
      const data=k?[['校',n],['园',n],['操场',3]]:[['校园',n],['操场',3]];
      return [board()+repeat(data.length,i=>tag(72,33+i*52,data[i][0]+' × '+data[i][1],115)+
        words(242,44+i*52,data[i][0],147,i?purple:teal,12+4*data[i][1]))+track(0,n-1,5),
        '以出现次数决定字号。当前共 '+data.reduce((s,a)=>s+a[1],0)+' 个词次，'+data.length+' 种词。'];
    }],
    forecast:(t,q)=>['用前三条同条件记录作估计，再展开第四条核验。数字都是练习示例。',[C('第四次',['相似条件','条件变化']),C('显示',['仅预测','展开实况'])],([n,k])=>{
      const data=q?[14,16,15,n?6:15]:[2,4,6,n?10:8],estimate=q?15:8;
      return [board()+tag(180,22,t,212,navy,paper)+repeat(4,i=>tag(48+88*i,70,'第'+(i+1)+'次',78)+tag(48+88*i,114,i===3&&!k?'？':data[i],78,i===3?warm:mint))+
        status('估计 '+estimate+' · '+(n?'末次条件改变':'条件相近'),!n),
        (q?'前三次数量平均为15。':'前三次的时刻都相隔2格。')+(k?'实况与估计相差 '+Math.abs(data[3]-estimate)+' 格。':'等待第四次记录。')];
    }],
    cash:()=>['每份苹果8元、香蕉5元。先手算预期，再比较两个模拟程序，其中一版会漏算香蕉。',[R('苹果',0,4,1,'份'),R('香蕉',0,4,2,'份'),C('程序',['甲','乙'])],([n,k,h])=>{
      const expected=8*n+5*k,actual=8*n+(h?0:5*k);
      return [split('手算预期','程序输出')+tag(91,73,'8 × '+n+' ＋ 5 × '+k,152,mint)+tag(268,73,'程序'+(h?'乙':'甲'),142,lilac)+
        words(91,124,expected+' 元',140)+words(268,124,actual+' 元',140)+status(expected===actual?'此次相符':'结果不同',expected===actual),
        '预期 '+expected+'，实际 '+actual+'。'+(k===0?'香蕉为零时不能检出是否漏算。':'再让其中一项单独取零比较。')];
    }],
    packing:()=>['每箱最多8本。红书和蓝书可以混装或分别装，改变数量后比较箱数。',[R('红书',1,12,5,'本'),R('蓝书',1,12,3,'本'),C('要求',['混装','分装'])],([n,k,h])=>{
      const gap=h?(8-n%8)%8:0,count=Math.ceil((n+k+gap)/8);
      return [board()+repeat(count,i=>frame(17+i*85,35,70,110)+repeat(8,j=>{
        const v=i*8+j;
        return rect(27+i*85,44+j*12,51,9,v<n?orange:v<n+gap||v>=n+gap+k?ice:skyline,2);
      }))+status((h?'分装':'混装')+'共需 '+count+' 箱',true),
        '共 '+(n+k)+' 本，'+(h?'两种分别取整。':'可以共用剩余空间。')+'还空 '+(8*count-n-k)+' 格。'];
    }],
    counterexample:()=>['来检验一句示例断言“两个不同的正整数相加一定是奇数”。改变两数，再检查是否符合前提。',[R('甲',1,7,1),R('乙',1,7,2)],([n,k])=>{
      return [board()+repeat(2,i=>repeat(i?k:n,j=>dot(37+j*46,43+i*54,15,i?teal:purple)))+
        tag(180,143,n+' ＋ '+k+' = '+(n+k),175,navy,paper)+status(n===k?'两数相同 · 不合前提':(n+k)%2?'此例符合':'找到反例',n!==k),
        '和是'+((n+k)%2?'奇数。':'偶数。')+(n===k?'但两数相同，不能用作反例。':'两个输入满足不同正整数条件。')];
    }],
    grid:()=>['把两个细位置投影到粗网格。移动蓝点或缩小格宽，观察何时会得到同一个列号。',[R('蓝点列号',1,12,4,'列'),C('格宽',['四列','两列','一列'])],([n,k])=>{
      const w=[4,2,1][k],a=Math.ceil(3/w),b=Math.ceil(n/w);
      return [board()+repeat(12/w,i=>rect(12+i*28*w,13,w*28,134,i+1===a||i+1===b?mint:paper,1,slate))+repeat(12,i=>line(26+i*28,28,26+i*28,134,grid,.8,'2 5'))+
        dot(82,50,10,orange)+dot(26+(n-1)*28,94,10,blue)+tag(180,129,'橙列 '+a+' · 蓝列 '+b,205)+track(0,n-1,11,26,308),
        '细列 3 与 '+n+'，每 '+w+' 列合并后'+(a===b?'拥有同一个粗列号。':'仍有不同列号。')];
    }]
  });

  // Small data sets for tracing results by hand. The diagrams represent
  // simplified model records, never a live classifier or AI service.
  const ai=[
    [48,'graph','制作','展出','小组甲','纸船','作品展','每条边对应原句中的一项事实。更换方向或关系后，要回查原句，不能据同一对名称自行添边。'],
    [198,'graph','指导','创作','教师甲','绘画组','作品乙','只在本例明确约定的两种关系依次衔接时，才登记推论“教师指导的小组创作了该作品”。'],
    [58,'compare','规则与模型','规则命中','模型命中',0,'要在同一批未参与开发的样例上按相同指标比较，不能用训练成绩代替新样例成绩。'],
    [61,'compare','人工复核','原来用时','辅助后用时',1,'记录总用时要包括机器给出结果后的人工复核。还要对照错误和漏项，不能只比速度。'],
    [63,'compare','分组错例','甲组错例','乙组错例',2,'比较差错率要把分母写清。看到差异后还需查样本和原因，保留人工复核与申诉渠道。'],
    [72,'compare','入口方案','甲等待','乙等待',3,'两方案应使用同一批需求并统一等待统计口径。还要检查个别长时间等待，平均数并不说明全部体验。'],
    [174,'compare','匿名对话','甲判断为人','乙判断为人',4,'统计反映给定文字交流条件下参与者的判断，不能证明答者拥有人的全部能力或真实体验。'],
    [59,'labels','新纽扣卡',0,'已知类别只包含方和圆。新样本必须独立于训练；三角形即使得到输出，也不代表原有类别足够。'],
    [189,'labels','给图卡贴标签',1,'输入特征来自样本，目标类别要经过核实。同样图片出现冲突标签时应先回查。'],
    [190,'labels','按什么分更清楚',2,'比较分支后各组的类别组成。纯度高只说明在当前样本上分得清，新样例仍需检验。'],
    [192,'labels','有没有已知目标',3,'带有要预测的已核结果才可构成相应的有监督训练记录。只有输入特征不能代替已知结果。'],
    [67,'tree','叶片决策','每一个问题只影响沿该分支走到的样本。两种实际类别落到同一个末端时，应查是否缺少区分特征。'],
    [191,'cluster','按位置还是颜色','无标签分组取决于使用的特征和分组数。这里给出一种分段规则，并非唯一自然分类。'],
    [60,'rank','校园路线推荐','算法只按提供的信息排序。加入天气等约束后重新排序，可以发现仅看距离遗漏的条件。'],
    [62,'factor','控制一个条件','样本覆盖、学习方法与算力是不同条件。加快运行不等于预测更准，比较时固定其他条件。'],
    [173,'method','安排活动','枚举时段','按规则推理','样本预测','查看产生决定的过程。列出候选后检查冲突属于搜索，应用明确条件与由样本学习也不同。'],
    [175,'method','小车选择方向','按规则转向','从样例学习','试走再反馈','即使最终行动一样，也要看是人工写入规则、利用样本学习，还是根据结果反馈调整策略。'],
    [176,'history','任务与年代','1950年有关机器表现的讨论与1956年达特茅斯夏季研究聚会各有不同意义。后来的成果仍需结合任务理解。'],
    [177,'method','插画来源','按编号取图','按描述生成','来源待查','追踪检索编号或生成记录。图像看起来新颖并不直接证明是生成的。'],
    [178,'modal','为短片做字幕','实际给出的文字、画面、声音决定了可查范围。工具支持多种模态不代表本次全部输入已经提供。'],
    [179,'request','校历改写','把受众、已核事实和输出格式逐项列清，再核对实际生成结果。指令写得完整不保证每项都执行正确。'],
    [180,'image','风格与内容',0,'内容对照位置和结构，风格对照色块与纹理。两项分别核对才能发现只满足其中一项的结果。'],
    [181,'image','生成过程日志',1,'判别反馈用于对抗式训练，逐步去噪对应这里的扩散生成示意。只看成图很难确定具体过程。'],
    [182,'image','图文对齐',2,'比较描述与图像中可见特征的一致程度。匹配分支持检索排序，并不证明事件真实发生或图像是新生成的。'],
    [183,'method','无声合成记录','给定参数','录音拼接','按条件生成','观察过程记录能区分参数合成、连接已有片段和模型生成。不能仅凭成品判断实现方式。'],
    [184,'image','跨帧检查',3,'只比首尾可能漏掉途中跳动。连续核查物体的形状、标志和相邻位置。'],
    [185,'image','去噪与候选',4,'相同描述可以产生不同候选。逐步去噪形成清晰图形，不等于从模糊条件恢复唯一原件。'],
    [193,'token','词元与语境','编号在本例词表中固定。周围词语变化时，当前语义可以不同，编号之间的距离不能替代语义证据。'],
    [194,'merge','相邻单位合并','每轮只数同一条记录里的相邻单位。合并后旧的边界发生改变，下一轮必须按新序列重新统计。'],
    [195,'segment','整句得分','先确保切分能按原顺序覆盖全文，再依本例规则求和。更换词表或权重，优选方案可能变化。'],
    [196,'pixel','图像输入与类别表',0,'灰度图按每格一个数展开。输出位置由预先约定的类别顺序解释，不是把最大分数读成数字。'],
    [197,'pixel','局部到整体',1,'局部线条可以逐层组合为更复杂的特征。层数本身不说明模型是否完成了有效组合。'],
    [199,'game','棋盘复盘',0,'从先手开始交替把棋子放入空位。只知道落过哪些位置，还不能还原每一格属于谁。'],
    [200,'game','反馈回到哪一步',1,'把赛果按给定规则记入当时局面的实际选择，不能把另一个局面中的同名动作一同更新。'],
    [201,'game','探索与调用',2,'训练可以尝试其他合法选择。比较固定策略时应统一起点并说明是否仍允许探索。'],
    [202,'reward','算清两条路线的回报','当原地重复也能获得高分，策略可能偏离运送目标。修改规则后用完全相同的两条路线复验。']
  ];
  const piece=(x,y,i,c)=>i===0?dot(x,y,14,c,navy,1.5):i===1?rect(x-13,y-13,26,26,c,3,navy,1.5):place(x,y,path('M0 -15L16 12H-16Z',c,navy,1.5));
  register(ai,{
    graph:(r,t,a,b,c)=>['原记录为「'+a+r+b+'，'+b+t+c+'」。改变关系或方向，核对改后的箭头能否回指原记录。',[C('第一条',['正向','反向']),C('第二条',[t,'借用'])],([n,k])=>{
      return [board()+repeat(3,i=>tile(57+i*123,93,['person','file','scene'][i],[a,b,c][i],97))+
        arrow(n?129:107,78,n?107:129,78,n?red:jade)+arrow(230,78,252,78,k?red:jade)+tag(116,28,r,87,n?warm:mint)+tag(243,28,k?'借用':t,87,k?warm:mint)+status(!n&&!k?'两边均对应原句':'改动后缺少原句依据',!n&&!k),
        (n?b+r+a:a+r+b)+'。'+b+(k?'借用':t)+c+'。'];
    }],
    compare:(title,a,b,q)=>['按课堂练习表比较。改变第二行的记录或样本条件，再看计数和比例是否指向同一结论。例数不代表实测结果。',[R('乙记录',1,8,5,'格'),C('条件',q===2?['乙共10条','乙共20条']:['同批次','不同批次'])],([n,k])=>{
      const total=q===2?20:10,totalB=q===2&&k?20:10,rate=q===0||q===2||q===4;
      const values=[6,n],size=[total,totalB],units=rate?'%':'分',result=values.map((v,i)=>rate?100*v/size[i]:v);
      return [board()+tag(180,22,title,218,navy,paper)+repeat(2,i=>{const y=61+i*60;return tag(59,y,i?b:a,103)+rect(116,y-13,143,25,grid)+rect(116,y-13,143*result[i]/(rate?100:10),25,i?purple:teal)+
        words(306,y+5,result[i]+units,77)+words(190,y+30,rate?values[i]+' / '+size[i]+' 条':i&&k?'另一批':'同批示例',144,slate,12)})+track(0,n-1,7),
        '甲 '+result[0]+units+'，乙 '+result[1]+units+'。'+(q===2?'甲共20条，乙共'+totalB+'条。':k?'两批条件不同，不能只凭数值作比较。':'此处使用同一组条件。')];
    }],
    labels:(title,q)=>['点选用形状或颜色分栏。图形是输入，下面的字是供核对的类别记录。再换一张从未出现过的新卡。',[C('分组',['看形状','看颜色']),C('类别',['已核对','隐藏标签','一处冲突'],q===3?1:0),C('新卡',['圆形','三角形'],q===0?1:0)],([n,k,h])=>{
      const data=[[0,0],[0,1],[1,0],[1,1]];
      const art=board()+repeat(2,g=>{
        const x=91+178*g;
        return frame(x-82,5,164,114)+words(x,26,n?g?'橙色组':'青色组':g?'方形组':'圆形组',144,navy,14)+
          data.filter(r=>r[n]===g).map(([a,b],i)=>{const bad=k===2&&a===0&&b===1;
            return piece(x-35+70*i,58,a,b?orange:teal)+tag(x-35+70*i,97,k===1?'未知':bad||a?'方':'圆',61,bad?peach:ice);
          }).join('');
      })+piece(55,159,h?2:0,teal)+tag(216,161,h?'新卡 · 原表没有三角类':'新卡 · 圆形',214);
      return [art,title+'。'+(k===1?'当前只显示输入。':k===2?'检查圆形卡和它的类别记录是否冲突。':n?'同一个颜色组内有不同类别。':'按形状分时，组内类别相同。')+(h?'新卡在已知类别范围外。':'新卡的形状属于现有类别。')];
    }],
    tree:()=>['按叶缘和叶尖两个特征沿树向下走。三类为课堂标签，不代表真实植物分类。',[C('叶缘',['有锯齿','平滑']),C('叶尖',['尖','圆']),C('已核类别',['甲','乙','丙'])],([n,k,h])=>{
      const v=n?1+k:0,labels=['甲','乙','丙'];
      return [board()+tag(180,22,'叶缘有锯齿吗',179,navy,paper)+arrow(146,39,64,95,n?grid:jade,3)+arrow(218,39,255,60,n?jade:grid,3)+
        tag(260,78,'再看叶尖',124,n?mint:paper)+repeat(2,i=>arrow(260,95,179+i*117,111,v===i+1?jade:grid,3))+
        repeat(3,i=>tag(62+i*117,129,labels[i],93,v===i?gold:paper))+status('输出 '+labels[v]+' · 已核 '+labels[h],v===h),
        n?'平滑，继续检查叶尖，得到'+labels[v]+'。':'有锯齿，直接到甲。当前叶尖'+(k?'圆':'尖')+'，这个条件不再影响结果。'];
    }],
    cluster:()=>['六张无标签卡按横向位置或色阶分组。示例用等宽区间划分，色阶从浅到深分六级。',[C('依据',['位置','色阶']),C('组数',['两组','三组'])],([n,k])=>{
      const levels=[2,5,0,4,1,3],groups=levels.map((v,i)=>Math.floor((n?v:i)*(k+2)/6));
      return [board()+repeat(6,i=>{
        const x=34+58*i,g=groups[i];
        return dot(x,51,19,['#dfeef7','#b1d8f5','#97bfe3','#679ccc','#4174ad','#1c426a'][levels[i]],navy)+words(x,91,'级 '+(1+levels[i]),51,slate,12)+line(x,98,x,122,[teal,purple,orange][g],3)+tag(x,143,'组 '+(g+1),53,[mint,lilac,warm][g]);
      })+words(180,188,'没有预填类别 · 按'+(n?'色阶':'位置')+'分 '+(k+2)+' 组',320),
        '从左到右组号为 '+groups.map(v=>v+1).join('、')+'。试着固定组数，改用另一种特征。'];
    }],
    rank:()=>['两条路线通往同一展厅，短路露天，长路有遮盖。选择排序依据再换天气，观察首选是否改变。',[C('排序',['只看距离','雨天先看遮盖']),C('天气',['晴天','下雨'])],([n,k])=>{
      const long=n&&k;
      return [board(k?grid:ice)+(k?repeat(15,i=>line(19+i*22,16,14+i*22,30,blue,2)):dot(307,26,15,gold))+
        line(42,77,318,77,long?slate:jade,7)+path('M42 77V134H318V77','none',long?jade:slate,7)+dot(42,77,12,gold,navy)+dot(318,77,12,orange,navy)+
        tag(180,60,'短路 · 露天 60 米',178,long?paper:mint)+tag(180,116,'长路 · 有棚 80 米',180,long?mint:paper)+status(long?'推荐有棚路线':'推荐较短路线',true),
        '天气为'+(k?'雨天。':'晴天。')+(n?'仅在下雨时优先选择有遮盖的路线。':'本次排序不考虑天气。')];
    }],
    factor:()=>['同一基线下只改变一项。时间和命中数是虚构实验日志，展示怎样区分运行效率和识别效果。',[C('改动',['扩大样本','改变方法','提高算力']),C('测试',['原场景','新场景'])],([n,k])=>{
      const next=[[9,7,14],[9,5,12],[8,4,5]][n];
      return [split('基线','改变一项')+repeat(2,i=>tag(91+178*i,69,'时间 '+(i?next[2]:10)+' 格',140,mint)+tag(91+178*i,115,'命中 '+(i?next[k]:k?4:8)+' / 10',140,lilac))+
        status(k?'新场景的测试卡':'原场景的测试卡',true),
        '本次耗时变化 '+(next[2]-10)+' 格，命中数变化 '+(next[k]-(k?4:8))+' 张。'];
    }],
    method:(title,a,b,c)=>['切换三份处理日志，沿箭头观察决定或内容从哪里来。遮住过程，只看最后结果，再比较能判断多少。',[C('日志',[a,b,c]),C('证据',['展开过程','仅看结果'])],([n,k])=>{
      const actions={
        '安排活动':['逐个排除冲突','已预约才能用','依据往例估计'],
        '小车选择方向':['满足条件转向','学习示例行动','按回报调分'],
        '插画来源':['调出原始条目','生成新候选','没有过程记录'],
        '无声合成记录':['按参数合成','连接旧片段','模型给出新样例']
      }[title];
      const end=['安排活动','小车选择方向'].includes(title)?'作出选择':title==='插画来源'?'看到插图':'收到播报';
      return [board()+tag(180,20,title,214,navy,paper)+repeat(2,i=>arrow(102+i*118,79,130+i*118,79,k?grid:teal))+
        repeat(3,i=>tile(61+i*119,84,i===2?'pc':k?'lens':['page','service'][i],k&&i<2?'未展开':[[a,b,c][n],actions[n],end][i],109,i===2?mint:paper))+
        status(k?'只能看到结果':actions[n],!k),
        '当前日志为'+(n+1)+'号。'+(k?'只知道最后结果，证据不足以确定处理过程。':actions[n]+'。')];
    }],
    history:()=>['移动时间标记，再切换问题。区分提出交流测试的思路和学科形成的标志。',[R('年份',1950,1956,1950,'年'),C('查找',['交流表现','研究聚会'])],([n,k])=>{
      const y=k?1956:1950;
      return [board()+repeat(2,i=>tap(0,i?1956:1950,tile(91+i*178,62,i?'service':'person',i?'达特茅斯聚会':'图灵讨论',152,(i?1956:1950)===n?mint:paper)))+
        tag(180,137,n+' 年 · '+(n===y?'与所查节点一致':'相差 '+Math.abs(n-y)+' 年'),226,lilac)+track(0,n-1950,6),
        '当前 '+n+' 年。所查节点在 '+y+' 年。时间轴空白仅表示没有列出其他事项。'];
    }],
    modal:()=>['给同一段短片选取输入，检查哪些字幕线索有材料可查。图标均为示意，不打开真实录音或镜头。',[C('画面',['提供','未提供']),C('音轨',['提供','未提供'])],([n,k])=>{
      return [split('画面证据','声音证据')+repeat(2,i=>icon(i?'sensor':'scene',91+178*i,79,1,i?k?grid:teal:n?grid:teal)+tag(91+178*i,126,(i?k:n)?'未提供':i?'可核声音事件':'可核人物动作',158,(i?k:n)?warm:mint))+
        status('已有 '+(2-n-k)+' 种输入',!n&&!k),
        (n?'看不到人物动作。':'可以查看人物动作。')+(k?'不能核实声音事件。':'可另查声音发生时刻。')];
    }],
    request:()=>['校历记载周五在东厅举行活动。切换给工具的要求与返回草稿，核查事实有没有改变。',[C('要求',['只说写通知','注明对象和时间地点']),C('草稿',['周五东厅','周五西厅','只写欢迎'])],([n,k])=>{
      return [split('原始校历','返回草稿')+repeat(2,i=>tag(91+i*178,69,i&&k===2?'无日期':'周五',145,mint)+tag(91+i*178,116,i?['东厅','西厅','无地点'][k]:'东厅',145,i&&k?warm:mint))+
        status(k?'需要修改':'时间地点相符',!k),
        (n?'要求已写明受众与要素。':'当前要求比较笼统。')+(k===1?'地点变了。':k===2?'缺少两个要素。':'日期和地点与原始校历一致。')];
    }],
    image:q=>['蓝色小船应在桥右侧，参考纹样为条纹。切换候选并拖动过程，比较位置、纹理和相邻画面。所有画面均为手绘示意。',[C('候选',['甲','乙']),R('过程',0,5,q===3?2:4,'格')],([n,k])=>{
      const noise=q===1&&!n||q===4,location=q===3?72+k*40+(n&&k===2?87:0):q===4?255+n*39:q===1&&n?82+38*k:n?79:274,striped=q===0?!n:q===3?!(n&&k===2):true;
      const scene=board(ice)+rect(0,104,360,52,sky,0)+path('M118 113V76Q179 21 242 76V113H225Q180 60 135 113Z',slate)+
        place(location,111,path('M-39 -7H39L25 12H-25Z',blue,navy)+path('M0 -10V-51L-30 -10Z',paper,navy)+
          (striped?repeat(q===0?Math.floor(k/2)+1:3,i=>line(-6-6*i,-13,-6-6*i,-37+7*i,teal,3)):''));
      const overlay=noise?repeat((5-k)*21,i=>rect((i*37)%350,(i*59)%139,9,9,i%2?navy:teal,1)):q===1?tag(77,137,'第 '+k+' 轮反馈',144,lilac):q===2?rect(k*60,42,60,101,'none',3,green,3):'';
      return [scene+overlay+tag(180,21,q===1?n?'判别反馈记录':'逐步去噪记录':q===3?'第 '+(k+1)+' 帧':q===2?'移动绿框 · 核查蓝船在桥右':'对照位置与纹理',219)+track(1,k,5),
        q===1?(n?'依据简化的判别反馈调整候选，位置向右移动。':'当前示意连续去噪。')+'第 '+k+' 步。':q===3?'船心横坐标 '+location+'，条纹'+(striped?'保留。':'暂时消失。'):q===4?'同一描述候选'+(n?'乙':'甲')+'。噪点示意数量 '+((5-k)*21)+'。':q===2?'绿框覆盖画幅第 '+(k+1)+' 区，'+(Math.floor(location/60)===k?'这里有船的中心。':'船心在别处。')+'描述提到的右侧'+(location>180?'与画面相符。':'与画面不符。'):'第 '+k+' 格。船靠'+(location<180?'左':'右')+'，'+(striped?'有条纹。':'无条纹。')];
    }],
    token:()=>['课堂词表把“桥”登记为第17号。改变所在句子，观察词元编号与关联词。编号是教学例数。',[C('语境',['走过木桥','架起友谊之桥']),C('查看',['编号','上下文'])],([n,k])=>{
      const names=n?['友谊','之','桥']:['走过','木','桥'];
      return [board()+repeat(3,i=>tag(62+i*118,54,names[i],107,i===2?gold:paper))+arrow(298,71,298,108)+tag(298,128,'17',96,lilac)+
        (k?tag(119,128,n?'联系与沟通':'跨越的实物',201,mint)+arrow(243,127,223,127):'')+status(k?'同一词元有不同语境':'当前只读词表编号',true),
        '「'+names.join('')+'」中的桥仍是17号。'+(k?'关联词提示'+(n?'沟通关系。':'具体桥梁。'):'编号本身不能说明含义。')];
    }],
    merge:()=>['每条卡片单独分词。示例每轮把最常见的一对合并，再查看哪些单位现在成了邻居。',[R('合并轮次',0,2,0,'轮'),C('查看',['全部相邻对','突出最高频'])],([n,k])=>{
      const data=[['春','江','水'],['春','江','水'],['春','江','岸']].map(a=>n===0?a:n===2&&a[2]==='水'?['春江水']:['春江',a[2]]);
      const counts={};for(const row of data)for(let i=1;i<row.length;i++){const t=row[i-1]+'＋'+row[i];counts[t]=(counts[t]||0)+1}
      const freq=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
      return [board()+repeat(3,i=>data[i].map((v,j)=>tag(40+j*62,30+i*48,v,57,v.length>1?mint:paper)).join(''))+
        freq.map(([word,count],i)=>tag(269,30+i*48,word+' × '+count,157,k&&i===0?gold:lilac)).join('')+track(0,n,2),
        '第 '+n+' 轮后，'+(k?'最高频为 '+freq[0][0]+'，出现 '+freq[0][1]+' 次。':'有 '+freq.length+' 种相邻对。')];
    }],
    segment:()=>['示例词表“山”2分、“花园”4分、“山花”3分。改变“园”的分值或将它移出词表。整句按分数相加。',[R('园的得分',1,5,2,'分'),C('词表',['收录园','不收录园'])],([n,k])=>{
      const total=3+n;
      return [board()+repeat(2,i=>tag(92,44+69*i,i?'山花 / 园':'山 / 花园',150,mint)+arrow(171,44+69*i,212,44+69*i)+tag(278,44+69*i,i?k?'缺词':total+' 分':'6 分',125,i&&k?warm:lilac))+
        track(0,n-1,4),'甲共6分，乙'+(k?'缺词不能采用。':'共 '+total+' 分。')+(k||total<6?'本次取甲。':total===6?'两者同分。':'本次取乙。')];
    }],
    pixel:q=>['观察4×5格图。切换查看层，比较输入格数、特征组合与输出类别表。分值为独立示例，并未训练真实模型。',[C('观察',['输入','特征','输出'],q),C('类别表',['2、5、9','9、2、5'])],([n,k])=>{
      const bitmap='11111100001111100001',names=k?[9,2,5]:[2,5,9],score=[18,72,10];
      return [board()+repeat(20,i=>rect(13+27*(i%5),31+27*Math.floor(i/5),24,24,bitmap[i]==='1'?n===1?(i<5?orange:teal):navy:paper,3))+
        arrow(152,83,187,83)+repeat(3,i=>tag(268,36+i*48,n===2?names[i]+' · '+score[i]+' 分':n===1?['横段','短竖段','局部组合'][i]:['4 行','5 列','20 格'][i],145,n===2&&i===1?gold:paper))+
        status(n===2?'最大值在第二栏 · '+names[1]:'当前输出表 '+names.join('、'),true),
        n===0?'单通道输入展开后有20个数。':n===1?'局部线段是组合特征的线索。':'按此处的类别顺序，第二栏对应 '+names[1]+'。'];
    }],
    game:q=>['纸上三行三列，格号从左至右逐行编号。甲先手，轮流落子。选择一步并观察当前局面对应的下一步。',[R('回放',0,4,2,'步'),C('尝试',['中心5','右上3','左上1']),C('策略',['沿用高分','训练试探'])],([n,k,h])=>{
      const moves=[1,9,4,2].slice(0,n),choice=[5,3,1][k],valid=!moves.includes(choice),scores=n===2?[3,1,0]:[1,4,2],best=n===2?5:3;
      const art=board()+repeat(9,i=>{
        const pos=moves.indexOf(i+1),x=36+48*(i%3),y=32+48*Math.floor(i/3);
        return rect(x-21,y-21,42,42,i+1===choice?gold:paper,6,grid)+words(x,y+5,pos>=0?pos%2?'乙':'甲':i+1,33,pos>=0?navy:slate);
      })+tag(258,34,'轮到'+(n%2?'乙':'甲'),162,mint)+tag(258,82,valid?'该格可用':'该格已占',162,valid?mint:warm)+
        tag(258,128,q===0?'回放 '+n+' 步':'本局首选 '+best,160,lilac)+track(0,n,4);
      return [art,'落子记录 '+(moves.join('、')||'空')+'。'+(!valid?'所选格已占用。':q===0?'可在 '+choice+' 格继续。':q===1?'若在'+choice+'格落子并获胜，本局该步按例加1，从 '+scores[k]+' 到 '+(scores[k]+1)+'。':h?'训练时允许尝试其他空格，当前试选 '+choice+'。':'当前高分选择为 '+best+' 格。')+(q!==2&&h?'此处切到训练试探。':'')];
    }],
    reward:()=>['两条路线都用五步。运送路线最后一步到达得5分，另一条一直碰同一个标记。改变重复奖励，比较总回报。',[R('重复得分',0,3,2,'分'),C('规则',['每次均记','只记首次'])],([n,k])=>{
      const a=5,b=n*(k?1:5);
      return [board()+repeat(2,i=>tag(53,45+68*i,i?'重复':'运送',85)+repeat(5,j=>tag(124+j*47,45+i*68,i?k&&j?0:n:j===4?5:0,42,i?warm:mint)))+
        tag(180,148,'运送 '+a+' 分 · 重复 '+b+' 分',271,lilac)+track(0,n,3),
        '重复路线 '+b+' 分，'+(b>a?'超过完成目标的路线。':b===a?'和送达路线同分。':'低于完成目标的路线。')];
    }]
  });

  return labs;
})();
