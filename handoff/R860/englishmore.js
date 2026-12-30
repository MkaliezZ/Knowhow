// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const englishMoreLabs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('englishmore860');
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e8f1f1')=>b(0,0,360,200,c,0);
  const rail=(n,i,lo,hi,y=175,x=37,w=286)=>{
    const step=w/(hi-lo),ticks=Math.min(10,hi-lo);
    return l(x,y,x+w,y,'#bacdca',5)+r(ticks+1,j=>d(x+w*j/ticks,y,3,teal))+grip(x+step*(n-lo),y,i,step)+t(x-23,y+4,lo,ink,12)+t(x+w+23,y+4,hi,ink,12);
  };
  const tab=(x,y,w,s,on=false,c=gold)=>b(x-w/2,y-15,w,30,on?c:paper,7,on?ink:'#aacdc5')+fit(x,y+5,s,w-10,ink,14);
  const tabs=(i,n,a,y=176)=>a.map((s,j)=>tap(i,j,tab(12+(j+.5)*336/a.length,y,336/a.length-5,s,j===n))).join('');
  const add=(bank,i,ask,controls,view)=>{
    const [id,title]=bank[i];
    if(labs[id])throw Error('Duplicate English lesson '+id);
    lab(id,title,'read860-'+(bank===amount?'unit':bank===list?'sort':bank===picture?'picture':'event')+'-'+i,ask,controls,'核对英文线索',(v,k)=>view(...v,k));
  };
  const amount=[
    ["english.pep-three-lower-distinct-price-label","看英文水果摊标记区分价格数字和水果个数"], // 0
    ["english.pep-eight-lower-distinct-geographic-units","核查英文地理竞答中的数量、单位和参照面"], // 1
    ["english.report-a-site-measurement-and-relative-width-in-english","用英语区分遗址实测尺寸与宽度差"], // 2
    ["english.read-celsius-and-fahrenheit-labels-in-english","用英文读温度时正确保留摄氏或华氏单位"], // 3
    ["english.height-weight-labels","给英文身高体重表匹配单位"], // 4
    ["english.match-quoted-unit-prices-to-quantities-in-a-checkout-dialogue","在英文结账对话中把单价、单位和数量对齐"], // 5
    ["english.jieli4-review2-match-each-game-question-to-the-kind-of-answer-it-needs","看游戏问句决定先查价格、地点还是物主"], // 6
    ["english.fltrp54-six-lower-report-a-price-after-a-purchase","用 cost 询问和报告过去买东西的价钱"], // 7
    ["english.age-question-versus-count-question","在年龄和物品数量之间选对英语问法"], // 8
    ["english.beijing-three-upper-check-a-birthday-guess-with-candle-pairs","用一岁一支的约定核对英语年龄猜测"], // 9
    ["english.beijing-three-upper-keep-the-age-of-one-duck-apart-from-the-flock-count","在英语农场卡上分清天数和只数"], // 10
    ["english.pep-three-lower-distinct-choice-chart","根据英文选项统计图核对选项字母和人数"], // 11
    ["english.pep-three-lower-distinct-digit-count","分清英文生活故事中号码的位数和人数变化"], // 12
    ["english.pep-three-lower-distinct-market-offer","读英文议价对话时识别最后接受的合购价格"], // 13
    ["english.pep-three-lower-distinct-receipt","依据英文集市对话把不同商品花费合成一张收据"], // 14
    ["english.pep-three-lower-distinct-sell-two","按英文摊位交易中的件数核对三明治总价"], // 15
    ["english.pep-three-lower-distinct-stock-need","分清英文清点问句中已有数量和所需数量"], // 16
    ["english.pep-three-lower-distinct-survey","在英文小调查里按问题记录同伴的姓名与年龄"], // 17
    ["english.pep-three-upper-birthday-details","分清英语生日请柬里的年龄和聚会时间"], // 18
    ["english.pep-three-upper-question-type","在英语做客连环图里分清颜色、数量和行动题"], // 19
    ["english.price-versus-count-read-shop-card","读懂英语价格标签并区分价格与件数"], // 20
    ["english.beijing-four-lower-keep-jump-count-apart-from-the-event-length","从英语跳绳赛况中区分用时和完成次数"], // 21
    ["english.check-a-room-and-its-contents","核对英文房间介绍中的物品和数量"], // 22
    ["english.pep4-community-check-a-model-caption-against-the-shown-objects","逐项核对英文模型解说里的物件和数量"], // 23
    ["english.ask-the-price-of-one-item-or-a-group","用 How much is 或 How much are 询问单件或成组价格"], // 24
    ["english.beijing-five-lower-match-shoe-size-price-and-buying-reason","听读英语买鞋对话时分栏记录尺码、价钱和购买理由"], // 25
    ["english.beijing-five-lower-tell-money-off-from-the-new-price-at-checkout","在英语结账对话中分清减去的钱和现在的总价"], // 26
    ["english.beijing-five-upper-count-bags-separately-from-kinds","区分英文社区记录里学到的分类数和收集的袋数"], // 27
    ["english.jieli5b-direct-any-in-an-open-stock-question","用 any 查是否有任意一些物品，保留问句的不定数量"], // 28
    ["english.recipe-scale-each-ingredient-by-same-factor","按英语食谱标出的份数同比例调整用量"], // 29
    ["english.yilin-5u-sock-bundle","从英语价签区分一双的价钱和两双的合价"], // 30
    ["english.beijing-six-lower-recover-a-relatives-age-from-older-than","从英语亲属介绍中的年龄差反推另一人的年龄"], // 31
    ["english.fltrp54-six-lower-match-dug-out-to-the-count","核对英语记录中找到的总数和挖出的件数"], // 32
    ["english.jieli6a-calculate-lateness-from-a-timetable-and-an-arrival","用英语到校记录区分出发时间与迟到时长"], // 33
    ["english.jieli6b-climate-p18","把同月两地的温度和衣着分开记录"], // 34
    ["english.jieli6b-cost-p33","在简短购物对话中读懂价格"], // 35
    ["english.money-choose-save-spend-cost-pay-roles","按付款、价格、花费和留存用英语选词"], // 36
    ["english.pep-six-upper-original-length-height","区分地标资料里的长和高"], // 37
    ["english.read-an-english-ticket-list-for-a-session-and-total-charge","核对英文购票页面的场次、票价和每单费用"], // 38
    ["english.read-currency-labels-with-unit-and-country","在英语货币图签中区分国家、单位和票面数字"], // 39
    ["english.read-the-label-before-a-food-display-number","按英文展签判断食品旁数字的含义"], // 40
    ["english.separate-destination-transport-duration-and-activity-in-an-english-holiday-plan","在英语假期计划中区分目的地、出行方式、日期、停留时长和活动"], // 41
    ["english.she54-six-lower-distinct-month-city","用英文报告城市气温时核对月份和单位"], // 42
    ["english.she54-six-upper-distinct-diet-survey-response","分清英语饮食问卷中种类数、饮用量和进餐频率"], // 43
    ["english.yilin-6l-meal-quantities","区分食物数量多少和食用频率"], // 44
    ["english.fltrp-seven-lower-distinct-extra-time","读懂英语数量词后 more 表示追加而非总数"], // 45
    ["english.fltrp-seven-lower-reading-data-comparisons","在同一组长度记录中切换两者比较和组内排名"], // 46
    ["english.fltrp-seven-upper-distinct-animal-quiz","用英文动物问句区分数量、名称和比较特征"], // 47
    ["english.fltrp-wusi-seven-upper-distinct-enough-count","根据英文兼职场景区分数量过多和资源不够"], // 48
    ["english.fltrp-wusi-seven-upper-distinct-loan-dialogue","在英文借款短消息中区分现有金额、缺额和建议"], // 49
    ["english.pep-seven-upper-distinct-count-place","用英语数词区分参赛总人数和名次"], // 50
    ["english.read-an-english-menu-bundle-by-checking-included-items-and-extra-charges","读英文套餐的包含项目、份量和另付价格"], // 51
    ["english.sflep-seven-upper-apply-quantity-limits-to-interview-bingo","听英语采访回答时核对宾果格里的数量界限"], // 52
    ["english.she54-seven-lower-distinct-nest-sequence","按英文观鸟记录中的出现顺序核对幼鸟总数"], // 53
    ["english.where-is-where-are-check-object-number-and-position","按物品数量提出位置问句并核对所指"], // 54
    ["english.yilin-seven-lower-distinct-animal-fact","核对英文动物趣闻中的对象与数量限定"], // 55
    ["english.yilin-seven-lower-distinct-landmark-facts","读英语景点卡时区分数字所表示的年代、距离和数量"], // 56
    ["english.yilin-seven-upper-distinct-currency-sign","根据英语价签的货币标记核对礼品报价"], // 57
    ["english.fltrp-eight-lower-distinct-animal-scope","读英语动物保护提示时保留统计对象和年份"], // 58
    ["english.fltrp-eight-upper-distinct-revision-data","用英文发明改进记录核对不同版本的重量和费用"], // 59
    ["english.fltrp-eight-upper-distinct-time-price","辨认英语出行抱怨中夸张的时长与价格表达"], // 60
    ["english.fltrp-wusi-eight-upper-distinct-review-product","区分英语商品评价中的便利性、价格与使用效果"], // 61
    ["english.keep-times-and-outcomes-in-the-correct-branch-of-a-digital-experience-map","把时间、费用或结果放回对应的数字经历"], // 62
    ["english.kepu8-lower-coin-value-cents","读懂 cent 表示的金额单位"], // 63
    ["english.kepu8-lower-match-day-night-readings-with-the-right-date","将英语天气报道的昼夜温度配回对应日期"], // 64
    ["english.kepu8-lower-sheep-count-form","从 sheep 词条的复数标记核对数量"], // 65
    ["english.kepu8-money-read-shared-dollar-sign-with-explicit-currency-unit","同一钱币符号出现时，用英文币种标记核对金额能否直接相加"], // 66
    ["english.ljpep-eight-upper-distinct-measurement-label","读英语自然地理表时核对数值、单位和测量方向"], // 67
    ["english.ljpep-eight-upper-distinct-size-growth","在英语区域导图中区分当前面积与一段时期的面积变化"], // 68
    ["english.pep-eight-lower-distinct-volunteer-duration","在英文志愿访谈表中区分组织名称、起始时间和服务时长"], // 69
    ["english.read-an-english-year-and-keep-it-distinct-from-a-count","读英语年份并区分时间与数量"], // 70
    ["english.sflep-eight-upper-capture-news-numbers-with-their-units","听英语新闻时把数字连同单位和约数标记记入对应栏目"], // 71
    ["english.she-eight-lower-distinct-product-fields","从英语产品参数卡分辨物品自身重量与可承载重量"], // 72
    ["english.she-eight-lower-distinct-report-scale","读英语灾情报道时把地区总数和具体地点的结果分开"], // 73
    ["english.she54-eight-upper-distinct-water-survey","从英文用水记录补入瓶外用水并计算人均值"], // 74
    ["english.yilin-eight-lower-practice-charity-data","在英文机构简介里分清成立年份和志愿者人数"], // 75
    ["english.yilin-eight-upper-distinct-protection-status","在英文动物资料卡里区分野外状态、历史记录和数量"], // 76
    ["english.yilin-eight-upper-distinct-weather-unit","从英语词表里选择描述温度及其变化的单位和动作"], // 77
    ["english.fltrp-nine-upper-distinct-average-report","用 on average 区分英语环保记录中的平均值和单次记录"], // 78
    ["english.fltrp-nine-upper-distinct-fact-duration","从英语榜样人物卡分清职业年限、年龄和累计服务量"], // 79
    ["english.fltrp-nine-upper-distinct-species-count","核对英文野生动物数量资料中的年份、近似值和区间"], // 80
    ["english.fltrp-nine-upper-distinct-target-final","读英语访谈文字稿时区分活动目标金额和实际筹集结果"], // 81
    ["english.fltrp-wusi-nine-distinct-free-performance","读英文旅游短文时分别核对演出的地点、费用和预约要求"], // 82
    ["english.lujiao-pep-wusi-nine-whole-distinct-bargain","在英文商店对话中区分报价、还价和成交价格"], // 83
    ["english.lujiao-pep-wusi-nine-whole-distinct-bells","在英文乐器说明中区分尺寸、发声与历史意义"], // 84
    ["english.lujiao-pep-wusi-nine-whole-distinct-bridge","区分英文跨海桥介绍中的建造数据与交通效益"], // 85
    ["english.read-a-signed-english-decimal-with-its-measurement-unit","在英语测量记录中保留小数位、正负号与单位"], // 86
    ["english.read-light-years-as-distance-and-keep-each-distance-anchored","用英语读光年时分清距离、耗时和起止点"], // 87
    ["english.sh9-food-classify-a-restaurant-review-note-as-food-service-cost-or-rating","按英文点评表给食物、服务、价格和星级证据归栏"], // 88
    ["english.she54-nine-lower-enough-threshold","用英文 enough 结构核对人数限制和具体对象"], // 89
  ];
  const list=[
    ["english.pep-three-lower-distinct-tools-senses","分清英语学习用品清单和感官动作清单"], // 0
    ["english.beijing-five-lower-limit-one-of-them-to-the-named-pair","读英语购物清单时找出 one of them 限制的哪两样"], // 1
    ["english.fltrp-seven-upper-distinct-tea-pair","用英语饮茶对照表核对同行者和地点是否串行"], // 2
    ["english.mark-which-satellite-uses-are-explicitly-mentioned-before-giving-new-examples","在英文用途清单中区分文中提及与另找例子"], // 3
    ["english.label-celestial-objects-by-english-name-and-class","在英语天体标签中区分名称和类别"], // 4
    ["english.farm-match-source-and-product","用英语农场标签把动物或作物与它提供的产物对应"], // 5
    ["english.fltrp-wusi-six-lower-distinct-sports-sort","在英语复习分类表里区分球类和水上项目"], // 6
    ["english.beijing-three-lower-join-weather-and-clothing-by-place","按英文城市卡把天气和实际穿着配回同一个人"], // 7
    ["english.beijing-three-upper-match-animal-counts-after-a-change-of-order","按动物名核对次序不同的英语报数和记号"], // 8
    ["english.bj-three-lower-check-the-family-and-variety-boxes-separately","分开核对英文用餐计划中的食物种数和家人喜好"], // 9
    ["english.bj-three-lower-label-two-branches-of-a-word-web","从同一个英语中心词分别联想到颜色词和同类词"], // 10
    ["english.colour-sort-pictograph-in-english","按颜色分组后用英语报告各组数量"], // 11
    ["english.group-animals-by-a-stated-feature-word","按英文材料明说的特征给动物分组"], // 12
    ["english.match-a-cultural-activity-to-its-stated-clue","从英语介绍卡辨认围棋、太极和京剧等活动"], // 13
    ["english.pep-three-lower-distinct-food-topic","从英文餐桌词卡辨认食物主题和用餐物品"], // 14
    ["english.pep-three-lower-distinct-names","按英文人物卡上的完整姓名辨认同名同伴"], // 15
    ["english.pep-three-lower-distinct-plate-groups","用英文类别词给餐盘里分开的食物作介绍"], // 16
    ["english.pep-three-lower-distinct-sandwich-list","从英文三明治项目清单提取原料件数并归类"], // 17
    ["english.pep-three-lower-distinct-sorting-project","用英文分类标签把回收的学习用品和玩具分开"], // 18
    ["english.pep-three-upper-conditions","从花园图中分出植物名称与生长条件"], // 19
    ["english.pep-three-upper-flipbook","从英语翻页书介绍区分选色清单和具体页的内容"], // 20
    ["english.pep-three-upper-same-colour","按英文颜色给不同物品归到同一个色块"], // 21
    ["english.read-meal-balance-from-an-english-card","从英语餐卡找出指定的饮食类别与缺项"], // 22
    ["english.beijing-four-lower-file-english-safety-signs-under-the-right-place","按地点给英语安全海报挑选对应标志"], // 23
    ["english.beijing-four-upper-book-kind-versus-subject","区别英语读书交流中的书类和书的内容"], // 24
    ["english.beijing-four-upper-match-each-order-to-a-menu-column","按英文菜单的栏目分开记主食、汤和甜点"], // 25
    ["english.beijing-four-upper-tick-only-named-festival-items","按英语节日短文分栏勾选有依据的购物项"], // 26
    ["english.jieli4-food-audit-a-party-shopping-list-against-needed-and-ready-items","按活动需要和已有物品复核生日购物清单"], // 27
    ["english.jieli4-reference-read-unit-headings-and-the-star-note-before-filing-new-words","结合单元题头和星号注记给词卡登记"], // 28
    ["english.jieli4-review2-preserve-two-reported-activities-under-the-correct-name","把同一位答话人的两项课后活动放回姓名所在行"], // 29
    ["english.match-each-short-location-answer-to-its-room","把英语找物简答配回所问的房间"], // 30
    ["english.pep-four-lower-original-next-on-schedule","从时间表找出紧接着的一项活动"], // 31
    ["english.pep-four-upper-original-helper-poster","在校园服务海报上分栏介绍岗位与现场行动"], // 32
    ["english.pep-four-upper-original-same-season","分开记录两人喜欢同一季节的不同理由"], // 33
    ["english.pep4-vegetable-log-group-by-one-stated-shape-feature","按印刷歌谣的形状线索分栏记蔬菜"], // 34
    ["english.record-the-usual-way-to-school","把日常上学方式记入英文调查表"], // 35
    ["english.shopping-find-size-colour-stock","用英语商品标签同时核对尺码、颜色和是否有货"], // 36
    ["english.sort-picnic-items-by-menu-heading","根据英文餐单把食物与饮品分栏"], // 37
    ["english.update-a-search-list-after-each-find","从英文寻物对话更新还缺什么"], // 38
    ["english.beijing-five-lower-give-a-deed-and-its-benefit-in-a-hero-profile","给英语人物卡区分所获荣誉、做过的事和帮助了谁"], // 39
    ["english.beijing-five-lower-separate-plant-stage-and-need-in-a-chart","读英语生长图时把已经出现的变化和需要的条件分栏"], // 40
    ["english.beijing-five-lower-sort-foldout-notes-by-the-question-on-each-panel","按英语主题折页各栏要回答的问题放置说明卡"], // 41
    ["english.beijing-five-upper-keep-the-capital-and-the-featured-city-apart","从英文国家报告分开填写首都和重点介绍的另一座城市"], // 42
    ["english.beijing-five-upper-match-a-winter-sport-to-its-news-detail","按英语体育报道把学校课程、家庭活动和比赛成绩归给相应项目"], // 43
    ["english.beijing-five-upper-pick-a-volunteer-role-from-a-notice","用英文招募海报中的岗位说明核对服务对象与任务"], // 44
    ["english.jieli5a-rev-compare-a-characters-prediction-with-the-end-of-a-story","分别记录角色预测和后来见到的结局"], // 45
    ["english.jieli5a-rev2-separate-observed-party-actions-from-a-narrators-reaction","把现场实际动作和叙述者的感受分栏"], // 46
    ["english.jieli5b-combined-christmas-coke-and-dinner-in-an-invitation","用 Christmas 标节日，dinner 标晚餐，Coke 标菜单饮料"], // 47
    ["english.jieli5b-combined-vegetable-and-a-bottle-of-on-a-shopping-list","把 vegetable 食物类型和 a bottle of 容器计量分栏"], // 48
    ["english.jieli5b-direct-city-place-and-gym-on-a-visit-form","用 city、place、gym 给活动表填写城市、访问处和体育馆"], // 49
    ["english.jieli5b-plans-separate-a-group-activity-from-the-items-packed-for-it","为集体计划分开写活动和随带物件"], // 50
    ["english.jieli5b-review-cite-which-character-actually-reported-the-bag-contents","把物品清单与实际看见它的人对应"], // 51
    ["english.pep-five-upper-original-habit-vs-today","分开记录日常习惯和今天的行动"], // 52
    ["english.pep-five-upper-original-lesson-then-club","区分同一天的课内科目和课后活动"], // 53
    ["english.read-paired-full-and-short-forms-in-everyday-materials","在英语课表和日常物品清单中对应简称与全称"], // 54
    ["english.tell-a-friends-looks-from-interests","把好友的外貌和爱好分栏记录"], // 55
    ["english.beijing-six-upper-check-an-art-caption-against-its-medium","按英文生肖展板的画作、邮票和剪纸核对图注"], // 56
    ["english.beijing-six-upper-match-how-and-when-in-a-trip-interview","从英语暑假采访中分别摘出交通方式和起止日期"], // 57
    ["english.city-travel-log","把旅行活动填到对应城市一栏"], // 58
    ["english.compare-ways-to-pay-in-two-english-accounts","按英文明细分辨交换、现金和电子支付"], // 59
    ["english.fj6b-home-p68","从农场介绍分栏记录人和工作"], // 60
    ["english.fj6b-tell-p31","把身体感受和节日计划配回原问题"], // 61
    ["english.fltrp-wusi-six-lower-distinct-athlete-profile","把英文运动员介绍中的个人兴趣与比赛成绩分栏"], // 62
    ["english.fltrp-wusi-six-lower-distinct-wildlife-file","在英文动物资料卡中区分生境、食物与外形"], // 63
    ["english.fltrp-wusi-six-upper-distinct-ideal-school","读英文理想校园介绍时把课程与上课安排分开"], // 64
    ["english.green-energy-outline-file-support-under-use-or-saving","把英语资料卡分别编入能源用途和节约办法"], // 65
    ["english.jieli6a-convert-short-replies-into-a-room-inventory","把英语房间问答合并成有数量也有缺项的清单"], // 66
    ["english.jieli6a-separate-speakers-sports-from-sports-meet-guesses","核对英语运动会记录时只勾选已经出现的项目"], // 67
    ["english.jieli6a-sort-an-english-animal-profile-into-home-habit-and-food","读英语动物介绍时为住所、习性与食物分别填栏"], // 68
    ["english.landscape-english-clues-country-and-feature","用英文地名卡核对国家和地貌特征"], // 69
    ["english.message-return-call","分别记录电话留言和本人回电"], // 70
    ["english.pep-six-upper-original-record-not-goal","在生活记录表中分清目标与已经做到的事"], // 71
    ["english.pep-six-upper-original-sense-chart","给活动记录中的所见和所闻分栏"], // 72
    ["english.read-an-english-sports-faq-and-find-a-play-condition","从英文运动常见问题中找到器材、场地和规则"], // 73
    ["english.she54-six-upper-distinct-school-detail-grid","把英文校园生活帖中的细节填进科目、时间与学习方式栏"], // 74
    ["english.country-profile-separate-place-visitor-and-official-field","为英语国家概况分开核对首都、区域、语言与个人资料"], // 75
    ["english.distinguish-global-ocean-from-named-regions-in-english","区分相连的全球海洋与地图上命名的海域和洲"], // 76
    ["english.fltrp-seven-lower-distinct-appendix-navigation","根据英文附录分栏判断应查语音、用法还是词表"], // 77
    ["english.fltrp-seven-lower-distinct-fact-sheet-source","给英文美食资料卡的历史栏挑选相关材料"], // 78
    ["english.fltrp-seven-upper-distinct-duty-cost","从英语节日值守故事中分别记录个人付出与他人受益"], // 79
    ["english.fltrp-seven-upper-distinct-material-shift","读英语节目文字稿区分材料、食品和手工作品"], // 80
    ["english.fltrp-wusi-seven-lower-distinct-blog-answers","把英语活动博客里的读者问题和作者意见逐项配对"], // 81
    ["english.fltrp-wusi-seven-lower-distinct-boarding-scale","在英文寄宿经历里对齐路程、旅行时长和居住安排"], // 82
    ["english.fltrp-wusi-seven-lower-distinct-leaflet-facts","核对英文自然资料卡里的百分比各以什么为整体"], // 83
    ["english.keep-book-title-author-character-and-reader-view-distinct","在英语读书卡里区分书名、作者、角色和读者解释"], // 84
    ["english.pep-seven-upper-distinct-class-or-name","读英文师生登记表时区分班级、教师和姓名字段"], // 85
    ["english.pep-seven-upper-distinct-interview-notes","把科目采访中的最喜欢与也喜欢分栏记录"], // 86
    ["english.pep-seven-upper-distinct-party-items","用英语生日物品词区分礼物、食物与装饰"], // 87
    ["english.pep-seven-upper-distinct-routine-slots","把英语作息中的时点和时长分列"], // 88
    ["english.pep-seven-upper-distinct-scene-count","按农场小记把动物数量和颜色分开记录"], // 89
    ["english.read-a-meal-plan-by-matching-each-item-to-its-menu-role","用英文餐盘卡区分菜名、餐次和饮品栏"], // 90
    ["english.she54-seven-lower-distinct-service-nouns","按英文服务场景分清人员、车辆和地点名词"], // 91
    ["english.she54-seven-lower-distinct-speech-solution","将英文演讲中的沟通障碍、应对办法和结果分栏"], // 92
    ["english.she54-seven-upper-distinct-animation-medium","把动画里的传统艺术手法配回对应的画面元素"], // 93
    ["english.shopping-list-update-keep-confirmed-items-and-changes","把原购物清单、增删修改和实际购得的物品分开记录"], // 94
    ["english.yilin-seven-upper-distinct-class-card-traits","在英语班级介绍卡中区分性格与长相栏目"], // 95
    ["english.yilin-seven-upper-distinct-food-category","按英语食品分类表区分饮料、点心和主食举例"], // 96
    ["english.yilin-seven-upper-distinct-science-habit","分开记录英语兴趣文章中的动机、日常做法和理想"], // 97
    ["english.yilin-seven-upper-distinct-shopping-sequence","按英语购物清单说明区分先核对已有物品与再列需要"], // 98
    ["english.yilin-seven-upper-distinct-team-profile","在英文队员介绍中区分球员特点、职位和名字"], // 99
    ["english.fltrp-eight-lower-distinct-achievements-spirit","给英文人物导图分列研究成果和探索精神"], // 100
    ["english.fltrp-eight-lower-distinct-animal-poster","按英语动物公益海报区分活动目标和参与动作"], // 101
    ["english.fltrp-eight-lower-distinct-helping-roles","用英语故事两栏表跟踪同一人从受助到助人的变化"], // 102
    ["english.fltrp-eight-upper-distinct-cause-grid","按英语故事事件表逐项配对刺激与即时反应"], // 103
    ["english.fltrp-eight-upper-distinct-display-sections","按英语发明展板栏目分开材料和运作方式"], // 104
    ["english.fltrp-eight-upper-distinct-lane-plan","把英语巷道故事的解决办法和长远影响分栏"], // 105
    ["english.fltrp-eight-upper-distinct-open-plan","从英语发明流程图辨认公开设计和交付成品的差别"], // 106
    ["english.fltrp-eight-upper-distinct-poster-effects","为英文灾害主题海报选择影响栏和恢复栏的内容"], // 107
    ["english.fltrp-wusi-eight-upper-distinct-verb-noun-sport","在英文活动词卡中区分运动动作、零食和感受"], // 108
    ["english.good-read-distinguish-the-writer-of-a-book-from-a-reading-log-contributor","核对阅读日志里的读者姓名、原书作者和小组编号"], // 109
    ["english.kepu8-lower-assign-poster-text-to-caption-or-request","为英语灾害海报区分图片说明和行动倡议"], // 110
    ["english.kepu8-lower-distinguish-a-writer-from-a-cultural-work","区分英文文学介绍中的作家作品与代表城市"], // 111
    ["english.kepu8-lower-match-author-and-genre","按作品体裁整理英语作家交流记录"], // 112
    ["english.kepu8-lower-sort-notice-event-reason-and-response","把英文车站通知整理成事件原因与回应三栏"], // 113
    ["english.ljpep-eight-upper-distinct-body-mood","将英语笑声阅读的身体动作和心情描述分别归类"], // 114
    ["english.ljpep-eight-upper-distinct-discomfort-log","给英语自述分栏记录不适表现和当事人提到的原因"], // 115
    ["english.pep-eight-upper-distinct-bamboo-guide-map","把英文竹林导览中的植物特征、用途和文化意义分开"], // 116
    ["english.pep8-communicate-check-three-fields-before-updating-a-contact-chart","按沟通对象核对渠道、频率和话题再更新英语表"], // 117
    ["english.read-a-chinese-script-exhibit-separate-sign-style-and-attribution","从英文汉字展签区分字形、书体与作者归属"], // 118
    ["english.sflep-eight-upper-resolve-conflicting-notes-before-writing-a-profile","写英文人物卡前核对来源并把缺少根据的说法留在卡片外"], // 119
    ["english.sh8-appendix-identify-project-name-language-and-work-title-in-one-index-list","从英语索引区分项目名称、作品标题和语言"], // 120
    ["english.sh8-body-keep-a-ballet-lecture-example-distinct-from-a-listeners-expectation","分开记录英语舞蹈讲稿已举的动作例和听前预想"], // 121
    ["english.sh8-comics-classify-an-update-to-material-lighting-or-story","读英文更新说明时，分别记录新增材料、灯光效果和故事情节"], // 122
    ["english.sh8-comics-distinguish-a-stories-source-from-the-media-used-to-tell-it","把故事出处、动画制作手法和配乐来源分别读英文资料"], // 123
    ["english.sh8-help-sort-the-recipients-need-the-helper-action-and-a-reported-feeling","给英语志愿活动导图分栏记录受助需要、帮助动作和感受"], // 124
    ["english.sh8-imagine-keep-an-author-profile-work-title-and-style-evidence-in-their-own-columns","用英语作家对照表分开作者、作品题名和写作特点"], // 125
    ["english.sh8-imagine-separate-an-open-question-a-reason-to-ask-and-a-way-to-check-it","把科幻探究的未知问题、提问缘由和检查方法分栏"], // 126
    ["english.sh8-learn-by-doing-connect-a-named-school-activity-to-its-practised-language-skill","把英语周活动、实际练到的语言能力和受访者感受分栏"], // 127
    ["english.sh8-space-distinguish-the-first-supply-arrival-from-the-first-crew-arrival-in-a-station-history","读空间站发展史时分别记录货运抵达和首次载人到访"], // 128
    ["english.sh8-space-keep-a-mission-purpose-separate-from-a-crew-role-and-routine","把英语航天构思图的任务目的、人员和日常行动分栏"], // 129
    ["english.she-eight-lower-distinct-climate-months","读英语国家资料卡时按月份定位跨年的干湿季"], // 130
    ["english.she-eight-lower-distinct-clothing-record","比较英语古代服饰资料时把出土地与穿着方式分别归档"], // 131
    ["english.she-eight-lower-distinct-culture-note","把英语文化资料里的饮食材料和舞蹈场合分栏记录"], // 132
    ["english.she-eight-lower-distinct-exchange-example","给英语经济短文中的交换行为和成本承担匹配实例"], // 133
    ["english.she-eight-lower-distinct-poster-terms","读英语商场海报时核对优惠门槛与支付方式"], // 134
    ["english.yilin-eight-lower-practice-notice-roles","读英语活动海报时区分组织者、主持人和受邀者"], // 135
    ["english.yilin-eight-lower-practice-source-type","给英语环境表中的污染类型配上来源线索"], // 136
    ["english.bnu-nine-upper-weigh-time-away-and-what-was-missed","按停用前、停用中与恢复后三栏转述英语媒介体验"], // 137
    ["english.classify-pollution-by-a-source-and-pathway-in-english","按来源和传播路径为英语污染记录归类"], // 138
    ["english.classify-project-poster-items-by-main-mission-rather-than-a-shared-word","用英文任务说明给航天海报分栏并说明归类"], // 139
    ["english.fltrp-nine-upper-distinct-eco-days","读英语主题日海报时分清保护对象和共同主张"], // 140
    ["english.fltrp-nine-upper-distinct-extract-role","把英语作品节选中描绘景物与赞美青年的句子分栏"], // 141
    ["english.fltrp-nine-upper-distinct-wish-container","从英语储蓄故事把目标标签与对应钱罐配起来"], // 142
    ["english.fltrp-wusi-nine-distinct-travel-sources","按英文目的地笔记区分气候、住处、交通和语言信息"], // 143
    ["english.fltrp-wusi-nine-distinct-volunteer-break","从英文志愿项目网页区分服务任务和闲暇选项"], // 144
    ["english.lujiao-pep-wusi-nine-whole-distinct-comments","把英文乐评中的乐器与演奏者感受配回曲目"], // 145
    ["english.lujiao-pep-wusi-nine-whole-distinct-device-chart","按英文访谈把发明者、年代与影响分别归栏"], // 146
    ["english.lujiao-pep-wusi-nine-whole-distinct-heritage","按英文景点资料把建造目的和建筑特点分别归栏"], // 147
    ["english.lujiao-pep-wusi-nine-whole-distinct-notes","把英文国情介绍按地理与传统习俗分类做笔记"], // 148
    ["english.lujiao-pep-wusi-nine-whole-distinct-referent","将英语地理与文化称谓配回文中的实际对象"], // 149
    ["english.lujiao-pep-wusi-nine-whole-distinct-sports-history","为英文赛事史时间表匹配年份和里程碑"], // 150
    ["english.lujiao-pep-wusi-nine-whole-distinct-travel-plan","根据英文旅行计划核对时间、交通与行李"], // 151
    ["english.pep-nine-upper-distinct-musician-contribution","给英文音乐家档案区分经历、代表作与贡献"], // 152
    ["english.sflep-nine-lower-separate-reading-a-script-from-watching-a-play","从英语戏剧问答分开记录读过剧本和看过演出的经历"], // 153
    ["english.sflep-nine-lower-sort-actions-and-observed-changes-in-a-dialogue","按 What did you do 和 What did you see 分开记录英语口述中的动作与所见变化"], // 154
    ["english.sflep-nine-upper-record-large-sounding-numbers-under-the-right-measurement","听英文海洋介绍时按量级和单位分栏记下大数"], // 155
    ["english.sh9-food-use-a-preference-expression-without-turning-it-into-a-final-menu-decision","表达英文菜单偏好并区分个人意见与小组决定"], // 156
    ["english.sh9-index-classify-festival-organization-work-and-period-before-citing","按专名所指对象记录节日、机构、著作和历史时期"], // 157
    ["english.sh9-love-connect-two-gifts-to-their-intended-uses-and-spot-the-reveals-mismatch","把两件礼物配回原定用途并解释新信息造成的错配"], // 158
    ["english.shanghai-wusi-nine-upper-distinct-features","按英文建筑资料卡把风格、特征和材料分别归入介绍"], // 159
    ["english.shanghai-wusi-nine-upper-distinct-word-groups","按英文建筑词汇图辨别动作、风格和材料"], // 160
    ["english.she54-nine-lower-event-feeling","在英语交流记录中把引起压力的事情和感受分栏"], // 161
    ["english.waste-reduction-report-distinguish-prevention-reuse-and-recycling","读英语废弃物记录，分清源头减量、再使用和回收处理"], // 162
    ["english.yilin-nine-upper-distinct-clue-poster","用英语海报的线索辨认人物并保留猜测空间"], // 163
    ["english.yilin-nine-upper-distinct-film-notes-lesson","把英文电影笔记中的故事事件和个人启发分栏"], // 164
    ["english.yilin-nine-upper-distinct-profile-matrix","按英语职业表格的行列分开品质和工作任务"], // 165
    ["english.yilin-nine-upper-distinct-writing-tool-agent","用英语区分文房用具、耗材与书写表面"], // 166
  ];
  const picture=[
    ["english.jieli5b-lex-use-river-and-sea-as-water-place-labels-selected-from-caption-evidence","依图注辨 river 和 sea，给水边照片配词"], // 0
    ["english.she54-six-upper-distinct-photo-location-action","看校园照片时用英语分别回答学生在哪里和正在做什么"], // 1
    ["english.beijing-four-upper-differentiate-a-plan-from-sharing","从英语图画故事分清想分享和已经分享"], // 2
    ["english.sh8-imagine-label-a-fictional-image-without-turning-it-into-a-real-sighting","给英语科幻画面贴标签时注明图像来源与现实证据"], // 3
    ["english.pep-seven-lower-distinct-flat-number","根据英语公寓图说明用房号定位正在做事的人"], // 4
    ["english.shanghai-wusi-nine-upper-distinct-scene","按英文污染插图分开眼前现象和未经证实的原因"], // 5
    ["english.beijing-three-lower-order-weather-scenes-by-two-sounds","用天气和动作两条英语线索给画面编号"], // 6
    ["english.starting-line-g2l-keep-the-current-time-with-its-own-comic-panel","同一句问了两次，给两个画格分别配时刻"], // 7
    ["english.adapt-model-sentence-to-changed-picture","看图按范句更换描述内容"], // 8
    ["english.beijing-three-lower-read-a-rainbow-as-food-colours","结合标题和配图读懂英语故事里能吃的彩虹"], // 9
    ["english.beijing-three-lower-read-minute-hand-and-hour-hand-labels","读英语钟面图签时把 long 和 short 配给两根针"], // 10
    ["english.beijing-three-upper-separate-star-subtotals-from-the-whole","区分英语图画说明里的大星、小星和全部星星"], // 11
    ["english.beijing-three-upper-trace-an-uncle-through-a-parent","用英文相册里爸爸的兄弟这条线索找到 uncle"], // 12
    ["english.bj-three-lower-change-only-the-right-lines-in-a-season-book","给英语四季小书换页时只改变动的图注"], // 13
    ["english.choose-a-model-and-ask-about-the-part-still-unclear","用图卡、范读或同伴帮助解决英语学习中的具体疑问"], // 14
    ["english.colour-noun-label-correct-object","用颜色和物品名称选准确的英语标签"], // 15
    ["english.pep-three-lower-distinct-fruit-acting","区分英文创意展示里的扮演动作和摆字作品"], // 16
    ["english.pep-three-upper-colour-focus","在英语海底主题图里用颜色找出对象"], // 17
    ["english.pep-three-upper-family-topic","根据英语家庭主题找出能配图的合影说明"], // 18
    ["english.pep-three-upper-quiet","从英语做客故事的画面判断 Shh 的用意"], // 19
    ["english.pep-three-upper-tree-arrows","给英语果树图的需要、帮助和产物三类箭头配词"], // 20
    ["english.yilin3-follow-farm-they-after-the-question-shifts-to-a-new-group","按英语分镜追踪 they 在连续问答里换指哪一群"], // 21
    ["english.adapt-a-season-caption-to-temperature-and-scenery","换季节图时同时调整英文图注里的冷热和景物"], // 22
    ["english.beijing-four-lower-change-a-cheer-to-a-check-as-the-picture-changes","按英语连环画的情境变化把助威换成关心"], // 23
    ["english.beijing-four-lower-distinguish-a-clubs-name-from-what-its-members-are-doing-now","给英语社区社团照片分别写社团名和当时的动作"], // 24
    ["english.beijing-four-lower-match-a-dated-picture-diary-to-the-right-action-and-companion","用日期、同行人和动作给英文日记配图"], // 25
    ["english.beijing-four-lower-return-from-a-book-world-to-the-reader","借英文故事的首尾画面辨认阅读中的想象与现实"], // 26
    ["english.beijing-four-upper-predict-a-film-from-its-poster","用英文片名和海报画面预测主题并留下待查问题"], // 27
    ["english.beijing-four-upper-rebuild-a-help-sequence","按英语话语给求助、帮忙和致谢的画面排序"], // 28
    ["english.beijing-four-upper-state-the-rule-for-an-odd-picture","用英文说明一组图片里哪项不同和分类依据"], // 29
    ["english.jieli4-revision-pick-the-drawing-detail-that-changes-what-it-looks-like","依据新画出的细节解释为什么图画现在看得出来了"], // 30
    ["english.jieli4-vocab-read-cow-and-bamboo-as-an-animal-and-a-plant","根据明确所见读出 cow 和 bamboo 两类展签"], // 31
    ["english.pep-four-lower-original-sign-action","为教室图里的动作配一条英文标牌"], // 32
    ["english.pep-four-upper-original-neighbourhood-scene","从照片读出社区里的人、设施和活动"], // 33
    ["english.pep-four-upper-original-reveal","用结尾画面修正对英语故事中朋友身份的猜想"], // 34
    ["english.pep4-community-read-a-label-pointer-as-a-location-marker","辨认社区图中地名引线的指向及其使用范围"], // 35
    ["english.pep4-community-sort-video-diary-captions-by-recorded-time","按视频片段时间码排列英语图注并保存未知时刻"], // 36
    ["english.pep4-family-read-the-same-english-reply-against-changing-story-panels","用插图核对反复出现的英语答语在每一格指什么"], // 37
    ["english.pep4-farm-picture-pair-choose-a-cue-that-distinguishes-two-places","从两幅农场图挑一条能辨认地点的线索"], // 38
    ["english.street-map-match-mode-to-marked-space","按英语路标区分步行、骑行和公交候车空间"], // 39
    ["english.beijing-five-lower-number-fixed-picture-slots-in-listening-order","在固定英语图卡下按听到的先后填序号"], // 40
    ["english.check-what-a-speakers-gesture-refers-to-in-english","把英语话语与说话者指向或动作合起来理解"], // 41
    ["english.extract-farm-animals-from-a-description","从农场短文选出有文字依据的动物图签"], // 42
    ["english.jieli5a-festival-match-an-activity-caption-to-one-visible-prop-or-action","根据动作或物件线索选现场活动图注"], // 43
    ["english.jieli5a-food-report-one-selected-food-without-inferring-everyones-preference","从食物展示图说个人选择，避免推成全体偏好"], // 44
    ["english.jieli5b-combined-panda-peach-and-turkey-in-an-exhibition-key","按画面标签认 panda、peach 和 turkey"], // 45
    ["english.jieli5b-photo-keep-the-age-in-a-photo-tied-to-the-time-actually-given","从照片问答保留确切年龄及其时间范围"], // 46
    ["english.jieli5b-season-read-personified-weather-as-a-sensory-clue-in-a-poem","把春风的拟人表达读回触感和画面"], // 47
    ["english.jieli5b-weekend-distinguish-a-repeated-announcement-from-verified-story-events","用分镜区分角色反复喊的话和已核实的事"], // 48
    ["english.match-festival-actions-to-captions","为中秋活动选出准确的英文图注"], // 49
    ["english.pep-five-upper-original-album-columns","按姓名把性格和本领填进相册"], // 50
    ["english.pep5b11-scene-p13","区分画面里的季节和画画人的偏好"], // 51
    ["english.read-a-life-cycle-sequence-from-an-english-caption","在英语图注中识别动物一生的不同阶段"], // 52
    ["english.yilin-5l-festival-cards","按记录月份和家庭活动选节日图注"], // 53
    ["english.beijing-six-lower-choose-stay-or-turn-for-two-day-weather","看英语天气图标用 stay 或 turn 播报两天的天气"], // 54
    ["english.beijing-six-lower-compare-speeds-in-the-right-direction","对照英语图片中的速度标记把较快的一方写在前面"], // 55
    ["english.beijing-six-lower-count-one-kind-before-writing-there-is-or-are","按图里每一类物品的件数写英语场景句"], // 56
    ["english.beijing-six-lower-label-home-to-destination-travel-times","在英语社区图标明从家出发到各处要多久"], // 57
    ["english.beijing-six-lower-match-a-farewell-wish-to-a-shared-memory","结合英语歌曲配图在话别时回应共同回忆"], // 58
    ["english.beijing-six-lower-pick-the-picture-after-a-stated-change","用英语问句中的 after 确定要选变化前还是变化后的图"], // 59
    ["english.fj6b-count-p66","给复习图卡分类计数"], // 60
    ["english.fltrp-wusi-six-lower-distinct-outdoor-collocations","从英文户外图卡选出与物件搭配的动作"], // 61
    ["english.fltrp-wusi-six-upper-distinct-family-email","用英文邮件里的括号提示确定照片上的人物"], // 62
    ["english.jieli6a-mark-uncertain-transport-in-a-picture-sequence","看英语出行连环画时区分有交通工具和实际乘坐"], // 63
    ["english.jieli6a-match-a-landmark-to-its-whole-english-caption","为名胜配图保留完整英文名称和对应地点"], // 64
    ["english.jieli6a-use-different-lines-for-appearance-ability-and-favourite-food","把英语动物海报的外形、本领和喜好配给不同图标"], // 65
    ["english.jieli6a-use-what-a-reader-can-count-to-check-a-room-drawing","用英语房间介绍中的数数问题反查配图"], // 66
    ["english.jieli6b-role-p47","看旅行照片区分去处和活动的问答"], // 67
    ["english.jieli6b-talk-p59","把短语中的动作与图片对象配对"], // 68
    ["english.pep-six-upper-original-who-went-where","为假期剪贴簿按姓名归入旅行照片"], // 69
    ["english.routine-picture-caption","用动作和物品选出日常活动图注"], // 70
    ["english.she54-six-lower-distinct-festival-cues","用两条活动线索为英文节庆插图配说明"], // 71
    ["english.she54-six-upper-distinct-animals-help","根据英文图片描述说明动物怎样帮助人"], // 72
    ["english.she54-six-upper-distinct-landmark-location","从英语旅行图片说明里区分景点位置和出名的原因"], // 73
    ["english.she54-six-upper-distinct-sports-report-action","根据运动会照片写出准确的英语动作报道"], // 74
    ["english.yilin-6l-picture-labels","按英语图注把等候和行走画面分开"], // 75
    ["english.fltrp-seven-lower-distinct-sports-origin","在英文运动问答中区分喜好、画面线索和起源材料"], // 76
    ["english.fltrp-seven-upper-distinct-animal-voice","给英文动物解说分开写画面中的动作和一般能力"], // 77
    ["english.fltrp-seven-upper-distinct-family-memory","按英语照片提示写清家庭瞬间的场景与感受"], // 78
    ["english.fltrp-seven-upper-distinct-family-scene","给英文家庭生活图片选出不超出画面的活动说明"], // 79
    ["english.fltrp-seven-upper-distinct-festival-clues","根据英文节庆图注的典型动作辨认活动"], // 80
    ["english.fltrp-seven-upper-distinct-photo-meaning","按英文家庭相册提纲区分画面说明和纪念意义"], // 81
    ["english.fltrp-wusi-seven-lower-distinct-leaflet-sections","按用途给英文信息折页分配说明、图片和问答"], // 82
    ["english.fltrp-wusi-seven-lower-distinct-picture-match","按英语论坛发言中的关键动作匹配未来食物插图"], // 83
    ["english.fltrp-wusi-seven-lower-distinct-route-title","对照英语上学图片与报道标题确定阅读重点"], // 84
    ["english.fltrp-wusi-seven-upper-distinct-room-photo","在英文房间照片讨论中区分位置判断与个人喜好"], // 85
    ["english.live-update-distinguish-current-view-from-earlier-clip","根据时间戳核对直播画面与较早片段"], // 86
    ["english.pair-sound-action-and-image-cues-to-recall-english","让声音、图像和动作共同提示一项英语意义"], // 87
    ["english.pep7-clubs-separate-a-visible-action-from-a-club-guess","区分照片中的动作与对社团身份的推测"], // 88
    ["english.sflep-seven-lower-explain-a-cover-picture-from-a-new-readers-viewpoint","从初读者角度用英语解释书封图案为什么合适"], // 89
    ["english.she54-seven-lower-distinct-scene-performers","从英文音乐节图注辨认独奏者与合唱团"], // 90
    ["english.she54-seven-upper-distinct-film-quality","用拍摄画面提出可讨论的影片质量问题"], // 91
    ["english.she54-seven-upper-distinct-landscape-roles","用山河图片中的活动线索解释自然环境对人的作用"], // 92
    ["english.yilin-seven-lower-distinct-documentary-check","从英语自然纪录片笔记提出画面能回答的问题"], // 93
    ["english.yilin-seven-upper-distinct-custom-evidence","从英语节日图片说明中核对地点与动作"], // 94
    ["english.describe-a-weather-photo-without-inventing-time-or-place","用英语分开照片所见和待核时地"], // 95
    ["english.fltrp-eight-lower-distinct-camp-sharing","从英语露营图注说明成员合作带来的作用"], // 96
    ["english.fltrp-eight-lower-distinct-logo-meaning","把英文队徽介绍中的图形和团队精神配起来"], // 97
    ["english.fltrp-eight-lower-distinct-nature-categories","按英语图注区分欣赏自然、利用资源和改变环境"], // 98
    ["english.fltrp-eight-lower-distinct-seasonal-art","根据英语节气画面提示区分可见活动与文化解读"], // 99
    ["english.fltrp-eight-upper-distinct-myth-image","为英语灾害题材插图区分传说场景和实地记录"], // 100
    ["english.good-read-distinguish-a-visible-reading-clue-from-an-unconfirmed-genre","在英文读图说明中保留可见线索与未证实的书类"], // 101
    ["english.pep8-mark-a-feeling-in-a-photo-as-an-inference","用英语区分照片所见与心情推测"], // 102
    ["english.sh8-comics-attach-a-relative-time-caption-to-the-right-panel-anchor","用上一格的事件理解漫画图注中的相对时间"], // 103
    ["english.sh8-comics-distinguish-spoken-words-thoughts-and-narration-in-panels","把角色发言、心声和时间说明放到正确的分镜栏目"], // 104
    ["english.sh8-comics-revise-a-caption-after-a-readers-specific-interpretation","根据同伴误读改好分镜中的一处图注或对白"], // 105
    ["english.sh8-space-write-an-english-picture-caption-limited-to-the-action-and-visibility-in-the-frame","按图片看到的动作给英语空间站图写有范围的图注"], // 106
    ["english.she-eight-lower-distinct-art-clues","由英语动作与材料线索判断画面表现的艺术形式"], // 107
    ["english.she-eight-lower-distinct-artwork-detail","给英语作品介绍补入观众能在画面中找到的细节"], // 108
    ["english.she-eight-lower-distinct-style-clues","用英语区分服饰图片中的款式特征与佩戴者评价"], // 109
    ["english.she-eight-lower-distinct-title-prediction","结合英文故事标题与开场画面提出可核实的阅读预测"], // 110
    ["english.yilin-eight-upper-distinct-documentary-record","用英文纪录片观察记录区分镜头证据和后续疑问"], // 111
    ["english.yilin-eight-upper-distinct-ecosystem-photo","将英语生态系统说明中的环境关键词和画面线索配对"], // 112
    ["english.yilin-eight-upper-distinct-friendship-scene","从英语登山插图与对话看出朋友如何互相帮忙"], // 113
    ["english.bnu-nine-upper-test-an-advertised-sensation-against-what-is-shown","把英文广告画面暗示的感受与可核实的商品信息分开"], // 114
    ["english.fl54-nine-keep-an-interpretation-of-a-photo-tentative","用英语区分照片里能看到的动作和推想的感受"], // 115
    ["english.fltrp-nine-upper-distinct-habitat-label","用英文景观图注中的水、植被和地表线索辨认自然环境"], // 116
    ["english.lujiao-pep-wusi-nine-whole-distinct-symbol-poster","为英文文化符号海报挑选解释性图注"], // 117
    ["english.sflep-nine-lower-caption-area-and-dated-population","给英语地区表写图注时区分面积与带年份的人口约数"], // 118
    ["english.sh9-family-select-a-matching-photo-caption-and-revise-a-feeling-sentence","为英语回忆稿选择同一时刻图注并核改感受句"], // 119
    ["english.sh9-great-pair-the-parts-of-an-explanatory-model-with-their-referents","按英语叙述区分模型部件和它所代表的对象"], // 120
    ["english.sh9-leisure-order-a-weekend-storyboard-and-add-a-caption-that-contributes-new-information","按英语叙述目的编排周末分镜并补充有用字幕"], // 121
    ["english.sh9-love-match-a-thought-bubble-to-its-speaker-and-to-what-the-person-knew-then","把英文想法框配给人物当时知道的信息"], // 122
    ["english.shanghai-wusi-nine-upper-distinct-image-source","在英文城市建筑介绍中区分照片可见特征与背景资料"], // 123
    ["english.she54-nine-lower-culture-preview","从英文图注分清交流活动里看得见的习俗和猜想"], // 124
    ["english.she54-nine-lower-illustrated-booklet","按英语小册子的条目核对图注和编排次序"], // 125
    ["english.she54-nine-lower-weather-photo","从英文灾害图片说明中找出辨认现象的关键细节"], // 126
    ["english.write-image-caption-title-scope-and-visual-evidence","为英语作品配图写能定位对象和证据的说明"], // 127
    ["english.yilin-nine-upper-distinct-art-video-feedback","把英文艺术短片的字幕和配乐选择连到画面证据"], // 128
  ];
  const events=[
    ["english.travel-journal-event-order-and-personal-response","用英语旅行日志连贯记录事件顺序和一次感受"], // 0
    ["english.she54-six-lower-distinct-life-headings","把英文传记中的段意与时间线分别整理"], // 1
    ["english.compare-the-same-technology-task-across-two-dates","按日期和任务比较英语科技变化说明"], // 2
    ["english.starting-line-g2l-use-two-clock-times-to-order-the-story-pictures","用两张时刻卡检查故事画格的先后"], // 3
    ["english.yilin-nine-upper-distinct-time-clause-revision","在英语故事自评中按事件先后修订时间从句"], // 4
    ["english.kepu8-lower-identify-sequence-as-learning-tool","根据英语学习目标选择按事件先后整理经历的工具"], // 5
    ["english.beijing-three-upper-read-a-returning-colour-line-in-a-rainbow-poem","认出英语彩虹小诗里再次出现的颜色顺序"], // 6
    ["english.pep-three-upper-growth","沿英文章节的花和果实辨认同一棵树的阶段"], // 7
    ["english.sequence-a-morning-before-school","按英文时间提示排出上学前的活动"], // 8
    ["english.pep-four-lower-original-night-before","区分昨晚的行动和今早的结果"], // 9
    ["english.follow-object-state-in-a-story","按故事先后更新物品状态"], // 10
    ["english.jieli5a-festival-turn-a-date-food-and-activity-map-into-a-clear-introduction","按日期、食物、活动三枝组织节日介绍"], // 11
    ["english.jieli5a-fruit-rebuild-a-story-sequence-from-changed-choices","按画格的替换动作重建事件顺序"], // 12
    ["english.jieli5a-rev2-keep-the-party-date-apart-from-actions-at-each-reported-moment","用日期和现场时间标记区分聚会记录中的不同片刻"], // 13
    ["english.jieli5a-time-locate-a-clock-record-at-the-right-point-in-a-day-sequence","在一日活动顺序里定位指定动作及钟点"], // 14
    ["english.jieli5b-holiday-update-a-character-inventory-after-each-explicit-gift","按故事顺序逐次更新人物剩余数量"], // 15
    ["english.jieli5b-plans-distinguish-the-destination-and-the-sequenced-actions-after-arrival","从计划的目的地及 Then 找出到达后的行动顺序"], // 16
    ["english.jieli5b-review-label-before-a-meal-as-a-relative-time-in-a-diary","用 before 为完成的日常行动定相对先后"], // 17
    ["english.jieli5b-review-order-the-route-story-by-information-gaps-and-solutions","按先发现信息空缺、再请求、再解决重排事件卡"], // 18
    ["english.jieli5b-story-reconstruct-two-yesterday-time-slots-with-the-right-activities","按昨天上午和下午对准故事中的活动与地点"], // 19
    ["english.jieli5b-weekend-order-a-diary-by-day-and-part-of-day-before-adding-a-summary","先按日期和时段排好日记，再写概要句"], // 20
    ["english.pep-five-upper-original-feelings-order","用 first 和 then 还原两次感受的先后"], // 21
    ["english.pep5b11-story-p55","用动作先后解释照片里的意外结果"], // 22
    ["english.turn-dated-plant-notes-into-an-ordered-english-explanation","按观察顺序用英语说明植物怎样生长"], // 23
    ["english.yilin-5l-late-show","比较路上的耽搁与到场时的放映状态"], // 24
    ["english.yilin-5l-repeat-cast","数清重复出场时各角色的顺序"], // 25
    ["english.beijing-six-lower-continue-weekday-names-with-a-fixed-step","按固定间隔跨周接说英语星期名"], // 26
    ["english.beijing-six-lower-read-after-that-as-a-link-to-the-previous-event","根据英语叙事中的 After that 找紧接在前的一件事"], // 27
    ["english.fltrp-wusi-six-upper-distinct-routine-order","按英文日程短文中的时间顺序选择日常动作"], // 28
    ["english.jieli6b-trip-p57","按先后词重建海滨旅行顺序"], // 29
    ["english.move-school-sequence","用 before 和 after 还原搬家与入学顺序"], // 30
    ["english.sequence-plant-growth-on-an-english-timeline","沿英文时间轴复原植物生长过程"], // 31
    ["english.she54-six-upper-distinct-recipe-card-fields","从英语做菜故事中提取食材并排出步骤先后"], // 32
    ["english.space-biography-timeline-person-and-contribution","从航天英文时间线分清人物、任务和实际完成的事"], // 33
    ["english.winter-trip-yesterday","区分寒假旅行和昨天做的事"], // 34
    ["english.yilin-6u-artist-years","让人物小传的年份与成果逐一对应"], // 35
    ["english.event-retell-distinguish-after-from-because","复述难忘经历时区分发生先后与有依据的原因"], // 36
    ["english.fltrp-wusi-seven-upper-distinct-history-cause","在英文历史短句里辨认事件起始、发展和影响"], // 37
    ["english.fltrp-wusi-seven-upper-distinct-mistaken-identity","按英文趣事的时间线安排误会发生和解开的环节"], // 38
    ["english.introduce-a-traveller-from-sourced-actions-and-dates","按日期和来源给旅行者写简短人物介绍"], // 39
    ["english.pep-seven-lower-distinct-ordered-events","用英语周末访谈文字稿还原意外事件的先后"], // 40
    ["english.pep-seven-upper-distinct-calendar-lists","用英语月份和星期参考表跨越循环边界"], // 41
    ["english.pep-seven-upper-distinct-morning-order","从英语作息问答中还原上学前后的行动次序"], // 42
    ["english.pep-seven-upper-distinct-overnight","沿跨日英语时间线追踪夜班安排"], // 43
    ["english.she54-seven-lower-distinct-assistance-order","将英文叙事里的帮助动作和后续结果排入时间轴"], // 44
    ["english.she54-seven-lower-distinct-monthly-reading-log","按故事月份整理英文章节阅读记录"], // 45
    ["english.she54-seven-lower-distinct-voice-change","按英文故事的先后动作说明主人公怎样建立信心"], // 46
    ["english.she54-seven-upper-distinct-diary-feeling-order","按事件先后配对英文日记中的感受和反思"], // 47
    ["english.she54-seven-upper-distinct-first-try-pictures","按英文连环图还原第一次尝试的动作次序"], // 48
    ["english.she54-seven-upper-distinct-screen-return","在英文影评中区分首次上映、再次上映与故事来源"], // 49
    ["english.yilin-seven-lower-distinct-cycling-order","用英语骑行叙述中的时间词还原事件次序"], // 50
    ["english.yilin-seven-lower-distinct-story-adverbs","用英文故事词表辨认情节的先后和决定"], // 51
    ["english.yilin-seven-upper-distinct-festival-structure","用英语节日短文按节前、当天与节后组织材料"], // 52
    ["english.correct-a-milestone-claim-by-rematching-its-year-and-action","用英语篇章证据修正年份和里程碑行动的错配"], // 53
    ["english.fltrp-eight-lower-distinct-growth-reread","从英语重读日记的时间线识别后来改变的看法"], // 54
    ["english.fltrp-eight-lower-distinct-helper-return","根据英语助人故事中的时间线认出重逢的人物"], // 55
    ["english.kepu8-lower-menu-versus-bill","用就餐时间线分清 menu 和 bill"], // 56
    ["english.kepu8-lower-remember-task-or-memory","从时间线分清 remember 后的回忆与待办"], // 57
    ["english.kepu8-lower-weather-high-and-low","按日期配对英文气象简报中的最高与最低温"], // 58
    ["english.ljpep-eight-upper-distinct-expedition-milestone","用英语登山纪事校正年份与科考任务的错配"], // 59
    ["english.ljpep-eight-upper-distinct-feeling-shift","从英语同伴冲突中的先后事件辨认不同情绪"], // 60
    ["english.read-an-exaggerated-duration-without-replacing-the-narrators-date","给时间线保留实际时长与叙述者的夸张感受"], // 61
    ["english.separate-invention-and-discovery-in-an-english-timeline","在英语科技时间线上区分发明、发现及后续应用"], // 62
    ["english.sh8-appendix-bce-timeline-keep-approximate-year","按公元前年表排序并保留约年"], // 63
    ["english.sh8-learn-by-doing-read-a-language-history-timeline-without-giving-a-gradual-change-one-date","按英语史年表区分单年事件和逐步发生的语言变化"], // 64
    ["english.sh8-space-keep-launch-orbit-landing-and-later-activity-separate-in-an-english-project-poster","给英语任务海报分别标记出发、到达和之后开展的活动"], // 65
    ["english.she-eight-lower-distinct-flight-milestones","区分英文航空简史中的构想、制成与投入服务"], // 66
    ["english.she54-eight-upper-distinct-family-timeline","依据英文科幻对话核对同名人物的亲属关系与时间顺序"], // 67
    ["english.she54-eight-upper-distinct-story-clock","在英文故事时间线中区分一天内的动作与随后几天的变化"], // 68
    ["english.yilin-eight-lower-practice-rail-innovation","核对英文高铁年表中的线路、时间和技术特点"], // 69
    ["english.yilin-eight-upper-distinct-animal-timeline","按英文成长记录的月龄排列动物行为出现的先后"], // 70
    ["english.community-change-weigh-parallel-causes-with-timeline","读英语社区变化报道，用时间线核验可能的原因"], // 71
    ["english.explain-a-book-production-change-from-an-english-timeline","用英文书籍时间线说明制作与阅读方式的变化"], // 72
    ["english.fltrp-nine-upper-distinct-time-boundaries","按英语时间连接词判断动作持续、重合或立即开始"], // 73
    ["english.fltrp-wusi-nine-distinct-missing-day","按英文旅行日志还原缺写一天的经历"], // 74
    ["english.fltrp-wusi-nine-distinct-move-sequence","读英文搬家回忆时按地点校正先后关系"], // 75
    ["english.fltrp-wusi-nine-distinct-timeline-event","给英文发明时间线分列尝试、限制和实际进展"], // 76
    ["english.lujiao-pep-wusi-nine-whole-distinct-age","核对英文遗物标签中的年代范围和物件名称"], // 77
    ["english.shanghai-wusi-nine-upper-distinct-dates","在英文建筑年表中区分动工、竣工与重新开放"], // 78
    ["english.shanghai-wusi-nine-upper-distinct-memories","用英文时间短语把回忆中的三个阶段衔接起来"], // 79
    ["english.shanghai-wusi-nine-upper-distinct-milestones","按英文传记中的年龄和年份还原人生节点"], // 80
    ["english.time-clause-mark-start-limit-or-recurring-trigger","辨认英语时间从句的起点、界限和触发"], // 81
    ["english.yilin-nine-upper-distinct-correct-sequence-claim","按英文故事的真实发生顺序修正判断句"], // 82
    ["english.yilin-nine-upper-distinct-timeline-date-resolution","保留英语生平表中年份和年代的精度差别"], // 83
  ];
  // A till displays one pooled fee, rebate or second item independently of quantity.
  const stalls=[
    [0,'pear','pears',3,'¥',0,'每个梨的价格固定。袋里有几个梨？数字前有货币符号吗？'],
    [5,'bag of rice','bags of rice',4,'$',0,'计价单位是 bag。袋数增加时，哪一行保持不变？'],
    [7,'pen','pens',2,'£',0,'模拟昨天的消费。把数量改成三支，再用过去时报告花费。'],
    [14,'roll','rolls',3,'$',4,'还买了一杯果汁。调面包数量，观察哪一笔费用不受影响。','juice'],
    [15,'sandwich','sandwiches',5,'$',0,'改变三明治的份数，判断标价是每份还是整笔。'],
    [20,'kite','kites',6,'¥',0,'把风筝装进篮子。哪一项应该带货币符号？'],
    [24,'cap','caps',5,'$',0,'从一顶帽子变到两顶，听自己读的问句里哪个动词要跟着变。'],
    [26,'book','books',7,'$',-2,'全单只减一次。开关优惠，比较 off 和 now 后面的数字。','coupon'],
    [30,'pair of socks','pairs of socks',3,'£',0,'把一双袜子变成两双，区分 a pair 和两双的合价。'],
    [35,'ball','balls',8,'¥',0,'扮演顾客询价，先读单价，再换数量替店主报总价。'],
    [38,'ticket','tickets',6,'$',2,'购买下午三点的票，每单收一次手续费。试试买四张票。','booking'],
    [51,'meal','meals',9,'$',3,'每份套餐含一杯水，全单另点一杯牛奶需加钱。','extra milk'],
    [63,'stamp','stamps',25,'¢',0,'每张邮票用美分计价。拖到四张时，怎样用美元表达？']
  ];
  function goods(i){
    switch(i){
      case 0:return d(0,4,9,gold,ochre)+d(0,-3,6,gold)+l(0,-8,3,-13,jade)+p('M1-9Q-10-8-9-14Q-3-15 1-9',teal);
      case 5:return p('M-6-12H6L4-7Q20 14 0 12Q-20 14-4-7Z',ivory,ochre)+l(-5,-6,5,-6,orange)+t(0,6,'米',jade,10);
      case 7:return at(0,0,b(-3,-13,6,21,blue,1)+b(-3,-11,6,4,gold,0)+p('M-3 8L0 14L3 8Z',ink),1,38);
      case 14:case 15:case 51:return p('M-13 5L0-10L13 5Z',gold,ochre)+l(-11,7,11,7,jade,3)+l(-11,10,11,10,orange,3);
      case 20:return p('M0-13L11-3L0 11L-11-3Z',orange,ink)+l(-11,-3,11,-3,ivory)+l(0,-13,0,14,ink,1);
      case 24:return p('M-11 5Q-9-16 7-5L11 5Z',blue)+l(-12,5,15,5,ink,3);
      case 26:return b(-9,-12,18,24,teal,2)+l(-6,-12,-6,12,ink)+l(-2,-6,6,-6,paper);
      case 30:return r(2,j=>at(5-j*10,2*j,p('M-4-11H4V6L-4 12Q-13 9-4 3Z',j?teal:blue,ink)+l(-3,-7,3,-7,paper)));
      case 35:return d(0,0,12,orange,ink)+l(-12,0,12,0,ink)+p('M0-12Q12 0 0 12Q-12 0 0-12','none',ink);
      default:return b(-13,-9,26,18,ivory,2,ochre)+l(6,-8,6,8,ochre,1,'3 2')+d(-3,0,5,teal);
    }
  }
  for(const [i,one,many,u,s,fee,ask,extra] of stalls){
    const price=n=>s==='¢'?n+'¢':s+n;
    add(amount,i,ask,[R('购买数量',1,6,2),fee?C('附加项',['不计入','计入'],1):C('顾客询问',['单价','合价'],1)],(n,k,show)=>{
      const sum=n*u+(k?fee:0),items=n+' '+(n===1?one:many),all=k&&n>1;
      const line=i===7?'How much did '+(k?items:'one '+one)+' cost?':'How much '+(all?'are ':'is ')+(k&&n>1?items:'one '+one)+'?';
      const first=i===7?(all?'They':'It')+' cost ':(all?'They are ':'It is ');
      const ans=fee?'Total'+(k?' with '+extra:'')+' = '+price(sum):first+price(k?sum:u)+'.';
      const art=bg()+b(0,0,360,33,ink,0)+fit(180,22,fee?(i===38?'3 pm  •  ':'')+items+'  +  '+(k?extra:'no extra'):line,334,paper,17)+
        b(14,46,147,99,mint,10)+t(87,66,price(u)+' each',jade,16)+r(n,j=>at(43+j%3*44,j<3?88:121,goods(i)))+
        p('M17 129H158L151 143H24Z',jade)+card(172,43,174,104)+r(7,j=>d(185+24*j,43,3,'#e8f1f1'))+
        fit(259,68,n+' × '+price(u)+' = '+price(n*u),163)+fit(259,90,fee?(k?(fee<0?price(-fee)+' off':extra+' +'+price(fee)):'—'):(i===63?'100¢ = $1':items),161,ochre,14)+
        l(181,99,337,99,teal,1,'3 4')+fit(259,128,show?(i===63?'$'+(sum/100).toFixed(2):'Total  '+price(sum)):'Total  ?',150,jade,20)+rail(n,0,1,6);
      return [art,items+' · '+(fee?(k?extra+' '+(fee<0?'−':'+')+price(Math.abs(fee)):'no extra'):price(u)+' each'),ans+' '+(i===63?price(sum)+' = $'+(sum/100).toFixed(2):fee?price(u*n)+(k?(fee<0?' − ':' + ')+price(Math.abs(fee)):'')+' = '+price(sum):'one '+one+' → it，'+many+' → they。')];
    });
  }
  // Compare readings on independent scales, always including the unit.
  for(const [i,label,a,z,lo,hi,q] of [
    [3,'Weather desk','Celsius','Fahrenheit',-10,30,'拖动左侧温度，右侧同步换算。切换电台，看播报中的数字和单位是否成对。'],
    [34,'March • wardrobe','Hill Town','Lake City',-5,25,'两城都在三月，湖城比山城暖 10°C。调整气温后给指定城市挑衣服。'],
    [42,'City forecast','June','July',10,28,'切换月份找出要播报的温度。试读同一城市七月的预报。'],
    [64,'Day and night','Day','Night',5,30,'调整白天温度，夜里低 8°C。换到第二天，比较同一天的昼夜读数。'],
    [77,'Weather log','Yesterday','Today',-10,30,'昨日 10°C。拖动今天的温度，观察何时该说 rose、fell 或 stayed the same。'],
    [86,'Lab notebook','Probe A','Probe B',-20,20,'刻度用十分之一摄氏度。改变读数，比较正负号和一位小数。']
  ]){
    const labels=i===64?['May 8','May 9']:[a,z];
    add(amount,i,q,[R(i===86?'十分之一度':'气温',lo,hi,i===86?-4:15,i===86?'格':'°C'),C('要播报的记录',labels)],(n,k,show)=>{
      const base=i===64?n+2*k:n;
      const vals=i===3?[n,n*1.8+32]:i===77?[10,n]:i===86?[n/10,(n+6)/10]:[base,base+({34:10,42:4,64:-8}[i])];
      const readings=vals.map((x,j)=>(i===86&&x>0?'+':'')+(i===86?x.toFixed(1):+x.toFixed(1))+(i===3&&j?'°F':'°C'));
      const change=n-10, clothes=vals[k]<12?'coat':vals[k]<23?'jacket':'T-shirt';
      const weather=i===77?(change===0?'It stayed the same.':'It '+(change>0?'rose':'fell')+' by '+Math.abs(change)+'°C.'):
        i===64?readings[0]+' by day, '+readings[1]+' at night.':i===34?'I’ll wear a '+clothes+'.':labels[k]+' • '+readings[k];
      const art=bg(sky)+fit(180,20,label+(i===64?' · '+labels[k]:''),326,blue,15)+r(2,j=>{
        const x=j*171+10,level=i===3?n:i===86?vals[j]*8:vals[j],h=12+(level+20)*.94,c=level>=10?orange:blue;
        const panel=b(x,29,164,116,j===k&&i!==64?ivory:paper,13,j===k&&i!==64?ochre:'none',2)+
          b(x+22,42,14,79,paper,7,ink,2)+d(x+29,121,12,c,ink,2)+b(x+25,121-h,8,h,c,4)+r(6,w=>l(x+39,50+12*w,x+44,50+12*w,ink,1))+
          fit(x+102,55,j?z:a,110,ink,14)+fit(x+102,89,readings[j],106,c===blue?blue:coral,24)+
          fit(x+102,120,i===34?(show?(vals[j]<12?'coat':vals[j]<23?'jacket':'T-shirt'):'Wear …'):i===3?(j?'°F':'°C'):i===77&&j?(show?(n===10?'=':n>10?'↑':'↓'):'?'):'●',96,jade,16);
        return i===64?panel:tap(1,j,panel);
      })+rail(n,0,lo,hi);
      return [art,labels[k]+' · '+(i===64?'day / night':readings[k]),weather+(i===3?'。':' ')+(i===3?'°F = °C × 1.8 + 32，同一温度有不同读数。':i===34?'本例约定低于 12°C 选大衣，达到 23°C 选短袖。':i===77?'by 后接变化量，to 后接结果。':i===86?'负号表示低于零度，记录保留到十分位。':'先对齐记录标签，再读温度和单位。')];
    });
  }
  const counting=[
    [2,'Site plan','width','gap',2,8,'m','测绘图的宽度为滑块值，另一段宽 10 米。差多少米？',n=>[n,10-n,'The second wall is '+(10-n)+' m wider.']],
    [9,'Birthday cake','candles','years',1,9,'','先看蜡烛，约定一岁一支。说出年龄，再核对。',n=>[n,n,'I am '+n+(n===1?' year':' years')+' old.']],
    [11,'Class vote','A • art','B • sport',1,9,'','十人各投一票。左右拖动票数，什么时候两项并列？',n=>[n,10-n,n===5?'A and B are tied.':(n>5?'A':'B')+' has more votes.']],
    [16,'Paper stars','have','need',1,10,'','目标十颗星。问同桌已有多少，还需要多少。',n=>[n,10-n,'We have '+n+' and need '+(10-n)+' more.']],
    [22,'My room','beds','chairs',1,5,'','房间的床可以增减，椅子有三把。分别用 There is 和 There are 描述。',n=>[n,3,'There '+(n===1?'is one bed':'are '+n+' beds')+' and there are three chairs.']],
    [23,'Model town','trees','houses',1,5,'','每栋模型小屋前种两棵树。调整小屋数后重新介绍。',n=>[n*2,n,'The model has '+n+' '+(n===1?'house':'houses')+' and '+2*n+' trees.']],
    [29,'Recipe • 2 cups per serving','servings','cups',1,5,'','一份用两杯果汁。改成四份，哪项是份数，哪项是用量？',n=>[n,2*n,'For '+n+(n===1?' serving':' servings')+', use '+2*n+' cups of juice.']],
    [31,'Family album','Mia','Ben',5,10,'yr','Ben is two years younger than Mia. 改动 Mia 的年龄，反推 Ben 的年龄。',n=>[n,n-2,'Ben is '+(n-2)+' years old. younger 要减去年龄差。']],
    [32,'Field notes','found','dug out',1,8,'','一共找到八件石器，改变已经挖出的件数。哪一个数始终不变？',n=>[8,n,'We found eight. '+(8-n)+' still remain in the ground.']],
    [44,'Food diary','apples each time','days per week',1,7,'','每次吃两个苹果，调节每周吃的天数，比较 How many 和 How often。',n=>[2,n,'Two apples each time, '+(n===1?'one day':n+' days')+' a week.']],
    [45,'Three pencils to start','more','in all',1,7,'','已有三支铅笔。拖动再添几支，看看 more 表示哪个量。',n=>[n,3+n,'Three plus '+n+' more makes '+(3+n)+' in all.']],
    [48,'Part-time job','orders','boxes',2,10,'','每单需一个盒子。试出刚够、多余、盒子不够的三种情况。',n=>[n,6,n>6?'Too many orders. There aren’t enough boxes.':n===6?'Just enough boxes.':'There are more boxes than orders.']],
    [49,'A $10 ticket','have','short by',1,10,'$','票价十美元。改变手头金额，用英语告诉朋友还差多少。',n=>[n,10-n,n===10?'I have enough.':'I’m $'+(10-n)+' short. Can I borrow $'+(10-n)+'?']],
    [53,'Nest log','first seen','now',1,6,'','首次见到三只幼鸟，随后又探出几只。更新现在的总数。',n=>[3,n+3,'Three at first, then '+n+' more. Now I see '+(n+3)+'.']],
    [65,'Dictionary • sheep','field A','field B',1,8,'','切换一只和多只。把变化留给数词和动词，观察名词拼写。',n=>[n,2,'There '+(n===1?'is one':'are '+n)+' sheep in field A and two sheep in B.']],
    [72,'Load test • kg','bag weight','can carry',2,9,'kg','背包本身重两千克。改变最大载重，背满后总重多少？',n=>[2,n,'It weighs 2 kg and can carry '+n+' kg. Full weight = '+(n+2)+' kg.']],
    [74,'Water log • two people','bottled','other water',1,8,'L','两人共喝两升瓶装水。加上瓶外的用水，再求人均。',n=>[2,n,'Including other water, that is '+((n+2)/2)+' L per person.']],
    [78,'Recycling • kg','Monday','Tuesday',1,9,'kg','改变周二数据，比较两天的平均值与当天记录。',n=>[3,n,'On average, we collected '+((3+n)/2)+' kg a day.']],
    [81,'Fundraiser','target','raised',2,10,'$','拖动实际筹款数。在超额、刚好和不足三种情况下读结果。',n=>[7,n,'We raised $'+n+'. '+(n===7?'We met our target.':n>7?'We beat our target by $'+(n-7)+'.':'We are $'+(7-n)+' short.')]],
    [89,'One seat per guest','guests','chairs',1,9,'','一人一座。改变人数，判断 enough 后面该接什么。',n=>[n,5,'There '+(n>5?'aren’t':'are')+' enough chairs for the guests.']]
  ];
  for(const [i,name,a,z,lo,hi,unit,q,read] of counting){
    const labels=[a,z];
    add(amount,i,q,[R(i===23?z:i===32?z:i===44?z:i===53?'new arrivals':i===72||i===74||i===78||i===81?z:a,lo,hi,Math.round((lo+hi)/2),[2,31,49,72,74,78,81].includes(i)?unit:''),C('先读哪一列',labels)],(n,k,show)=>{
      const [x,y,answer]=read(n),vs=[x,y],num=v=>unit==='$'?'$'+v:v+(unit?' '+unit:'');
      const art=bg()+b(0,0,360,34,ink,0)+fit(180,23,name,324,paper)+r(2,j=>{
        const left=10+173*j,m=vs[j],color=j?blue:jade;
        return tap(1,j,b(left,43,166,105,k===j?ivory:paper,10,k===j?ochre:'none')+fit(left+83,64,labels[j],155,color,15)+
          (i===9&&!j?b(left+14,111,138,12,orange)+r(m,k=>at(left+21+k*15,110,b(-3,-22,6,22,teal)+p('M0-23Q-6-26 0-35Q6-26 0-23',gold))):
           i===65?r(m,f=>at(left+25+(f%4)*37,79+24*Math.floor(f/4),l(-6,2,-6,10)+l(5,2,5,10)+b(-12,-6,23,14,paper,7,ink)+d(10,-4,6,ink)+d(11,-5,1,paper))):
           r(12,f=>b(left+16+(f%6)*23,75+23*Math.floor(f/6),19,19,f<m?color:'#e6eeed',4)))+
          fit(left+83,140,show||k===j?num(m):'?',149,ink,18));
      })+rail(n,0,lo,hi);
      return [art,labels[k]+' · '+num(vs[k]),answer+'  '+a+' → '+num(x)+' / '+z+' → '+num(y)];
    });
  }
  // Three-way wiring table. Two independent controls span all six permutations.
  function match(bank,records){
    for(const [i,headline,pairs,note] of records){
      const data=pairs.split('|').map(x=>x.split('=')),left=data.map(x=>x[0]),right=data.map(x=>x[1]);
      if(data.length!==3||new Set(right).size!==3||data.some(x=>x.length!==2))throw Error(pairs);
      const rand=(i%2)+1,deck=right.slice(rand).concat(right.slice(0,rand));
      add(bank,i,headline+' 点右侧一项接到第一行，交换下两条连线，让三项都读得通。',[C('第一行要连接',deck),C('下两条线',['顺接','交叉'],i%2)],(first,flip,show)=>{
        const rest=[0,1,2].filter(j=>j!==first);
        if(flip)rest.reverse();
        const order=[first,...rest],dest=order.map(v=>deck[v]),hits=dest.map((x,j)=>x===right[j]),ok=hits.every(Boolean),ys=[46,91,136];
        const art=bg()+b(0,0,360,24,ink,0)+fit(180,17,headline,334,paper,14)+
          r(3,j=>{
            const y=ys[j],end=ys[order[j]],c=show?(hits[j]?jade:coral):[ochre,blue,jade][j];
            const curve='M138 '+y+' C185 '+y+' 175 '+end+' 222 '+end;
            return p(curve,'none',paper,7)+p(curve,'none',c,3)+d(141,y,4,c)+d(219,end,4,c);
          })+
          r(3,j=>tab(72,ys[j],128,left[j],true,show?(hits[j]?mint:'#ffded1'):j===0?gold:paper)+
            tap(0,j,tab(288,ys[j],128,deck[j],j===first)))+
          tap(1,1-flip,tab(180,177,196,show?(ok?'✓  三项一致':'↕  调换下两条线'):'↕  调换下两条线',true,show&&ok?mint:sky));
        const read=left.map((v,j)=>v+' → '+dest[j]).join(' · ');
        return [art,read,(ok?'三组线索都匹配。':'再看 '+left[hits.indexOf(false)]+'，应接 '+right[hits.indexOf(false)]+'。')+note];
      });
    }
  }
  match(amount,[
    [1,'A peak 2 km above a lake at 500 m','lake level=500 m|above the lake=2 km|above sea level=2,500 m','湖面海拔 500 米。山顶高出湖面 2 千米，两段先统一单位再相加。'],
    [4,'At the school check-up','height=142 cm|weight=35 kg|age=11 years','厘米记身高，千克记体重，years 记年龄。'],
    [6,'A lost red bag','How much?=$8|Where?=by the door|Whose?=Ella’s','How much 问价，Whose 问归属。'],
    [8,'Ben has three pens. He is eight.','How old?=eight|How many pens?=three|Who?=Ben','How old 问年龄，How many 后保留可数对象。'],
    [10,'Three days on a farm with six hens','How long?=three days|How many?=six|What birds?=hens','days 是时长，six 数母鸡。'],
    [12,'Room 604 • two came, one left','room number=604|digits=three|change in group=one more','房间号码有三位。两人来一人走，人数净增一。'],
    [13,'$8 each. Two for $12? $14. Deal!','one item=$8|buyer suggests=$12|final for both=$14','Deal 紧跟 14，两件的成交价是 14 美元。'],
    [17,'I’m Tim. I’m ten. This is Class 4.','Your name?=Tim|How old?=ten|Which class?=Class 4','ten 是年龄，4 是班号。'],
    [18,'I turn nine! Join me at 3 on May 2.','age=nine|date=May 2|time=3 o’clock','turn nine 表示满九岁。on 接日期，at 接时刻。'],
    [19,'Our guests open two green boxes.','What colour?=green|How many?=two|What do they do?=open boxes','动作要读动词 open，不能只看名词和数字。'],
    [21,'60 jumps in 30 seconds','time=30 seconds|jumps=60|per second=2 jumps','in 说明这 60 次跳跃花了多少时间。'],
    [25,'Soft shoes • size 35 • $25','size=35|price=$25|why buy?=soft','soft 回答购买理由。没有货币符号的 35 在 size 后。'],
    [27,'We sorted six bags into four groups.','bags collected=six|categories=four|action=sorted','into 后面是分成的类别数。'],
    [28,'Have we got any oranges?','要问有无物品=any oranges|指定两个=two oranges|想问具体数目=How many?','any 在这里没有给出确数，回答 Yes, we have. 即可回应有无。'],
    [33,'Left at 7:30. Due at 8. In at 8:05.','departure=7:30|arrival=8:05|late by=5 minutes','迟到时长从规定到校时间算起。'],
    [36,'I had $10 and paid $7 for a pen.','The pen cost …=$7|I started with …=$10|I saved the …=$3 left','paid 的主语是人，cost 的主语是物。十元减七元还剩三元。'],
    [37,'A tower on a bridge','bridge length=610 m long|tower height=42 m high|road width=9 m wide','long 沿桥面，high 竖直，wide 横向。'],
    [39,'Banknote • 20 Canadian dollars','country=Canada|currency=CAD|number=20','加拿大元的标记是 CAD。20 是面额数值。'],
    [40,'Bread • 250 g • $4 • best before 7 May','price=$4|net weight=250 g|date=7 May','g 表示克，日期与重量分开。'],
    [41,'Train to York, May 3 • hike for 2 days','destination=York|by train on …=May 3|hiking for …=two days','to 后接目的地，for 后的数词给出持续时间。'],
    [43,'Three kinds of tea • two cups each morning','kinds=three|cups per day=two|frequency=every morning','此处 three kinds of tea 是三种茶，cups 对应每天的杯数。'],
    [46,'Ropes • A 2 m, B 5 m, C 4 m','longer than A only=C|the longest=B|the shortest=A','只比 A 长的是 C。B 比另外两根都长，用最高级。'],
    [47,'Two seals. Pip is heavier than Ted.','How many?=two|Who is heavier?=Pip|What animals?=seals','heavier than 的左侧是更重的那只。'],
    [50,'I came third among thirty runners.','place=third|runners=thirty|ahead of me=two','third 表示第三名，前面有两个人。'],
    [52,'Bingo • more than two, fewer than four','too few=two|fits both=three|too many=four','more than 和 fewer than 都排除端点。'],
    [54,'A key on a desk, two pens in a bag','Where is it?=on a desk|Where are they?=in a bag|What is missing?=no information','it 指一把钥匙，they 指两支笔。没有说什么丢了。'],
    [55,'Most owls, but only two bats, flew.','owls that flew=most|bats that flew=two|total bats=unknown','only two 修饰飞起来的蝙蝠，总数没有给出。'],
    [56,'Fort • built 1820 • 3 km away • 4 gates','year=1820|distance=3 km|number of gates=four','建造年份、距离、门数各有自己的参照对象。'],
    [57,'Gift shop • pen £4, cup $4, fan ¥4','pounds=pen|dollars=cup|yuan=fan','这家示例商店把 ¥ 标为人民币。三个 4 不能当成同一种货币。'],
    [58,'In 2022 we counted 32 nests on West Hill.','when=2022|what=32 nests|where=West Hill','数的是鸟巢，不能直接改成鸟的数量。'],
    [59,'A: 4 kg, $20. B: 3 kg, $25.','lighter=B|cheaper=A|extra cost of B=$5','新版轻一千克，价格增加五美元。'],
    [60,'A 20-min ride felt endless. Cost a fortune!','actual time=20 minutes|time felt=endless|exact fare=not given','a fortune 强调费用高，没有给出票价。'],
    [61,'Easy to pack. Only $9. Keeps tea hot.','convenience=easy to pack|price=$9|performance=keeps tea hot','Keeps tea hot 才是在说保温效果。'],
    [62,'$8 workshop • in 2 hours, I made 3 cups','time=2 hours|cost=$8|result=3 cups','in 2 hours 表示用时，made 后面是作品。'],
    [66,'US$3 + US$4 • CA$5','same unit total=US$7|separate amount=CA$5|one total needs=exchange rate','同币种可以先加，美元和加元相加还需要换算。'],
    [67,'Profile • top +800 m, floor −40 m','above sea level=800 m|below sea level=40 m|vertical range=840 m','正负号对应海平面的两侧，落差为 800 加 40 米。'],
    [68,'A park grew by 7 km² to 31 km².','before=24 km²|growth=7 km²|now=31 km²','by 接增量，to 接增加后的面积。'],
    [69,'At Green Club since 2021, 3 h a week','group=Green Club|start=2021|weekly service=3 hours','since 标出起点，每周三小时表示投入时长。'],
    [70,'In 2018 we planted 218 trees.','year=twenty eighteen|trees=218|action=planted','年份可按两组读，218 是树的棵数。'],
    [71,'About 80 families walked 5 km in 2 hours.','who=about 80 families|distance=5 km|time=2 hours','保留 about。这是家庭数的约数。'],
    [73,'Of 12 roads closed, 4 were in Elm Town.','all closed roads=12|in Elm Town=4|elsewhere=8','of 表示包含关系，小镇四条已经算在十二条内。'],
    [75,'Set up in 1998, now with 200 volunteers','founded=1998|volunteers=200|present marker=now','set up 对应成立年份，now 限定当前人数。'],
    [76,'Last seen wild in 1980. Six in care now.','last wild record=1980|in care=six|wild count now=unknown','没有近期野外数据，不能把照护中的六只当作野外数量。'],
    [79,'Guide aged 52 • 18 years • 300 visits','age=52|career=18 years|total visits=300','年龄、从业年数和累计次数量纲不同。'],
    [80,'2020: about 60. 2024: 70–90 deer.','2020=about 60|2024=70 to 90|exact 2024 count=not stated','区间保留上下限，不能用中点替换调查结果。'],
    [82,'Show at Park Hall • $6 • book ahead','venue=Park Hall|admission=$6|reservation=required','book ahead 是提前预约的要求。'],
    [83,'It’s £9. Would you take £6? £7? OK!','asking price=£9|first counteroffer=£6|sale price=£7','最后一次被接受的金额才是成交价。'],
    [84,'40 cm flute • high sound • first local find','size=40 cm|pitch=high|historical value=first local find','厘米描述尺寸，high 在 sound 前说明音高。'],
    [85,'A 9 km sea bridge cut travel from 50 to 20 min.','length=9 km|time now=20 min|time saved=30 min','from 和 to 给出通车前后的用时，相减得到节省的时间。'],
    [87,'Light from star A reaches B in four years.','from A to B=4 light-years|travel time=4 years|destination=B','光年是距离单位，四年是这束光在真空中传播所用的时间。'],
    [88,'Fresh soup • slow service • $8 • 3 stars','food=fresh|service=slow|bill and rating=$8 / 3 stars','fresh 评价汤，slow 评价服务。星级是综合评价。']
  ]);
  // An editable two-column sorting tray. Any of the sixteen partitions can be tried.
  const bins=[
    [0,'Pencil case','Sense actions','ruler|pen|smell|touch','文具可以收进笔袋，后两项在这里表示用鼻子和手做的动作。'],
    [3,'In the note','New examples','wash cups|water flowers|wash bikes|make tea','The note says “We use water to wash cups and water flowers.” 另举的用途要单独标记。'],
    [6,'Ball games','In the water','tennis|football|diving|swimming','先读项目名称。两项需要球，两项都在水里进行。'],
    [12,'Has wings','Has fur','duck|swan|cat|dog','The duck and swan have wings. The cat and dog have fur. 只按这段材料明说的特征。'],
    [14,'Food','Tableware','bread|soup|bowl|spoon','bowl 和 spoon 是盛取食物的物品。'],
    [16,'Fruit','Vegetables','apple|pear|carrot|cabbage','把餐盘分区，再用 These are … 介绍每一栏。'],
    [18,'School things','Toys','pencil|eraser|doll|toy car','按回收箱上的用途标签归还物品。'],
    [19,'Plants','Need to grow','grass|rose|light|water','给花园里的植物贴名签，再把生长所需的条件单列。'],
    [20,'Colour choices','On page 2','red|blue|a boat|two fish','Choose red or blue. Page 2 shows a boat and two fish.'],
    [26,'Buy','Already have','lanterns|sweets|fruit|flowers','We have fruit and flowers. Let’s buy some lanterns and sweets.'],
    [27,'Still needed','Ready','balloons|cake|cups|hats','Cups and hats are ready. We still need a cake and balloons.'],
    [34,'Round','Long','pea|onion|carrot|cucumber','The onion and pea look round. The carrot and cucumber look long. 按此处描述的外形整理。'],
    [37,'To eat','To drink','salad|rice|juice|tea','菜单中的 tea 表示茶饮。'],
    [38,'Found','Still missing','key|cap|watch|glove','Here are my cap and key. Where are my watch and glove?'],
    [40,'I can see','It needs','two leaves|a root|light|water','I can see two leaves and a root. The plant needs light and water.'],
    [45,'Predicted','Really saw','a fox|rain|a cat|sunshine','I expected rain and a fox. I saw a cat in the sunshine.'],
    [46,'Actions','Feelings','clapped|waved|excited|proud','I waved and clapped. I felt proud and excited.'],
    [50,'We will …','Bring …','draw|walk|paper|pencils','We will walk and draw. Bring paper and pencils. 一边是行动，一边是物件。'],
    [52,'Usually','Today','walk|cook|take a bus|eat out','I usually walk and cook. Today I’ll take a bus and eat out.'],
    [53,'In class','After school','science|art|chess|football','Art and science today. Football and chess after school.'],
    [55,'Looks','Hobbies','curly hair|tall|rowing|reading','先看外貌能直接看见什么，再问朋友喜欢的活动。'],
    [62,'Likes','Results','swimming|chess|first place|a silver medal','She likes chess and swimming. She took first place in May and won silver in June.'],
    [64,'Courses','When','art|coding|after lunch|on Friday','Art after lunch. Coding on Friday. 课程和上课时间分栏后再还原。'],
    [65,'Energy use','Saving energy','heat water|power lights|switch off|use daylight','区分用能的用途和减少用能的办法。'],
    [66,'In the room','Not there','two chairs|one desk|lamp|bed','There are two chairs and a desk. There is no lamp or bed.'],
    [67,'Reported','Not reported','high jump|relay|swimming|tennis','The report covers only the relay and the high jump. 没被报道不表示没有举行。'],
    [71,'Goals','Done','read ten|run a mile|read four|ran 500 m','I want to read ten books and run a mile. I read four and ran 500 m.'],
    [72,'I saw','I heard','red flags|white boats|drums|cheers','I saw white boats and red flags. I heard drums and cheers.'],
    [79,'Gave up','Others gained','a day off|family time|hot meals|a warm room','I gave up my day off and family time. Guests got hot meals and a warm room.'],
    [86,'Favourite','Also like','Mia: art|Kai: IT|Mia: PE|Kai: art','Mia likes art best and PE too. Kai likes IT best and also likes art.'],
    [88,'At what time?','For how long?','7:15 am|noon|half an hour|20 minutes','可用 at 连接时点，for 连接持续多久。'],
    [89,'How many?','What colour?','two cows|five hens|brown|white','Two brown cows and five white hens. 分类后再把颜色和对象配回去。'],
    [93,'Paper cutting','Ink wash','cut edges|folded paper|soft shades|watery hills','Cut edges on folded paper. Watery hills in soft shades. 看画面线索判断画法。'],
    [95,'Character','Looks','friendly|patient|thin|short hair','一个人是否耐心，需要相处才能了解。外貌可以直接观察。'],
    [98,'In the fridge','To buy','milk|eggs|jam|bread','Check first. We have eggs and milk. Buy bread and jam.'],
    [100,'Findings','Research spirit','a new star|a pattern|curiosity|persistence','They found a star and a pattern. Their work showed curiosity and persistence.'],
    [101,'Goals','Join in by …','clean ponds|safe nests|picking litter|making signs','We want clean ponds and safe nests. Join in by picking litter and making signs.'],
    [104,'Made of','How it works','wood|cloth|catches wind|turns a wheel','Wood and cloth form the model. It catches wind and turns a wheel.'],
    [107,'Effects','Recovery','roads closed|shops shut|roads repaired|shops reopened','按变化方向分开记录受影响的情况和后来恢复的情况。'],
    [110,'Photo caption','Call to act','fallen tree|flooded road|join the team|lend a hand','图注说画面里有什么，倡议邀请人参加行动。'],
    [114,'Body','Mood','shaking|smiling|happy|relaxed','My hands were shaking. I was smiling and felt happy and relaxed.'],
    [115,'How I felt','My own guess','tired|sleepy|a late night|a long trip','I felt tired and sleepy. Maybe it was the long trip and a late night. 把猜测与感受分开。'],
    [121,'In the talk','My predictions','turn|step back|jump|wave','I expected a jump and a wave. The speaker said, “Turn and step back.”'],
    [131,'Found at','Worn …','a tomb|a village|over a coat|at the waist','One belt was found in a tomb, another in a village. Both were worn at the waist over a coat.'],
    [132,'In the dish','When to dance','beans|rice|at weddings|at festivals','Rice and beans go in the dish. We dance at weddings and festivals.'],
    [141,'Landscape','Young people','quiet lake|bright hills|brave hearts|young dreamers','The lake is quiet. The hills are bright. Young dreamers have brave hearts.'],
    [144,'Volunteer work','Free time','sort books|guide guests|play tennis|watch films','Sort books and guide guests on duty. Play tennis or watch films after work.'],
    [148,'Geography','Customs','wide plains|high peaks|greet elders|share tea','地理栏写地表特征，习俗栏记录人们怎么做。'],
    [153,'Have read','Have seen live','Blue Door|Small Town|Ice Road|Two Hats','I read Blue Door and Small Town. I saw Ice Road and Two Hats on stage.'],
    [154,'I did','I saw','dug holes|planted trees|new shoots|green leaves','I dug holes and planted trees. Later, I saw new shoots and green leaves.'],
    [156,'My choice','Group decision','soup|tea|rice|juice','I wanted soup and tea. We agreed on rice and juice.'],
    [161,'Triggers','Feelings','an exam|a new class|worried|nervous','I felt worried about an exam and nervous in a new class.'],
    [164,'On screen','My takeaway','a lost map|a rescue|stay calm|ask for help','A map was lost. A rescue followed. I learnt to stay calm and ask for help.'],
    [165,'Qualities','Tasks','patient|careful|answer calls|check forms','What kind of person? 和 What do they do? 各查一栏。']
  ];
  for(const [i,a,z,words,q] of bins){
    const labels=[a,z],source=words.split('|'),order=[[2,0,1,3],[1,3,0,2],[3,2,0,1],[0,3,2,1]][i%4];
    const tokens=order.map(j=>source[j]);
    add(list,i,q+' 点词条可以换栏。',tokens.map((s,j)=>C(s,labels,j%2)),(...values)=>{
      const show=values.pop(),index=[0,0],errors=values.map((v,j)=>v!==Math.floor(order[j]/2)),total=errors.filter(Boolean).length;
      const art=bg()+r(2,j=>b(8+j*176,8,168,183,j?sky:mint,12)+b(8+j*176,8,168,32,j?blue:jade,9)+fit(92+j*176,29,labels[j],156,paper,15))+
        r(4,j=>{
          const k=values[j],x=92+176*k,y=61+index[k]++*36;
          return tap(j,1-k,b(x-76,y-15,152,30,show&&errors[j]?'#ffdfca':paper,7,show&&errors[j]?coral:'none')+
            fit(x+(k?8:-8),y+5,tokens[j],122)+t(x+(k?-62:62),y+5,k?'‹':'›',k?blue:jade,19));
        });
      return [art,labels.map((s,j)=>s+' × '+index[j]).join(' · '),(total?'再移 '+total+' 项。先看 '+tokens[errors.indexOf(true)]+'。':'两栏均已归好。')+labels.map((s,j)=>s+' → '+source.slice(2*j,2*j+2).join(', ')).join(' / ')];
    });
  }
  // In each document the field of interest and the line to quote can be changed independently.
  function reader(bank,entries){
    for(const [i,heading,source] of entries){
      const pairs=source.split('|').map(x=>x.split('=')),prompts=pairs.map(x=>x[0]),lines=pairs.map(x=>x[1]);
      if(lines.some(x=>!x)||pairs.length!==3)throw Error(source);
      const mix=[[2,0,1],[2,1,0],[1,2,0],[1,0,2],[0,2,1],[0,1,2]][i%6];
      const labels=mix.map(j=>lines[j]);
      add(bank,i,heading+' 切换要记录的栏目，再点原文，把有依据的一句摘进笔记。',[C('要查的内容',prompts),C('选作依据的原文',labels,mix.indexOf(1))],(j,k,show)=>{
        const hit=mix[k]===j,c=show?(hit?mint:'#ffded1'):ivory;
        const art=bg('#e1ecec')+card(10,8,340,125)+b(10,8,340,29,ink,7)+fit(180,28,heading,324,paper,15)+
          r(3,h=>tap(1,h,b(18,40+30*h,324,28,h===k?gold:paper,5)+d(32,54+30*h,9,h===k?ink:sky)+t(32,58+30*h,'ABC'[h],h===k?paper:blue,11)+fit(190,59+h*30,labels[h],292,ink,15)))+
          tap(0,(j+1)%3,b(10,143,340,51,c,7,show&&!hit?coral:teal)+fit(180,160,'‹  '+prompts[j]+'  ›',307,jade,14)+fit(180,183,(show?(hit?'✓ ':'× '):'')+labels[k],316,ink,16));
        return [art,prompts[j]+' → '+labels[k],(hit?'依据匹配。':'所选句子支持的是“'+prompts[mix[k]]+'”。')+'“'+prompts[j]+'”应摘录 '+lines[j]];
      });
    }
  }
  reader(list,[
    [1,'We need a pen and ONE of them.','限定范围=Blue bag or red bag.|另需物品=Also buy a pen.|一共买几件=Take two items home.'],
    [2,'Tea breaks','Mia 的同行人和地点=Mia and Jo at the park.|Leo 的同行人和地点=Leo and Nan at home.|共同饮品=Everyone has green tea.'],
    [7,'Postcards from two cities','Anna 的天气和衣着=Anna wears a coat in snowy Oslo.|Ben 的天气和衣着=Ben wears shorts in sunny Perth.|两人都带了什么=They both carry a map.'],
    [9,'Our meal plan','菜单种数=Rice, soup and noodles.|我喜欢的菜=I like the soup best.|家人偏好=Dad prefers noodles.'],
    [15,'Two Kims in my class','画画的同学=Kim Li draws animals.|踢球的同学=Kim Wu plays football.|姓氏相同的人=Kim Li sits with Ann Li.'],
    [22,'My school lunch','主食=I have rice.|蔬菜=There are carrots too.|缺项=No fruit today.'],
    [24,'At the book club','图书类别=It’s a travel diary.|内容=Two friends cross a desert.|读者感受=I love the last page.'],
    [28,'Our word cards','单元标题=Unit 4 • Wild animals.|带注记的词=Panda* is on page 6.|星号的意思=Starred words are for listening.'],
    [29,'After class','Lily 的两项安排=Lily swims and reads.|Ken 的两项安排=Ken runs and paints.|共同活动=Both play chess at lunch.'],
    [30,'Where are the toys?','厨房=Any in the kitchen? No.|卧室=In bed? Yes, a doll.|客厅=Two toy cars by the sofa.'],
    [32,'Library volunteers','岗位=Join us as a book guide.|服务现场=Meet by the front desk.|具体任务=Show readers the shelves.'],
    [33,'We both love winter','共同选择=We both choose winter.|Leo 的理由=Leo can skate then.|Mei 的理由=Mei loves the snow.'],
    [35,'How do you get to school?','Fay 通常的方式=Fay usually walks.|Sam 通常的方式=Sam takes the bus most days.|今天的特例=Today both came by car.'],
    [36,'Do you have a blue M?','小号的情况=Blue S is in stock.|目标尺码和颜色=Blue M is sold out.|同码不同色=Red M is available.'],
    [39,'Our neighbourhood hero','荣誉=She won a service award.|事迹=She recorded stories.|帮助对象=Young readers needed them.'],
    [41,'Open day leaflet','What?=Build a paper bridge.|When?=Join us after lunch.|Where?=Meet in the hall.'],
    [42,'An Australian visit','首都=Canberra is the capital.|此行重点城市=We spent a week in Sydney.|重点城市的活动=We sailed in the harbour there.'],
    [43,'A week of sport','校内课程=We learnt tennis in PE.|家中活动=I played chess with Mum.|比赛成绩=I came second in the relay.'],
    [44,'Be a reading buddy','招募岗位=We need reading buddies.|服务对象=First graders need our help.|任务=Read one story to a child.'],
    [51,'Who found it?','钥匙的目击人=Noa saw the keys by the gate.|笔的目击人=Sam spotted the pen in class.|无人确认的物品=No one has seen the watch.'],
    [56,'Year of the Rabbit display','画作=A rabbit painted in ink.|邮票=Postage paid, one yuan.|剪纸=A red rabbit cut from paper.'],
    [57,'Summer interview','出发日=We left on July 4.|返程日=We got home on July 8.|交通方式=We took the train both ways.'],
    [58,'Two cities','杭州=In Hangzhou we visited West Lake.|北京=We climbed a hill in Beijing.|两地都有的活动=We cycled in both cities.'],
    [60,'On the farm','Rita 的工作=Rita picks apples.|Jim 的工作=Jim feeds the hens.|共同工作=They both water the beans.'],
    [61,'Two questions at the festival','How do you feel?=A little tired.|What will you do?=I’ll watch a parade.|Who is with you?=My cousin Pat.'],
    [63,'Profile of a brown bear','栖息地=This bear lives in a forest.|食物=It eats berries and fish.|外形=It has thick brown fur.'],
    [68,'An owl in our story','住所=It lives in an old tree.|习性=It hunts at night.|食物=It eats small mice.'],
    [69,'Word map • Fuji','所在国家=The mountain is in Japan.|地貌类型=It is a volcano.|专名=The label reads Mount Fuji.'],
    [70,'Two calls','代转的信息=Leo says the bus is late.|回电人=I’m Leo. I’m calling back.|更新后的情况=It has arrived now.'],
    [73,'Class game FAQ','器材=Bring a soft ball.|场地=Play in the school yard.|规则=Pass before you move.'],
    [74,'A post about school','学科=My favourite is science.|时间=Our class starts at nine.|学习方式=We test ideas in pairs.'],
    [75,'About my home','首都与所在地区=Paris is in northern France.|语言=We speak French here.|个人信息=I’m Zoé and I live in Lyon.'],
    [78,'A local dish','历史=My grandparents made it in 1960.|材料=We use rice and beans.|味道=It tastes sweet.'],
    [81,'Ask the blogger','难度=Too hard? I think it’s easy.|费用=Worth $5? Yes, for me.|是否推荐=Go again? I’d love to.'],
    [82,'My host family','路程=It’s 12 km from school.|通勤时长=My trip takes 40 minutes.|住宿安排=I share a room with Jo.'],
    [83,'What does 20% mean?','调查区域面积=Forests cover 20% of the land.|抽样树木=20% of our trees are oaks.|调查人员=20% of our team are students.'],
    [84,'Reading journal','书名和作者=My Sky by Lea Wu.|故事角色=The pilot is a girl called Joy.|个人解读=To me the sky means freedom.'],
    [85,'Registration sheet','班级=Year 5, Class 2.|任课教师=Our teacher is Ms Ray.|登记学生=I’m Noor Lin.'],
    [92,'My first speech','障碍=I couldn’t find the right word.|应对=I drew a quick picture.|结果=The class understood me.'],
    [94,'The shopping list changed','最初计划=I listed apples and pears.|增删修改=I crossed out pears and added milk.|实际购买=I only got the apples.'],
    [97,'Why I paint','起因=Grandma’s pictures inspired me.|平日做法=I sketch every morning.|理想=I hope to illustrate books.'],
    [99,'Meet our new player','名字=Call me Alex Park.|位置=I play in goal.|特点=I move quickly.'],
    [102,'Lee and the bike club','Lee 受到帮助=Sam taught Lee to ride.|Lee 帮助别人=Lee taught a younger child.|共同经历=All three joined a ride.'],
    [103,'What made Jo react?','突然的声音=A bang made Jo jump.|朋友的出现=Jo waved on seeing Lin.|下雨=Jo opened an umbrella at the first drop.'],
    [105,'A narrow lane','问题=People got lost in the lane.|解决办法=Neighbours put up signs.|长远影响=Years later, more visitors came.'],
    [106,'Our school invention','试验=We tested the model.|公开设计=We shared the plans online.|实物交付=We sent ten kits to schools.'],
    [109,'Our reading log','读者=I’m Mia, the reader.|原作者=The book is by Nora Fox.|小组=I am in Group 6.'],
    [111,'Meet a writer','作家=Our guest is Li Mei.|作品=She wrote River Steps.|代表城市=She often writes about Nanjing.'],
    [112,'Three texts by a class writer','诗歌=Blue is a short poem.|戏剧=Two Dogs is a play.|小说=North is her first novel.'],
    [113,'Rail update','事件=The 9 am train is delayed.|原因=Snow has blocked the track.|回应=We have arranged a bus.'],
    [116,'Bamboo walk','植物特征=These stems have hollow centres.|用途=We make baskets from them.|文化含义=Here bamboo stands for strength.'],
    [117,'Keeping in touch','和祖父母=I phone Gran about school weekly.|和同学=I text Lin about sport daily.|最近的变化=Now I also email Gran photos.'],
    [118,'A character on display','字形说明=The shape looks like a hill.|书体=This is seal script.|作者归属=The writer is unknown.'],
    [119,'A profile in progress','有记录的事实=The school list names her captain.|本人的观点=She says she loves running.|暂缺证据=Someone thinks she won a medal.'],
    [120,'In the project index','项目名称=Project: Our Town.|作品题名=Story: Open Gates.|使用的语言=Written in English.'],
    [122,'Update notes','新增材料=We added sheets of coloured paper.|灯光效果=The light now fades slowly.|情节变化=The twins return home at last.'],
    [123,'Behind the short film','故事出处=Based on a family tale.|制作方式=Shot one frame at a time.|配乐出处=The score is by a local student.'],
    [124,'Volunteer map','需要=Visitors needed directions.|帮助=I showed them the way.|感受=I felt useful.'],
    [125,'Writer profile','作者=Our writer is Ada Wu.|作品名=Her book is called Light Rain.|风格=She uses short, lively sentences.'],
    [126,'A question in a space story','未知问题=Is anyone on the moon base?|提问缘由=We heard a voice on the radio.|检查方法=We can ask for a reply.'],
    [127,'English week','参加项目=I interviewed a classmate.|练到的能力=I practised asking questions.|感受=I felt more confident.'],
    [128,'A fictional space station','首批货运=Supplies reached it in April.|首次载人到访=The first crew arrived in May.|后续补给=More cargo came in June.'],
    [129,'Design a space mission','任务目的=Study clouds from above.|人员=Two astronauts will go.|日常任务=They will take pictures daily.'],
    [133,'A book swap','交换双方=Jo and Lee traded books.|谁出运费=Jo paid for delivery.|谁承担包装成本=Lee bought the boxes.'],
    [135,'An evening of talks','组织者=Organised by the Art Club.|主持人=Hosted on stage by Sara.|受邀者=All parents are welcome.'],
    [136,'Our street survey','噪声来源=Loud engines kept us awake.|空气污染来源=Smoke rose from chimneys.|水污染来源=Waste flowed into a stream.'],
    [137,'My week offline','停用前=I checked messages every hour.|停用中=Without my phone, I read more.|恢复后=Now I only check after school.'],
    [138,'Following a wrapper','来源=A wrapper fell from a bin.|传播路径=The wind carried it downhill.|到达地点=It landed in a pond.'],
    [139,'A space poster','背景资料=Introduce the mission first.|图示要求=Draw the flight path.|说明材料=Explain what the crew learnt.'],
    [140,'Wetland day','保护对象=Our marsh needs protection.|共同主张=Keep our wetlands clean.|具体活动=Join a walk on Sunday.'],
    [143,'Notes for travellers','气候=Summers are warm and dry.|住处和交通=Stay at a hotel near the train.|语言=People here speak Italian.'],
    [145,'Two student reviews','第一首的乐器与感受=On Dawn I felt calm playing flute.|第二首的乐器与感受=On Noon the drums made me smile.|共同评价=Both pieces were fun to play.'],
    [146,'An invention interview','发明者=My aunt May designed the tool.|年代=It was in the 1990s.|影响=It saved our team time.'],
    [147,'A tower by the river','建造目的=Built to watch the river.|构造=It has three square floors.|材料=The walls are brick.'],
    [150,'Our school games','首届=Our first games were in 2001.|新增项目=We added the relay in 2007.|首次合办=We partnered with Hill School in 2012.'],
    [151,'Packing for a day out','出发时间=Meet at eight on Saturday.|交通=We’ll take the coach.|行李=Pack a hat and a notebook.'],
    [152,'A student musician','经历=At ten she joined the band.|代表作=Her best-known work is Wind Hill.|贡献=She started a free music club.'],
    [158,'Gifts on the wrong desks','原定用途=A pen for Sam, a ball for Kim.|新消息=Sam and Kim swapped seats.|实际结果=Kim got the pen by mistake.'],
    [159,'A station building','风格=A modern design.|特征=Tall, narrow windows.|材料=Steel and glass.'],
    [163,'Guess our visitor','确定线索=Our guest works with animals.|有根据的推测=She may be a vet.|仍缺信息=Her name will be revealed later.']
  ]);
  match(list,[
    [4,'Our solar system','Sun=star|Earth=planet|Moon=natural satellite','专名确定是哪一个，类别说明它属于哪一类。'],
    [5,'Products on our farm','cow=milk|hen=eggs|wheat=flour','先看提供者，再读产物。面粉由小麦磨成。'],
    [8,'I saw 3 hens, 1 cow and 2 pigs.','pigs=●●|hens=●●●|cow=●','先找名词，再数对应的记号，不能照着报数次序抄。'],
    [10,'A word web for apple','colour=red|another fruit=pear|category=fruit','red 描述外观。pear 和 apple 是同类词。'],
    [13,'At the culture fair','Go=black stones|tai chi=slow movements|Peking opera=opera costume','围棋用棋子，太极活动展示动作，京剧展品有戏服。'],
    [17,'2 slices, 3 tomatoes and 1 egg','bread=two slices|vegetable filling=three tomatoes|other filling=one egg','slices 数面包片，另外两项按原料件数记。'],
    [23,'Read the signs','library=Keep quiet|glass door=Push here|park lawn=Keep off grass','看地点再读祈使句。草地上的标志限定草坪。'],
    [25,'Menu headings','main dish=rice bowl|soup=tomato soup|dessert=apple pie','先读栏目，再把菜名放回相应位置。'],
    [31,'Art → Lunch → PE → Maths','after art=lunch|after lunch=PE|after PE=maths','三条都只沿时间表走一格。'],
    [47,'Our holiday menu','festival=Christmas|evening meal=dinner|drink=Coke','dinner 表示正餐，这份菜单里是晚餐。'],
    [48,'Food labels','food group=vegetable|container=a bottle of|an example=carrot','a bottle of 计量容器，还需要说明装的是什么。'],
    [49,'Our visit','city=Shanghai|place to visit=museum|sports hall=gym','city 给城市名称，gym 指运动场所。'],
    [54,'Timetable and school bag','PE=physical education|IT=information tech.|ID card=identity card','IT 中的 tech. 是 technology 的缩写。'],
    [59,'At the market','exchange=a book for a pen|cash=three coins|mobile payment=phone app','物物交换不涉及本例里的钱币或手机支付。'],
    [76,'One connected ocean','all salt waters here=global ocean|named ocean=Pacific|continent=Asia','太平洋是全球海洋的一部分，亚洲是洲。'],
    [77,'Where should I look?','word stress=sound guide|a verb pattern=usage notes|new words=word list','重音看语音，搭配看用法，单词查词表。'],
    [80,'Our school show','material=coloured paper|food=rice cakes|craft=paper lantern','纸是材料，纸灯笼是作品。'],
    [87,'A birthday party','gift=a wrapped doll|food=birthday cake|decoration=balloons','按本场聚会的用途理解物品名。'],
    [90,'I had noodles and milk for breakfast.','dish=noodles|meal=breakfast|drink=milk','for breakfast 表示这是哪一餐。'],
    [91,'Around town','person=driver|vehicle=bus|place=station','谁在工作、开什么车、在哪里各问一栏。'],
    [96,'Sort the menu','drink=apple juice|snack=a cookie|staple=rice','按这份菜单的供应方式归类。'],
    [108,'On a school trip','action=run|snack=biscuit|feeling=tired','run 在这里是动作，tired 表示感受。'],
    [142,'Trip $10, books $5, gifts $3','a train ticket=$10 jar|a new story=$5 jar|a present=$3 jar','先把购买对象配回旅行、读书、送礼三个目标。'],
    [149,'A river festival','waterway=River Lin|celebration=Lantern Day|performers=Hill Team','专名 River Lin 指河流，Hill Team 指参与表演的团队。'],
    [155,'Map • 2 million km², 4,000 m, 8 islands','area=2 million km²|depth=4 thousand m|island count=eight','示例地图把面积写成百万平方千米，深度用米，岛屿数不带长度单位。'],
    [157,'Index • Spring Fair, City Library, Old Maps','event=Spring Fair|institution=City Library|book title=Old Maps','这里的 Old Maps 是书名。需要年代时还要另查历史时期。'],
    [160,'Architecture word bank','action=build|style=modern|material=stone','build 说做什么，modern 描述风格，stone 说明用料。'],
    [162,'Shopping bags','reduce=take fewer|reuse=use again|recycle=make new pulp','先少用，再重复使用，制成纸浆属于回收处理。'],
    [166,'At a writing desk','tool=brush|used up=ink|surface=paper','毛笔用于书写，墨在使用中消耗，纸是这里的书写表面。']
  ]);
  for(const i of [11,21]){
    const labels=['red','blue','green'],colors=[coral,blue,jade];
    add(list,i,i===11?'把一件物品重新涂色，点色块统计还有多少件同色物品。':'先给风筝选颜色，再点色块找同色的物品。',[C('风筝的颜色',labels),C('想查的颜色',labels,1)],(a,k,show)=>{
      const group=[a,1,2,0,1,2],names=['kite','ball','book','pen','cup','cap'],found=names.filter((_,j)=>group[j]===k);
      const art=bg()+r(6,j=>{
        const c=colors[group[j]],pic=[
          p('M0-16L18 0L0 19L-18 0Z',c)+l(-17,0,17,0,paper)+l(0,-14,0,21,ink,1),d(0,0,18,c)+p('M-10-15Q10 0-10 15','none',ivory,2),
          b(-15,-18,30,36,c)+l(-9,-17,-9,17,paper),at(0,0,b(-4,-20,8,36,c,1)+p('M-4 15L0 20L4 15Z',ink),1,40),
          d(13,-1,9,'none',c,5)+b(-15,-15,30,32,c),p('M-18 8Q-15-20 6-10L15 8Z',c)+l(-18,8,20,8,ink,3)][j];
        return at(68+j%3*112,33+75*Math.floor(j/3),tap(j?1:0,j?group[j]:(a+1)%3,b(-48,-27,96,71,show&&group[j]===k?gold:paper,10)+pic+t(0,37,names[j])));
      })+r(3,j=>tap(1,j,b(17+j*112,160,102,33,colors[j],8,k===j?gold:paper,k===j?4:1)+t(68+j*112,182,labels[j],paper,15)));
      return [art,'The kite is '+labels[a]+'. Find all the '+labels[k]+' things.',found.length+' · '+found.join(', ')+'. '+(found.length===1?'One item is ':found.length+' items are ')+labels[k]+'.'];
    });
  }
  {
    const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
    add(list,130,'示例国情卡写着 Wet from November through March。拖动月份，跨年后还在雨季吗？',[R('月份',1,12,12),C('我的判断',['wet','dry'])],(m,k,show)=>{
      const wet=j=>j>=11||j<=3,read=wet(m)?'wet':'dry';
      return [bg()+r(12,j=>{
        const a=j*Math.PI/6,x=180+119*Math.sin(a),y=83-64*Math.cos(a);
        return tap(0,j+1,b(x-22,y-12,44,24,m===j+1?gold:show?(wet(j+1)?sky:ivory):paper,7,m===j+1?ink:'none')+t(x,y+5,months[j],ink,13));
      })+t(180,79,months[m-1],ink,22)+t(180,101,show?read:'?',blue,16)+rail(m,0,1,12),months[m-1]+' → '+['wet','dry'][k],(k===+!wet(m)?'相符。':'再查起止月份。')+'Nov, Dec, Jan, Feb, Mar 共五个月，through 包括三月。'];
    });
  }
  add(list,134,'海报写着 Spend $20 or more by card, save $4。试出能享受优惠的最低金额，再换支付方式。',[R('消费',15,25,19,'$'),C('支付',['cash','card'],1)],(n,k,show)=>{
    const discount=n>=20&&k?4:0;
    return [bg()+card(24,11,312,135)+fit(180,40,'$4 off  •  $20+ by card',284,jade,20)+b(47,58,266,14,sky)+b(47,58,266*(n-15)/10,14,teal)+l(180,51,180,80,ink)+t(180,96,'$20')+
      fit(180,130,'$'+n+'  ·  '+['cash','card'][k]+' → '+(show?'$'+(n-discount):'?'),290,ink,20)+rail(n,0,15,25),'Spend $'+n+' · '+['cash','card'][k],(discount?'Save $4.':n<20?'Below $20.':'Card only.')+' Pay $'+(n-discount)+'. 金额和支付方式需要同时满足。'];
  });
  // Timeline editor. Tap a scene to put it first, or flip the later pair.
  // Fictional people and dated examples practise reading, not historical recall.
  const strips=[
    [0,'A trip to the lake','7 am=We took a bus.|9 am=We reached the lake.|noon=I felt happy there.','前两句交代行动，最后一句补自己的感受。'],
    [1,'A writer’s life','1990=She learnt to read.|2002=She wrote a story.|2020=She opened a library.','成长、创作、公共服务三个段意沿时间线分开。'],
    [2,'How we sent our news','1980=We posted a letter.|2005=We sent an email.|2021=We shared a video.','年份和每次传递消息使用的方式成对移动。'],
    [3,'What did the two clocks show?','7:10=The bell rang.|7:15=The door opened.|7:20=Class began.','比较两张时刻卡，再把开始上课放在最后。'],
    [4,'I left after I packed but before it rained.','packed=I filled my bag.|left=I went out.|rained=The rain started.','after 的事件更早，before 的事件更晚。'],
    [5,'A time line for our school trip','Mon=We planned.|Tue=We visited a farm.|Wed=We wrote about it.','时间轴能还原经历，分类图适合按类别整理。'],
    [6,'Colour pattern • red, gold, blue, repeat','red=A red kite.|gold=A gold sun.|blue=A blue boat.','第二次也是红、金、蓝，按重复单元核对。'],
    [7,'One apple tree across three chapters','Ch. 2=Pink flowers open.|Ch. 4=Tiny apples form.|Ch. 6=The apples ripen.','注意是同一棵树。花后结果，果实逐渐成熟。'],
    [8,'Before school','6:40=I got up.|7:05=I had breakfast.|7:25=I left for school.','读小时和分钟，再把起床、早饭、出门串起来。'],
    [9,'A wet coat','last night=I washed my coat.|overnight=I hung it up.|this morning=It was dry.','昨夜是动作，今早是看到的结果。'],
    [10,'A sheet of paper','first=A flat sheet.|then=A paper boat.|finally=A wet boat.','持续追踪同一张纸，最后的状态不能提前。'],
    [11,'A family festival','May 1=We met at dawn.|at noon=We ate rice cakes.|after lunch=We flew kites.','复述时分别保留日期、节日食品与活动。'],
    [12,'The red scarf replaced the blue hat.','first=A blue hat.|next=A red scarf.|last=A green coat.','replaced 后面是被替换的物品。'],
    [13,'Party photos','May 3, 4 pm=We made a sign.|May 4, 2 pm=Guests arrived.|May 4, 3 pm=We cut the cake.','先比较日期，再在同一天比较时间。'],
    [14,'One busy day','8 am=I drew a map.|2 pm=I visited the park.|7 pm=I shared my pictures.','上午和下午的钟点不能只按数字排。'],
    [15,'Five friends. Two left, then one more.','five=Everyone was there.|three=Two went home.|two=One more left.','每次从上一步人数中扣去离开的人。'],
    [16,'Our plans for York','first=Arrive in York.|then=Visit the museum.|after that=Have tea.','then 接在到达之后。去博物馆是第一项当地活动。'],
    [17,'I ate before I washed up and went out.','first=I had my meal.|next=I did the dishes.|last=I left the house.','I ate before I washed up. 先吃饭，再洗碗。'],
    [18,'How did we find the room?','problem=No room number.|request=Which room is it?|reply=It’s Room 4.','先发现缺少房号，才有请求和答复。'],
    [19,'Yesterday in town','9 am=Books at the library.|noon=Lunch at the café.|3 pm=Games in the park.','上午去图书馆，下午去公园，地点随行动移动。'],
    [20,'Weekend diary','Sat am=We packed.|Sat pm=We camped.|Sun am=We went home.','先按星期，再按同一天的时段。周末出去露营是概要。'],
    [21,'On the stage','at first=I felt nervous.|then=My friend waved.|at last=I felt calm.','第一次和最后一次感受不同，保留转折处的动作。'],
    [22,'Why is the ball in the photo?','first=Mai held a camera.|next=Ben threw the ball.|just then=Mai took a photo.','照片记录的是球被抛出之后的瞬间。'],
    [23,'A bean in a clear cup','day 1=A dry bean.|day 4=A root appeared.|day 8=Two leaves opened.','日期是在这次课堂观察中记录的，不能推成固定天数。'],
    [24,'A film started at 6 pm.','5:40=Our bus was late.|6:00=The film began.|6:10=We arrived.','抵达时已开映十分钟，不能把到场时间当成开始时间。'],
    [25,'Who came back?','first=The fox arrived.|then=The owl called.|again=The fox returned.','狐狸两次出场，按事件计三次，按角色计两个。'],
    [27,'I ran. I stopped. After that, I waved.','first=I ran.|next=I stopped.|after that=I waved.','After that 紧接着的是停下之后的挥手。'],
    [28,'After school','3:30 pm=Read in class.|4:00 pm=Leave school.|4:30 pm=Walk the dog.','对准给定时刻，再读对应动作。'],
    [29,'At the seaside','first=We saw the sea.|then=We built a castle.|finally=We packed up.','用 then 连接中间环节，用 finally 收尾。'],
    [30,'I moved after May, before school started.','May=I visited a new town.|June=We moved there.|Sept=I started school.','搬家发生在五月之后、开学之前。'],
    [31,'A sunflower in my diary','week 1=A shoot appeared.|week 3=The stem grew taller.|week 10=A flower opened.','依照这份观察日记，先看芽，再看茎与花。'],
    [32,'Fruit salad','first=Wash the fruit.|then=Mix in yoghurt.|finally=Serve the salad.','食材是 fruit 和 yoghurt，动作是 wash、mix、serve。'],
    [33,'A fictional flight plan and report','May 2=Lin planned a walk.|May 3=Jo checked the suit.|May 4=Lin stayed inside.','原计划不能写成已经完成的舱外活动。'],
    [34,'It is now March 10.','winter break=We went to Harbin.|yesterday=We sorted photos.|today=We made an album.','旅行是寒假经历，昨天才开始整理照片。'],
    [35,'A school athlete','2019=Kai joined the team.|2021=Kai won a medal.|2022=Kai became captain.','年份修饰各自的成果，不把获奖和任队长写在同一年。'],
    [36,'Late because of the rain','8:00=It began to rain.|8:05=Rain slowed our bus.|8:30=We arrived late.','第二条明确写出雨使车变慢。仅凭先后关系无法证明原因。'],
    [37,'The village bridge','began=Work started.|grew=More paths opened.|result=Trade increased.','把开端、发展、影响写在三个位置。'],
    [38,'I thought the coat was a bear.','first=I saw a dark shape.|then=I shouted “Bear!”|later=It was a coat.','“熊”是当时的误判，看清后的结论是外套。'],
    [39,'Sources about a traveller','2001 diary=Li began the trip.|2002 letter=Li reached the lake.|2004 book=Li described the trip.','每项经历同时保留日期与来源，出版时间不用作出发时间。'],
    [40,'What happened last weekend?','Sat morning=I borrowed a bike.|Sat noon=The tyre went flat.|Sun morning=I returned the bike.','轮胎漏气在借车和还车之间。'],
    [42,'When do you practise?','before school=I read aloud.|at school=I ask a question.|after school=I write a note.','before 和 after 都以学校活动为参照。'],
    [43,'A night shift','Mon 22:00=Start work.|Tue 01:00=Take a break.|Tue 06:00=Finish work.','跨午夜后进入星期二，整班从开始到结束共八小时。'],
    [44,'Help on a rainy day','trouble=Sam had no coat.|help=I lent Sam a coat.|result=Sam stayed dry.','分清帮助的动作和动作带来的结果。'],
    [45,'Chapters in a winter story','Nov=The birds arrived.|Dec=The lake froze.|Jan=The birds left.','故事跨年。一月在这里排在十二月之后。'],
    [46,'How did Bo gain confidence?','first=Bo tried one line.|then=Bo spoke to a friend.|finally=Bo addressed a class.','一次试一句、向同伴说、再向全班说，难度逐步上升。'],
    [47,'A race diary','before=I was worried.|during=I enjoyed the run.|after=I learnt to be patient.','赛后反思和当时感受分开。'],
    [48,'My first attempt at a kite','1=I held the string.|2=I began to run.|3=The kite rose.','手里的线、起跑、升起是首轮尝试的三个画格。'],
    [49,'Review of an imaginary film','1980=The story appeared.|1995=The film opened.|2022=It returned to cinemas.','第一项是故事来源，后两项才是首映和重映。'],
    [50,'Cycling around town','at first=We rode slowly.|halfway=We stopped for water.|at last=We got to the park.','halfway 标示路程中段。'],
    [51,'A choice at the fork','first=Jo lost the map.|next=Jo saw two paths.|decision=Jo chose the left one.','chose 是做出决定的标志。'],
    [52,'A festival weekend','before=We made lanterns.|on the day=We lit them.|after=We packed them away.','制作、点亮和收起分别属于节前、当天与节后。'],
    [53,'A club newsletter','2008=Our club opened.|2011=We held a fair.|2020=We moved online.','核对 used to 和 now 所指的阶段，按日期修正里程碑。'],
    [54,'Reading again','first read=I disliked the ending.|a year later=I read it again.|now=I find it hopeful.','再次阅读改变了看法，第一次的评价不能代替现在。'],
    [55,'The man in the blue cap','May=A man helped Kim.|June=Kim saw his blue cap.|July=They met again.','his 和 again 把后两次记录与第一次帮助联在一起。'],
    [56,'At a restaurant','before eating=We read the menu.|during lunch=We ate noodles.|after eating=We paid the bill.','menu 用来点菜，bill 是餐后结账的账单。'],
    [57,'Remember to send a card.','last week=I bought a card.|now=I remember buying it.|tomorrow=I must send it.','remember doing 回忆做过的事，remember to do 提醒待办。'],
    [58,'A three-day forecast • low to high','May 2=12°C to 20°C|May 3=11°C to 19°C|May 4=15°C to 22°C','一张卡上的高低温属于同一天，不能跨天拼接。'],
    [59,'Field notes of a mountain team','2012=We mapped the trail.|2015=We measured snow.|2018=We counted plants.','按记录分别核对制图、测雪和植物调查的年份。'],
    [60,'Two friends argued.','argument=I felt angry.|apology=I felt sorry.|reunion=I felt relieved.','冲突、道歉、重聚对应三种不同感受。'],
    [61,'It felt like a year!','3:00=I began to wait.|3:05=It felt endless.|3:10=The bus came.','实际等候十分钟。a year 用来夸张感受。'],
    [62,'Our science club','discovered=We noticed a pattern.|invented=We built a new tool.|applied=We used it at school.','发现已有规律、发明工具、把工具用于实际是不同环节。'],
    [63,'A fictional ancient town','c. 500 BC=A wall was built.|400 BC=A gate was added.|c. 250 BC=A tower was raised.','公元前较大的年份较早，c. 代表大约。'],
    [64,'Notes from an imaginary town','1710=The school opened.|1720s=New words spread.|1750=The dictionary came out.','1720s 表示十年范围，语言变化用了一个阶段。'],
    [65,'Field trip poster','8 am=Leave school.|9 am=Reach the farm.|10 am=Draw a map.','leave 表示出发，reach 表示抵达，活动在抵达后展开。'],
    [66,'Story of a small plane','2004=The idea took shape.|2009=The team built one.|2012=Flights began.','有了构想、制成样机与投入服务是不同节点。'],
    [67,'Two people called Jan','2040=Jan I left Earth.|2065=Her son was born.|2090=Her grandson Jan flew.','同名不表示同一人，第三项是第一位 Jan 的孙子。'],
    [68,'The lost puppy','Fri morning=I found a puppy.|Fri afternoon=I put up a sign.|days later=Its owner came.','前两件事同日发生，days later 把时间推到几天后。'],
    [69,'A fictional railway exhibit','2005=Line A opened.|2015=Line B ran faster.|2020=Line B went driverless.','技术变化发生在 B 线，不能移给更早开通的 A 线。'],
    [70,'Our kitten’s diary','1 month=It walked to me.|2 months=It chased a ball.|3 months=It climbed a chair.','这是同一只小猫的观察记录，年龄不是所有小猫的统一时间表。'],
    [71,'A change on our street','2018=Trees were planted.|2020=More birds appeared.|2022=A shop opened.','鸟先增多，后来开的店无法解释更早的变化。树木只是可能原因。'],
    [72,'A book in three editions','first=Copied by hand.|later=Printed on paper.|now=Read on a screen.','前两项说明制作方式，最后一项说明阅读方式。'],
    [73,'I read while Jo drew. Then we left.','9:00=I started reading.|9:05=Jo drew as I read.|9:30=We both left.','while 表示中间有重叠，第二件事开始时第一件仍在继续。'],
    [74,'No diary entry on Tuesday','Monday=We arrived.|Tuesday=No record.|Wednesday=We visited a farm.','保留记录空白，不能把星期三的活动推到星期二。'],
    [75,'Three homes','as a child=I lived in Xi’an.|at sixteen=I moved to Wuhan.|now=I live in Beijing.','时间词和居住地一起读，现住地不能提前。'],
    [76,'Our wind cart','attempt=We tested a sail.|limit=It would not turn.|progress=We added steering.','最后一步改进了转向。材料未说明已经解决所有问题。'],
    [77,'Old objects • sample labels','200–250=a bowl|400–450=a lamp|700–750=a mirror','按互不重叠的年代区间排序，区间不能缩成一个年份。'],
    [78,'Our town hall','1910=Work began.|1913=The hall was finished.|1998=It reopened.','重新开放的年份晚于建成。'],
    [79,'Three stages of a memory','long ago=I watched Dad cook.|later=I helped him.|these days=I cook for him.','三种时间短语串起旁观、协助和亲手做。'],
    [80,'Born in 2000 • on each birthday','age 6=2006, first lesson.|age 12=2012, first show.|age 20=2020, first tour.','以生日当天为准，出生年份加年龄即可核对。'],
    [81,'I waited until the bell rang.','from 8=I waited.|at 9=The bell rang.|right away=I went inside.','from 标起点，until 标界限，铃响触发进入。'],
    [82,'I left after I had found my keys.','first=I searched my bag.|then=I found the keys.|finally=I left.','句子先说离开，实际先找到钥匙。'],
    [83,'Family biography','1968=She was born.|1980s=She studied art.|1992=She held a show.','1980s 指 1980 至 1989 年之间，保留年代精度。']
  ];
  for(const [i,headline,facts,note] of strips){
    const pairs=facts.split('|').map(s=>s.split('=')),times=pairs.map(s=>s[0]),actions=pairs.map(s=>s[1]);
    const deck=[[2,0,1],[1,2,0],[2,1,0],[1,0,2]][i%4],options=deck.map(j=>actions[j]);
    add(events,i,headline+' 可先查原始记录，再选第一件事，交换后两件事。',[C('放在开头',options),C('其余两帧',['顺放','倒置'],i%2),C('记录',['编辑顺序','查原始记录'])],(k,rev,raw,show)=>{
      const rest=deck.filter(j=>j!==deck[k]);if(rev)rest.reverse();
      const order=[deck[k],...rest],check=order.findIndex((j,h)=>j!==h);
      if(raw){
        const log=bg(ivory)+b(0,0,360,31,ink,0)+fit(180,21,headline,332,paper,15)+r(3,j=>{
          const y=55+39*j,h=deck[j];
          return tab(62,y,110,times[h],true,mint)+fit(233,y+5,actions[h],217,ink,15)+l(131,y+14,340,y+14,teal,1);
        })+tap(2,0,tab(180,175,198,'返回我的时间线',true,sky));
        return [log,deck.map(h=>times[h]+' · '+actions[h]).join(' / '),'按日期、连接词或故事中的动作变化复原先后。'+note];
      }
      const art=bg()+b(0,0,360,31,ink,0)+fit(180,21,headline,332,paper,15)+l(112,50,112,136,teal,3)+r(3,j=>{
        const y=55+j*39,h=order[j],c=h===j?jade:coral;
        return tap(0,deck.indexOf(h),fit(50,y+5,times[j],94,jade,15)+d(112,y,11,show?c:j?teal:ink)+t(112,y+4,show?(h===j?'✓':'×'):j+1,paper,13)+
          tab(238,y,219,actions[h],show||!j,show?(h===j?mint:'#ffe0cb'):gold));
      })+tap(1,1-rev,tab(180,176,210,'↕  交换第二、三帧',true,sky));
      return [art,order.map(h=>actions[h]).join(' '),(check<0?'时间线完整。':'查 '+times[check]+'，应为 '+actions[check]+' ')+note];
    });
  }
  for(const i of [26,41]){
    const days='Mon Tue Wed Thu Fri Sat Sun'.split(' '),months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
    add(events,i,i===26?'从周六出发，按固定天数跳三次。落到下周后还能接着说吗？':'先从十二月跨年，再切换到星期日。改变跳过的间隔，观察首尾如何衔接。',[R('每次前进',1,4,2),C('循环表',i===26?['从周六','从周五']:['月份','星期'])],(n,k,show)=>{
      const a=i===26||k?days:months,start=i===26?5-k:a.length-1,steps=Array.from({length:4},(_,j)=>(start+j*n)%a.length);
      return [bg()+r(a.length,j=>{
        const angle=j*2*Math.PI/a.length,x=180+125*Math.sin(angle),y=81-62*Math.cos(angle);
        return b(x-22,y-12,44,24,steps[0]===j?gold:steps.includes(j)&&show?mint:paper,9,j===steps[3]&&show?jade:'none',2)+t(x,y+5,a[j],ink,14);
      })+fit(180,78,a[start]+' + '+n+' × 3',128,blue,17)+t(180,104,show?a[steps[3]]:'?',jade,20)+rail(n,0,1,4),a[start]+' → '+a[steps[1]]+' → …',steps.map(j=>a[j]).join(' → ')+'。经过 '+a.length+' 个单位回到同一位置。'];
    });
  }
  // Miniature vector scenes for picture reading. Local coordinates are centred on each object.
  const wave=(x,y,c=paper)=>at(x,y,p('M-12 0q6-6 12 0t12 0','none',c,2));
  const cloud=(x,y,s=1)=>at(x,y,d(-13,0,9,paper)+d(0,-6,13,paper)+d(15,-1,10,paper)+b(-14,0,30,9,paper),s);
  const star=(x,y,s,c=gold)=>at(x,y,p('M0-15L4-5L15-4L7 3L9 14L0 8L-9 14L-7 3L-15-4L-4-5Z',c,ochre),s);
  const cloudRain=()=>cloud(0,-10,1.1)+r(5,j=>l(-21+10*j,6,-26+10*j,17,blue,3));
  function landscape(key){
    const sea=['sea','lake','river','flood'].includes(key),win=key==='snow',night=['night','orbit'].includes(key),drizzle=key==='rain',desert=key==='sand',fall=key==='autumn',indoor=['room','stage','shop','lab'].includes(key);
    if(indoor)return b(-154,-50,308,100,key==='stage'?'#314c60':key==='lab'?sky:'#ecdcc3',7)+
      (key==='stage'?r(2,j=>p(j?'M154-50H89Q105-26 128-10L113 45H154Z':'M-154-50H-89Q-105-26-128-10L-113 45H-154Z',coral)):
       b(-136,-39,56,42,sky,1,paper,4)+l(-109,-37,-109,1,paper,3)+l(-135,-18,-81,-18,paper,3)+
       b(80,-33,50,35,ivory,2,ochre,3)+p('M83-2L97-16L108-11L115-21L128-2Z',teal))+
      b(-154,27,308,23,key==='stage'?'#93624d':'#c29a73',4)+l(-152,27,152,27,ochre,2);
    if(key==='paper')return b(-154,-50,308,100,ivory,8)+r(5,j=>l(-149,-36+j*19,149,-36+j*19,'#efe1bf',.8));
    if(key==='deep')return b(-154,-50,308,100,'#a1d9e6',8)+p('M-153-30Q-110-20-65-30T22-30T153-30V42H-153Z','#5999b8')+
      r(6,j=>d(-115+44*j,-10+17*(j%3),3+j%4,'none',paper))+r(4,j=>p('M'+(-137+81*j)+' 46q-17-18 0-33q16 12 4 33',jade));
    return b(-154,-50,308,100,night?'#203959':drizzle?'#9bb8c9':desert?'#ffdcaa':sky,8)+
      (night?r(13,j=>d(-137+j*21,-41+(j*13%43),1+j%2,paper)):drizzle?r(14,j=>l(-136+j*21,-43+17*(j%3),-140+j*21,-31+17*(j%3),blue,1.4)):
       d(115,-27,13,gold)+cloud(-92,-29,.75)+cloud(48,-24,.48))+
      (key==='orbit'?'':p('M-153 12L-104-17L-79-4L-44-32L0 8L37-28L64-6L98-20L153 7V45H-153Z',desert?'#edb674':win?'#a6bfd0':'#7eb39b')+
       (['hill','snow','river'].includes(key)?p('M-68-12L-44-32L-21-11L-43-18L-52-9L-54-16Z',paper)+p('M16-7L37-28L56-13L38-17Z',paper):'')+
       p('M-153 11Q-96-14-7 12Q74 0 153 8V49H-153Z',night?'#356173':desert?'#d39250':fall?'#ddb45f':win?paper:'#96c38b'))+
      (sea?(key==='river'?p('M-76-1C8-4 81 11 5 17Q-86 24 16 49H115Q-34 28 35 23C115 16 64-6-76-1','#3289ae')+wave(27,9):
       b(-153,key==='flood'?-4:9,306,key==='flood'?53:40,'#3496b9',3)+r(6,j=>wave(-123+j*48,21+j%2*16))):'')+
      (key==='park'||fall||win?r(5,j=>at(-134+65*j,15+j%2*8,l(0,0,0,-24,ochre,4)+d(0,-21,11,win?paper:fall?orange:jade),.8)):key==='road'?b(-153,17,306,30,'#738692',3)+l(-145,32,145,32,ivory,2,'16 12'):'');
  }
  const fin=(c=orange)=>p('M-26-14L-11-5Q2-18 22-2Q4 16-11 6L-26 13Z',c,ink,1.5)+d(12,-3,2,ink)+p('M0 0L-8 7L-3-2Z',ivory);
  const walking=(colour,mode)=>{
    const fast=mode==='run',idle=mode==='wait',arm=mode==='wave';
    return d(0,-17,9,'#efaf74')+p('M-10-17Q-10-33 5-26L11-17L0-21L-9-15',ink)+
      p(fast?'M-17 10L-9 15L-2 3L11 9L17 22':idle?'M-4 24L-4 7H4V24':'M-12 22L-1 6L10 21','none',ink,5)+
      b(-8,-8,16,18,colour,5)+p(arm?'M-6-5L-19-15L-23-27M5-3L14 9':fast?'M-6-3L-18 4M5-5L14 0L20-9':idle?'M-6-5L-10 7M5-5L10 7':'M-6-3L-17 8M5-5L16 0','none',colour,4);
  };
  const shapes={
    letters:()=>r(4,j=>at(-46+j*31,0,b(-14,-16,28,32,[blue,teal,coral,ochre][j],5)+t(0,7,'BOOK'[j],paper,20),1,j%2?8:-6)),
    smallcloud:()=>cloud(0,0,1.35),
    tiltflower:()=>at(0,0,shapes.flower(),1,30),
    player:()=>person(0,21,orange)+at(14,-2,goods(35),.83),
    planetball:()=>d(0,0,22,orange,ochre,2),
    openbox:()=>b(-22,0,44,23,gold,3,ochre)+p('M-22 0L-37-15H-15L0 0L15-15H37L22 0',gold,ochre)+at(0,-8,goods(35),.8),
    child:()=>person(0,21,blue),friend:()=>person(0,22,orange,1.06),adult:()=>person(0,26,jade,1.36),singer:()=>person(0,21,coral)+l(13,-10,13,21,ink)+d(13,-13,4,ink),
    run:()=>walking(coral,'run'),walk:()=>walking(jade,'walk'),stand:()=>walking(blue,'wait'),wave:()=>walking(orange,'wave'),
    friends:()=>person(-14,22,coral)+person(9,22,blue)+person(28,22,jade,.8),
    family:()=>person(-17,22,jade,1.29)+person(24,22,coral,1.24)+person(4,22,blue,.87),
    smile:()=>d(0,0,23,gold,ochre)+d(-8,-7,3,ink)+d(8,-7,3,ink)+p('M-12 4Q0 20 12 4','none',ink,3),
    sleep:()=>b(-36,-4,72,22,blue,7)+b(-36,-11,26,14,paper,6)+d(-20,-5,10,'#efaf74')+l(-25,-6,-21,-6,ink)+b(-11,-8,47,18,teal)+t(-33,-18,'z Z',blue,13),
    read:()=>person(0,21,jade)+p('M0 12L-18 6V-9L0-4L18-9V6Z',ivory,ink)+l(0,-4,0,11,ochre),
    book:()=>at(0,0,goods(26),1.65,-11),books:()=>r(3,j=>b(-23+2*j,11-12*j,46,10,[blue,orange,teal][j],2)+b(-20+2*j,13-12*j,40,6,paper,1)),
    pad:()=>b(-19,-23,38,46,paper,4,ink,3)+l(-11,-11,11,-11,teal)+l(-11,-4,7,-4,teal)+l(-11,3,11,3,teal)+l(-11,10,0,10,teal),
    pen:()=>at(0,0,goods(7),1.7),kite:()=>at(0,0,goods(20),1.8),ball:()=>at(0,0,goods(35),1.8),hat:()=>at(0,0,goods(24),1.8),
    bluehat:()=>p('M-21 8Q-16-24 11-10L19 8Z',blue)+l(-22,9,28,9,ink,4),
    redhat:()=>p('M-21 8Q-16-24 11-10L19 8Z',coral)+l(-22,9,28,9,ink,4),
    flag:()=>l(-19,-26,-19,25,ink,3)+p('M-19-26L19-18L-19-5Z',coral),bug:()=>d(0,0,17,orange,ink,2)+l(0,-17,0,16,ink)+d(-8,-5,3,ink)+d(9,7,3,ink),
    apple:()=>d(-6,3,14,coral)+d(7,3,14,coral)+l(0,-8,2,-19,ochre,3)+p('M0-13Q-16-8-16-20Q-4-23 0-13',jade),
    peach:()=>d(-6,3,16,'#fa9475')+d(6,3,16,'#ffaf86')+p('M-3-12Q12 1 1 16','none',coral)+p('M0-12Q-8-27-19-18Q-14-7 0-12',jade),
    pear:()=>at(0,0,goods(0),1.7),sandwich:()=>at(0,0,goods(15),1.7),
    berry:()=>p('M0 21Q-34-14-3-16Q34-18 0 21',coral)+p('M-12-10L0-21L12-10Z',jade)+r(5,j=>d(-7+j%3*7,-4+Math.floor(j/3)*10,1.4,gold)),
    cake:()=>b(-23,-4,46,23,orange,4)+b(-23,-5,46,9,ivory,4)+l(0,-5,0,-16,teal,4)+d(0,-20,4,gold),
    mooncake:()=>d(0,0,21,'#de8844',ochre,2)+r(8,j=>at(0,0,d(0,-14,4,gold),1,45*j))+d(0,0,8,gold),
    moon:()=>d(0,0,23,'#ffe699',ivory),planet:()=>d(0,0,18,orange,ochre)+p('M-15-11Q-52-5-19 4T32 8Q38 5 17 0','none',ivory,4),
    earth:()=>d(0,0,23,'#267eb1',paper)+p('M-20 1L-12-16L-3-19L8-7L-4-1L3 6L-1 18L-7 4ZM13 18L10 5L18-8L21 6',mint),
    rocket:()=>at(0,0,p('M-7 17L-7-5L0-27L8-6L8 17L14 22H-14Z',paper,ink)+d(0,-3,4,blue)+p('M-5 22L0 33L5 22',orange),1,40),
    tapwater:()=>p('M0-26Q32 13 0 23Q-32 13 0-26','#3f9ed6',blue)+l(6,13,11,7,paper,3),
    rain:cloudRain,sun:()=>r(8,j=>at(0,0,l(0,-18,0,-24,ochre,2),1,j*45))+d(0,0,15,gold,ochre),
    wind:()=>r(3,j=>p('M-32 '+(j*13-12)+'h'+(41+j*6)+'q14 0 7-9','none',blue,3)),
    tree:()=>tree(0,28,1.4),fruit:()=>tree(0,28,1.4)+d(-9,-7,5,coral)+d(10,-4,5,coral)+d(-2,-18,5,coral),
    flower:()=>l(0,23,0,-6,jade,4)+r(6,j=>at(0,-7,d(0,-9,7,'#eb7054'),1,j*60))+d(0,-7,6,gold),
    bamboo:()=>r(3,j=>at(-14+j*14,0,l(0,25,0,-26,jade,5)+r(4,k=>l(-4,-23+k*14,4,-23+k*14,teal,3))+p('M1 3Q20-19 20-14Q17 0 1 3',jade),1,j*7-6)),
    cow:()=>b(-26,-14,46,29,paper,11,ink,2)+r(2,j=>l(-18+27*j,11,-18+27*j,24,ink,5))+d(-12,-7,8,ink)+d(16,-8,15,paper,ink,2)+b(7,-5,21,11,'#efab93')+d(11,-12,2,ink)+d(21,-12,2,ink)+p('M8-20L1-26M23-21L30-26','none',ochre,4),
    sheep:()=>r(2,j=>l(-14+j*22,10,-14+j*22,22,ink,4))+r(8,j=>at(0,0,d(0,-10,11,paper),1,j*45))+d(16,-3,12,ink)+d(19,-6,2,paper),
    panda:()=>d(-18,-15,10,ink)+d(18,-15,10,ink)+d(0,0,23,paper,ink,2)+r(2,j=>d(-10+20*j,-2,7,ink)+d(-10+20*j,-3,2,paper))+d(0,8,4,ink),
    turkey:()=>r(7,i=>at(0,7,b(-7,-33,14,33,i%2?ochre:orange,7),1,-78+26*i))+d(0,5,14,ink)+d(10,-9,9,blue)+d(12,-11,2,paper)+p('M16-12L27-8L16-5',gold)+d(14,-2,4,coral)+l(-5,15,-5,24,ochre,3)+l(6,15,6,24,ochre,3),
    hen:()=>d(-3,5,17,paper,ink)+d(9,-10,10,paper,ink)+p('M19-10L28-8L18-5',orange)+d(11,-10,2,ink)+d(6,-20,5,coral)+d(13,-19,4,coral)+p('M-24-15L-14 4L-26 0Z',ochre),
    eggs:()=>r(3,j=>at(17*j-17,j%2?6:0,p('M0-15C-15-11-12 13 0 13C12 13 15-11 0-15',ivory,ochre))),
    chick:()=>d(0,5,14,gold,ochre)+d(9,-7,11,gold,ochre)+d(11,-8,2,ink)+p('M19-10L27-8L19-4',orange),
    bird:()=>p('M-25-5Q-11-21 0 0Q18-23 26-7','none',ink,4),
    fish:()=>fin(orange),bluefish:()=>fin(blue),yellowfish:()=>fin(gold),
    boat:()=>p('M-32 6H32L20 17H-23Z',ochre,ink)+l(-2,-26,-2,5,ink,2)+p('M1-23V2H24Z',ivory,ink),
    tent:()=>p('M-35 22L-4-24H14L37 22Z',gold,ochre,2)+p('M-24 22L-3-16L15 22Z',coral)+p('M-14 22L-4-10L6 22Z',ink),
    hill:()=>p('M-40 24L-7-27L10-3L20-10L42 24Z',jade,ink)+p('M-20-8L-7-27L6-8L-6-15Z',paper),
    bus:()=>b(-37,-19,74,36,gold,6,ink,2)+r(4,j=>b(-31+j*16,-13,13,14,sky,1))+d(-22,18,7,ink)+d(22,18,7,ink),
    bike:()=>d(-22,10,14,'none',ink,3)+d(22,10,14,'none',ink,3)+p('M-22 10L-9-9L1 10H-22M1 10L15-7H-9M22 10L12-17H20M-6-12H-15','none',coral,3),
    sign:()=>l(0,-15,0,24,ink,4)+b(-22,-22,44,28,blue,4)+p('M-13-8H11L5-14M11-8L5-2','none',paper,3),
    road:()=>l(-35,13,36,-12,ink,13)+l(-35,13,36,-12,ivory,2,'6 7'),
    house:()=>b(-22,-6,44,32,ivory,2,ochre,2)+p('M-29-6L0-26L29-6Z',coral)+b(-7,7,14,19,jade,1),
    hall:()=>p('M-35-8L0-28L35-8Z',orange,ink)+b(-32,-8,64,30,ivory,0)+r(5,j=>b(-30+j*14,-6,5,25,ochre,0))+b(-36,20,72,6,ink),
    school:()=>b(-32,-16,64,41,ivory,2,ink)+r(8,j=>b(-26+j%4*14,-12+14*Math.floor(j/4),9,10,blue,1))+b(-5,10,10,15,ochre,1)+l(-34,-18,34,-18,coral,4),
    tower:()=>p('M-26 25Q-7 2-3-26H3Q7 2 26 25H12Q0 0-12 25Z',ink)+l(-15,3,15,3,ochre,4)+l(-9,-12,9,-12,ochre,3),
    arch:()=>p('M-34 20V-20H34V20H20A20 24 0 0 0-20 20Z',ivory,ochre,2)+l(-38,-20,38,-20,ochre,4),
    box:()=>b(-22,-19,44,42,gold,3,ochre)+l(-22,-7,22,-7,ochre,2)+l(0,-18,0,22,orange,5),
    trash:()=>at(0,0,b(-18,-5,36,15,paper,3,blue)+b(-9,-4,14,14,blue,1)+b(16,-2,6,8,coral,1),1,32),
    bin:()=>b(-18,-17,36,44,jade,4)+b(-22,-20,44,7,ink,2)+l(-6,-5,-6,16,mint,3)+l(6,-5,6,16,mint,3),
    lantern:()=>l(0,-28,0,-14,ink)+d(0,0,21,coral)+b(-9,-23,18,5,gold)+b(-9,18,18,5,gold)+l(0,22,0,30,orange,4)+p('M0-19Q14 0 0 18Q-14 0 0-19','none',gold,2),
    coat:()=>p('M-11-21L-27 2L-17 9L-12 1V25H12V1L17 9L27 2L11-21Z',blue,ink,2)+l(0,-20,0,24,paper,2)+r(3,j=>d(5,j*10-5,1.6,ivory)),
    photo:()=>b(-28,-20,56,40,ink)+b(-12,-25,21,6,ink)+d(0,0,15,teal,paper,2)+d(0,0,9,blue)+d(5,-5,3,sky),
    brush:()=>at(0,0,l(0,-24,0,10,ochre,6)+p('M-6 11Q-8 21 0 29Q10 19 5 11Z',ink),1,30),
    drum:()=>b(-23,-10,46,30,coral,4,ink)+b(-25,-14,50,7,ivory,3,ink)+l(-18,-25,-2,-15,ochre,3)+l(17,-26,4,-15,ochre,3),
    star:()=>star(0,0,1.6)
  };
  function imageScene(spec){
    const [setting,...sprites]=spec.split(' ');
    return landscape(setting)+sprites.map((q,j)=>{
      const [which,xx,yy,ss,aa]=q.split(','),x=xx==null?(j-(sprites.length-1)/2)*90:+xx,y=yy==null?6:+yy;
      if(!shapes[which])throw Error('Unknown scene object '+q);
      return at(x,y,shapes[which](),ss==null?1:+ss,+aa||0);
    }).join('');
  }
  // Two corresponding panels. An editable caption strip travels with the picture.
  const albums=[
    [0,'Water in view','river','river','A river bends between hills.','sea boat','sea','A boat is out at sea.','第一幅水道两侧都有陆地，第二幅海面向远处铺开。'],
    [1,'Where are they? What are they doing?','park school read','library lawn','Reading outside the school.','road school run','school track','Running by the school.','用地点回答 where，再用动作回答 doing。'],
    [2,'I want to share my apples.','park child,-45 apple,-12 friend,84','I want to …','I want to share.','park child,-55 apple,-30 friend,72 apple,99','Now we both have one.','I have shared.','第二幅两人手边各有一个苹果，这是动作已经发生的线索。'],
    [3,'Where did the picture come from?','orbit planet house','Story illustration','An imagined house.','room photo pad','Field notes and camera','Check a dated record.','来源栏决定证据用途。科幻插画不能证实那里真的建了房子。'],
    [5,'What can we see in the water?','river trash,20,17,.8','Look carefully.','A bottle is in the river.','river trash,20,17,.8 house,100,-6','Who dropped it?','The source is unknown.','即使岸上多了一所房子，也不知道瓶子来自哪里。'],
    [6,'Match the weather and action.','rain run','A','Running in the rain.','park walk','B','Walking in the sun.','既要看天空，也要看人物的脚步。'],
    [8,'Use “I can see …”','park tree cow','farm','I can see a cow.','park tree hen','farm','I can see a hen.','保留主干，只替换画面中发生变化的名词。'],
    [9,'A rainbow we can eat','paper berry pear apple','Our fruit plate','Red and yellow fruit.','rain smallcloud','Outside','A cloud in the sky.','标题里的 eat 把故事中的彩虹引向盘里不同颜色的食物。'],
    [12,'Dad and his brother Leo','room adult child','Dad and me','He is my father.','room adult adult','Dad and his brother','Leo is my uncle.','父亲的兄弟要从说明里认，照片中的年龄不足以确认亲属关系。'],
    [13,'Four seasons • in our park','park tree flower','Spring','In our park, flowers bloom.','snow tree child','Winter','In our park, it snows.','同一本小书保留地点，只修改季节和景物。'],
    [14,'Which help fits the problem?','paper peach pear','I forgot a word.','Look at a picture card.','room child friend','Can you say it for me?','Ask a partner to model it.','物品图卡提示意义，同伴范读可以帮助核对读音。'],
    [15,'Point to the right colour and object.','paper redhat','A','a red cap','paper bluehat','B','a blue cap','名词不变时，颜色是区分图片的关键。'],
    [16,'Our creative show','stage child adult','A little play','We act out a story.','paper letters','Word art • BOOK','We arrange letters.','act out 是扮演。右图提示用字母摆出作品。'],
    [18,'My family album','room family','Mum, Dad and me','Here is my family.','park friends','Classmates','Here are my friends.','依据相册标签确定合影的人物关系。'],
    [19,'Shh! Look behind you.','room child sleep','Baby is asleep.','Please be quiet.','park wave friend','At the park','Hello over there!','熟睡的人给出了小声说话的理由。'],
    [21,'Who are they?','park hen hen','They are white.','They are hens.','park sheep sheep','They are white.','They are sheep.','同一个 they 在两个画格中回指不同动物。'],
    [22,'Look out of the window.','snow tree child','January','It is cold and snowy.','park flower tree','July','It is warm and green.','这本日记中的月份、冷热与所见景物同步改变。'],
    [23,'Words from the sideline','road run flag','Still running','Go on! You can do it!','road child,0,14,1,70 flag','After a fall','Are you OK?','比赛继续时可以加油，看到同伴摔倒后先问情况。'],
    [24,'Our clubs','lab read books','Book Club','They are reading.','park child pen tree','Art Club • sketching','They are drawing a tree.','标题给社团名，图注用现在进行时说当下的活动。'],
    [25,'A two-day diary','park friend bike','Sat 5 • with Sam','We went cycling.','lake friend boat','Sun 6 • with Pat','We went boating.','让日期、同行者和行动留在同一天。'],
    [26,'Where does the adventure happen?','room read','At home','I am reading.','orbit child rocket','In my mind','I imagine a space trip.','人物身处房间。太空画格来自阅读中的想象。'],
    [27,'The Lost Boat • a film poster','sea boat','Poster','It may be about a voyage.','sea boat hill','Question for later','Will they reach land?','海报支持预测主题，无法预先宣布结局。'],
    [29,'Spot the odd one out.','paper apple pear pen','Group by use','The pen is not food.','paper pen book apple','School things','The apple is the odd one.','先说明分类依据，再找不属于这一组的对象。'],
    [30,'What did you add?','paper hill','First sketch','I can see a mountain.','paper hill flag','New detail','Now there is a flag too.','新增的旗帜让读者能认出带标记的山。'],
    [31,'Animal or plant?','park cow','animal','a cow','park bamboo','plant','bamboo','四条腿的动物和分节的竹竿分别对应两张展签。'],
    [32,'Signs in a classroom','room read','Reading corner','Read quietly.','room bin trash','Recycling corner','Put bottles here.','按场所的具体用途选择祈使句。'],
    [33,'Our neighbourhood','road bus stand','By the bus stop','A rider is waiting.','park read tree','By a tree','A child is reading.','把人物、设施和当下动作连成一句话。'],
    [34,'Who is at the door?','room house','Before we open it','It might be a friend.','room wave','A note says “My friend Ben”.','It is Ben.','最后的文字说明把可能的身份变成已经核实的姓名。'],
    [36,'A video log','park walk','00:14','Walking at 00:14.','park wave','Time missing','Time not recorded.','第二幅缺时间码，不能自己补成 00:15。'],
    [37,'“Here it is!”','room book','Find the book.','It is the book.','room redhat','Find the cap.','It is the cap.','两格回答相同，it 的指向由前一个问题决定。'],
    [38,'Which farm is it?','park cow house','Farm A has cows.','Look for a cow.','park hen house','Farm B has hens.','Look for a hen.','两处都有房子，动物是更有区分力的地点线索。'],
    [41,'Look over there!','park wave,-40,4 tree,-100,4','Look to the left.','There is a tree.','park wave,-40,4 bike,-94,4,.78','Look to the left.','There is a bike.','说话人的手臂提示方向，再核对目标物。'],
    [42,'Our farm note • We saw two hens.','park hen hen','Caption A','The note supports this.','park turkey turkey','Caption B','Not in the note.','短文明确写了母鸡，不能因为火鸡也出现在农场就补进记录。'],
    [43,'What is happening now?','room read','A book is open.','She is reading.','road run','One foot is off the ground.','She is running.','用画面中的物品和姿势共同判断正在做的事。'],
    [44,'I choose from the display.','paper apple pear','I chose an apple.','I like the apple.','paper apple pear','What about the whole class?','We need to ask them.','个人选择不能推出全班都喜欢同一种食物。'],
    [46,'How old was Jo in the photo?','room child cake','Taken on my 8th birthday','I was eight then.','room child book','An undated school photo','My age here is unknown.','年龄有明确的时间范围，另一张照片缺少日期。'],
    [47,'The spring wind touched my face.','park wind tiltflower','In the drawing','The wind moves the flower.','park wind child','In my words','I feel a soft breeze.','把拟人表达还原为看得见的景物和人感到的风。'],
    [48,'Someone shouted “A boat!” twice.','sea bird','Two calls','No boat in view yet.','sea boat','A later frame','Now a boat is visible.','喊两次只说明话语重复。第二幅才出现船。'],
    [49,'Mid-Autumn night','night moon,-83,-18,.75 family,35,12','Outside','We watch the full moon.','room mooncake family','At the table','We share mooncakes.','月亮与月饼是两种不同画面证据。'],
    [50,'My friends','room child books','Lin • patient reader','Lin can read long stories.','park run','Pat • brave runner','Pat can run fast.','人物性格依据姓名卡，能力另用 can 说明。'],
    [51,'I love summer but I painted winter.','snow tree','In the painting','Winter is shown.','park tree flower','The artist’s favourite','Summer is my favourite.','画出的季节和作者偏爱的季节分开读。'],
    [53,'Our family calendar','room family lantern','February • festival lights','We hang lanterns.','night family moon,108,-13,.8','September • a family night','We look at the moon.','按这本相册的年月和家庭活动来读，月份不是固定节日日期。'],
    [58,'Time to say goodbye','park friends ball','Remember our games?','Yes, we played together.','road wave bus','The bus is leaving.','Goodbye! Keep in touch.','先回应共同回忆，临别时再表达祝愿。'],
    [59,'What changed after the shower began?','park tree','Before','The sky is bright.','rain tree rain','After the shower began','Dark clouds are here.','after 选择指定事件之后的画格，先确定到底指哪一次变化。'],
    [61,'What shall we do outdoors?','park kite','The string is ready.','Fly a kite.','park ball','On the field','Kick a ball.','fly 与 kite 搭配，kick 的对象是 ball。'],
    [62,'Photo attached • read the brackets.','park adult child','Aunt Jo (left), Sam (right)','Sam is on the right.','park child adult','Sam (left), Aunt Jo (right)','Sam is on the left.','人物相同，位置以当前括号里的提示为准。'],
    [63,'There is a bike outside.','road bike walk','I walked to school.','I went on foot.','road bike','I used my bike today.','I cycled today.','看见自行车不能证明主人公骑了它，出行方式还要查叙述。'],
    [64,'Complete the landmark caption.','road tower','Eiffel Tower','The Eiffel Tower in Paris.','hill hall','A school model • Beijing','A model in Beijing.','专名和地点需要配套，模型所在地不等于实物所在地。'],
    [67,'Photo interview','lake boat','Where did you go?','To the lake.','lake boat','What did you do there?','We went sailing.','同一张图，where 问地点，what did you do 问活动。'],
    [68,'What goes with the action?','room read','Open it and read.','a book','park ball','Throw it to me.','a ball','先确定动作，再找可以承受动作的对象。'],
    [69,'Holiday scrapbook','lake boat child','Jo’s day on the water','Jo went sailing.','hill hill flag','Lee’s hike','Lee went hiking.','姓名贴纸和活动一起保留。'],
    [70,'My routine','room read','Before bed','I read a book.','road walk school','On a school day','I walk to school.','动词由图中正在做的事决定，名词由具体物品或地点决定。'],
    [71,'Which two clues fit?','night family lantern','Evening event','Meet family and hang lanterns.','park friends kite','Daytime event','Meet friends and fly a kite.','同时核对人物和动作，不能只看是否有一群人。'],
    [72,'Our animal helpers','park hen eggs','At breakfast','Hens give us eggs.','park sheep coat','Wool for clothes','Sheep give us wool.','把动物和图中展示的帮助联系起来。'],
    [73,'Why visit this lake?','lake boat','Where? North of our town.','It is north of town.','lake boat','Known for sailing.','People go there to sail.','方位需看图注。水面和船可以呼应帆船活动。'],
    [74,'School sports day','road run flag','Track','A runner is racing.','park player','Ball game • holding a ball','A player has the ball.','没有出手的证据时不写已经得分。'],
    [75,'Two moments at the bus stop','road stand sign','Before the bus arrives','Waiting by a sign.','road walk sign','A little later','Walking past a sign.','通过步幅与姿势区分等待和行走。'],
    [76,'Do you like this sport?','park ball','I like basketball.','A personal preference.','park ball','Where did the sport start?','The image cannot tell us.','图片和个人喜好都不能证明一项运动的起源。'],
    [77,'A bird in a nature programme','park bird','In this shot','It is flying.','park bird','A general ability','It can fly.','现在进行时描述当前镜头，can 表示能力。'],
    [78,'A family memory','park family kite','What happened?','We flew a kite together.','park family kite','I wrote “We felt proud.”','We felt proud.','活动由画面提示，具体感受由日记给出。'],
    [79,'Which detail can I report?','room family cake','On the table','There is a cake.','room family cake','Who made it?','We cannot tell.','有蛋糕不等于知道谁做了蛋糕。'],
    [80,'Our festival activities','night lantern lantern','Lights in the street','We display lanterns.','night mooncake moon','A round treat','We share mooncakes.','动作和物品要能相互印证。'],
    [81,'A page in my album','room family book','What is in view?','Our family and a book.','room family book','Why keep it? Our first reunion.','It marks our reunion.','纪念意义来自家庭记录，照片本身只呈现人物与物品。'],
    [82,'Our park leaflet','park tree flower','Picture panel','Show the garden.','paper pad','FAQ panel','When does it open?','图片展示可见景物，问答栏解决实际问题。'],
    [83,'Food ideas for the future','lab tree','Grow food indoors.','An indoor plant.','lab box sandwich','Pack a meal in a box.','A packed lunch.','先看发言中的动词 grow 和 pack。'],
    [84,'Getting to school','road school bike','Our cycle routes','How do students travel?','room read','Reading at school','What do students read?','结合标题确定要研究出行还是阅读。'],
    [85,'The room I like','room bluehat,-80 book,80','Where is the cap?','It is left of the book.','room bluehat,-80 book,80','I like the cap.','That is my opinion.','位置可以对照画面，喜好来自说话人。'],
    [86,'The host says it is 10:30 now.','park walk','09:20 • replay','This is an earlier clip.','park wave','10:30 • live','This is the live shot.','把显示时间与 live、replay 一起核对。'],
    [87,'Read the sound cue and match the action.','room drum','Sound cue • boom','Beat the drum.','room book','Sound cue • rustle','Turn a page.','文字音效只是线索，结合物品才能选出合适动作。'],
    [88,'Can a photo prove club membership?','park run','What is visible?','A person is running.','park run','Sports Club member?','Membership is unconfirmed.','一次跑步不能证明加入过社团。'],
    [89,'Book cover • Across the Sea','sea boat','What can a new reader see?','A boat at sea.','sea boat','Why does it fit the title?','It suggests a crossing.','先指出画面，再解释它怎样呼应标题。'],
    [90,'At the school music festival','stage singer','One singer • solo','A solo singer.','stage singer,-34 singer,0 singer,34','A group • choir','A choir.','根据说明与人数区分独唱者和合唱团。这里只辨认图注。'],
    [91,'What would you ask the film team?','night child','A very dark shot','Is the face clear enough?','park child,0,15,.35','A distant subject','Should we move closer?','可讨论的问题要能指向亮度或取景这样的画面细节。'],
    [92,'Land and work','sea boat','On the water','People travel by boat.','hill tent','In the mountains','People camp in the hills.','具体活动和自然环境一一对应。'],
    [93,'What can a single shot answer?','lake bird,-60,0 bird,48,-9','Count the birds.','Two birds are visible.','lake bird,-60,0 bird,48,-9','Where will they go next?','We need the next shot.','单帧能数当前对象，不能确认未来移动。'],
    [94,'Festival notes','night hall lantern','At the hall','We put up lanterns.','park tree kite','In the park','We fly kites.','同一天也可能有不同地点和动作。'],
    [95,'A frame with no date or location','park child bike','What can I record?','A child and a bike.','park child bike','When and where?','Check the original file.','不能从草地和车辆推断具体城市或日期。'],
    [96,'How did they set up camp?','hill child box','One person carried supplies.','The supplies arrived.','hill friends tent','They worked together.','The tent is ready.','把成员分工与完成的结果连起来复述。'],
    [97,'Badge design • our team notes','paper hill','Our motto is “Keep going”.','The peak means effort.','paper friends','Our motto is “Together”.','The group means teamwork.','象征含义来自设计说明，图形本身可以有多种解释。'],
    [98,'Two ways to use a river','river photo','Looking and recording','We enjoy the view.','river boat,16,7,.72','Transport','We use the river to travel.','欣赏和利用分别有相机与船作线索。未看到改变河道的证据。'],
    [99,'A seasonal custom','park kite','Visible activity','Flying a kite.','park kite','Local note • a spring tradition','A custom in spring.','活动能看见，文化解释由旁注提供。'],
    [100,'Different sources','night planet house','From a legend','A scene from a tale.','flood house trash','Field sketch • high water','A record of flooding.','同为插图，题签能说明它是传说还是现场观察笔记。'],
    [101,'A book in the picture','room read','What is visible?','An open book.','room read','Is it a novel?','The genre is unknown.','看见打开的书还不能确定体裁。'],
    [102,'What is our evidence?','park smile','Visible detail','A smile.','park smile','A possible feeling','They may feel happy.','微笑可以观察，内在感受用 may 保留余地。'],
    [103,'Two minutes later','road stand','14:08 • wait','At 14:08.','road bus','Two minutes later','At 14:10.','later 以第一幅的时间为参照。'],
    [104,'Comic labels • 8 pm','night child','Speech bubble','“Hello!”','night child','Thought bubble','I wonder who is there.','发言和心声分开，8 pm 另放在时间栏。'],
    [105,'The old caption says “he”. Which one?','park child player','Unclear wording','He has the ball.','park child player','Orange shirt • Ben','Ben has the ball.','两人同框时可用姓名或衣着解除指代歧义。'],
    [106,'Space station • report only this shot.','orbit rocket earth','Arrival clip','A craft is in view.','lab read pad','Inside the station','One person is reading.','图注只说明这一帧中有依据的动作。'],
    [107,'How is it made?','paper brush hill','Brush and ink','Painting a mountain.','paper photo hill','Camera','Taking a photograph.','动作与使用的材料、工具需要配对。'],
    [108,'Describe the artwork.','paper bird,-73,-17 hill,40,15','Find the bird.','It is above the hilltop.','paper bird,-73,14 hill,40,-3','Find it again.','It is below the hilltop.','具体比较鸟和山顶的位置，避免只写“很漂亮”。'],
    [109,'Clothing display','paper coat','Check the design.','A blue coat with buttons.','paper coat','The wearer says “It feels nice.”','It feels comfortable to me.','颜色和纽扣可见，穿着感受要有穿衣人的话支持。'],
    [110,'The Lost Key • an opening scene','room box child','What might happen?','They may open the box.','room box child','What would verify that?','Look for an open box later.','标题和开场只支持预测。后续画面才能核验。'],
    [111,'Wildlife notes','park bird tree','Evidence in the frame','A bird near a tree.','park bird tree','A question to follow up','Does it nest here?','画面未显示巢，不能把后续问题记成已发生的事。'],
    [112,'Where could this be?','deep bluefish yellowfish','Water and fish','An aquatic habitat.','park tree bird','Trees and birds','A woodland habitat.','用环境词和画面中的生物共同判断。'],
    [113,'A mountain walk','hill wave,-64,0 child,72,18,.8','“I’ll wait for you.”','One friend waits.','hill friends','“Let’s go together.”','They continue as a group.','表态由对话提供，位置变化提示同伴会合。'],
    [114,'Read the advertisement.','paper bluehat smile','A smiling face','It suggests happiness.','paper bluehat','Product label • blue cap','We can check the colour.','笑脸暗示情绪，购买后是否快乐无法验证。'],
    [115,'Sports photo','road run','Action','Someone is running.','road run','Possible feeling','They might be excited.','可见动作使用进行时，推测心情用 might。'],
    [116,'Landscape clues','sand hill','Dry, bare ground','A dry landscape.','lake tree tree','Water and trees','A wooded lakeshore.','从水面、地表和植被组合找证据。'],
    [117,'Symbols on our poster','paper lantern','The designer writes “hope”.','The light suggests hope.','paper moon','The designer writes “reunion”.','The moon suggests reunion.','依据这张海报的说明解释象征意义。'],
    [118,'Region A • sample figures','paper pad','Area • 70 km²','It covers 70 km².','paper friends','2021 • about 8,000 people','About 8,000 people in 2021.','面积保留平方千米，人口保留年份和约数。'],
    [119,'My first show','stage child','Before • I was nervous.','Nervous before the show.','stage wave','After • I was proud.','Proud after the show.','同一人物在两个时刻的感受不同，以回忆稿为据。'],
    [120,'Model or real object?','lab planetball','Model part','A small orange ball.','orbit planet','In our model it stands for …','A planet.','先说模型用的部件，再说它代表什么。'],
    [121,'Weekend storyboard','park child kite','Saturday • what I did','I flew a kite.','room read','Sunday • what I learnt','I learnt about the wind.','先给周六活动加字幕，再用周日的回顾说明收获。'],
    [122,'What does the child know?','room child box','Before opening','What could be inside?','room child openbox','A ball appeared.','Now I know it was a ball.','先前的想法不能提前使用下一幅才揭示的答案。'],
    [123,'A city building','road arch','Look closely.','I can see an arch.','road arch','Archive • built in 1920','It was built in 1920.','建筑年代来自档案，不是靠外表估算的。'],
    [124,'School exchange','park wave friend','Visible greeting','A visitor waves.','park wave friend','Do all visitors do that?','We cannot generalise.','一次打招呼的动作不能代表所有交流者。'],
    [125,'Check the brochure index.','park tree','Page 2 • gardens','The gardens come first.','room books','Page 3 • library','The library comes next.','按索引页号核对图注和顺序。'],
    [126,'What helps you recognise flooding?','park house','Ordinary conditions','Grass beside the house.','flood house trash','After heavy rain','Water around the house.','比较同一位置的前后变化，不能仅凭天色判断。'],
    [127,'Where is the lantern?','paper lantern,-75 house,25','Picture A','Left of the house.','paper lantern,75 house,-25','Picture B','Right of the house.','点出参照物和方向，让读者能找到所说的对象。'],
    [128,'Silent storyboard • mood notes','park walk','Long shot • slow steps','A calm caption could fit.','road run','Quick steps • short cuts','A lively mood could fit.','根据步速选择字幕与配乐情绪。这里是无声分镜，画面不能确定实际曲目。']
  ];
  for(const [i,headline,a,labelA,first,z,labelB,second,note] of albums){
    const pics=[imageScene(a),imageScene(z)],phases=[labelA,labelB],answers=[first,second],options=i%2?[first,second]:[second,first];
    add(picture,i,headline+' 点左右箭头翻页，试贴一条说明，查它和当前画面、旁注是否一致。',[C('翻页',['第一幅','第二幅']),C('我的图注',options,options.indexOf(second))],(j,k,show)=>{
      const ok=answers[j]===options[k];
      const art=bg()+b(13,6,334,29,ink,7)+fit(180,26,phases[j],307,paper,15)+at(180,89,pics[j])+
        r(2,h=>tap(0,h,b(h?323:3,63,34,54,h===j?ivory:gold,9,ochre)+t(h?340:20,98,h?'›':'‹',ink,30)))+
        tap(1,1-k,b(13,147,334,44,show?(ok?mint:'#ffe0cb'):paper,8,teal)+fit(180,164,'0'+(j+1)+' / 02   ·   '+(show?(ok?'✓ 匹配':'× 再核对'):'点此换图注'),275,jade,12)+fit(180,183,options[k],315,ink,16));
      return [art,phases[j]+'  →  '+options[k],(ok?'符合这幅图。':'这一格可写 '+answers[j]+' ')+note];
    });
  }
  const galleries=[
    [4,'Which flat? Read the room numbers.','room','read walk wave','201|202|203','reading|walking|waving','顺着门牌找人，再看那个人正在做什么。'],
    [17,'Find the right fish.','deep','fish bluefish yellowfish','A|B|C','orange fish|blue fish|yellow fish','从颜色词定位鱼，三个标签都保留名词 fish。'],
    [20,'What does each arrow mean?','park','tapwater fruit apple','water → tree|we help it|tree → us','needs water|look after it|gives apples','水是需要的条件，照料是帮助，苹果是产物。'],
    [28,'A box is too heavy.','room','child box friends','ask|offer|thank','Help, please!|I can help.|Thank you!','先请求，再回应，帮忙后致谢。'],
    [35,'Follow each leader line to its end.','road','school tree hall','west|middle|east','school|park tree|town hall','引线只指向末端地点，不把整条路命名为这一处。'],
    [39,'Signs on a street map','road','walk bike bus','A|B|C','footpath|cycle lane|bus stop','看标记上使用道路的对象。'],
    [40,'Spoken order • pear, cap, ball','paper','ball pear bluehat','ball|pear|cap','third|first|second','图卡固定，用示例口述稿里的先后次序编号。'],
    [45,'Three labels with P or T','paper','panda peach turkey','A|B|C','panda|peach|turkey','peach 是水果，另两项为动物。按完整拼写核对。'],
    [52,'Life stages • from egg to adult','park','eggs chick hen','first|then|later','eggs|a chick|a hen','此例中的一只母鸡经历卵、雏鸡和成年阶段。'],
    [65,'Our fish likes the yellow ball.','deep','bluefish fish ball','looks|can do|likes','blue fins|swim|a yellow ball','外形由画面显示，游泳是本领，对玩具的喜好来自说明。']
  ];
  for(const [i,q,style,objects,signs,answers,note] of galleries){
    const pics=objects.split(' '),tags=signs.split('|'),words=answers.split('|'),opts=[words[2],words[0],words[1]];
    add(picture,i,q+' 点击图中对象，再选它对应的英文标签。',[C('看哪一处',tags),C('试贴标签',opts)],(k,h,show)=>{
      const ok=opts[h]===words[k],art=bg()+at(180,53,landscape(style))+
        r(3,j=>{
          const x=74+106*j,y=54;
          return tap(0,j,b(x-45,12,90,84,j===k?'#ffefb4':i===4?ivory:'transparent',8,j===k?ochre:'none',2)+
            at(x,y,i===65&&j===2?d(0,0,20,gold,ochre):shapes[pics[j]]())+
            l(x+(i===35?11:0),83,x,116,j===k?ochre:ink,1.5)+d(x+(i===35?11:0),83,3,ink)+tab(x,128,101,tags[j],k===j));
        })+tabs(1,h,opts);
      return [art,tags[k]+' → '+opts[h],(ok?'匹配。':'对照 '+words[k]+'。')+note];
    });
  }
  for(const i of [7,10]){
    const hands=['long','short'],hours=['7:00','9:00','11:00'];
    add(picture,i,i===7?'“What time is it?” 在两格里各问一次。拨动第一幅的时钟，第二幅晚两小时。':'点分针或时针，再拖动时间。用 long 和 short 说明看的是哪一根针。',
      i===7?[R('第一格',7,9,7,'时',2),C('画格',['A','B'])]:[R('从九点起',0,55,15,'分',5),C('要看的指针',hands)],(n,k,show)=>{
        const hour=i===7?n+2*k:9,min=i===7?0:n,clock=hour+':'+String(min).padStart(2,'0');
        const face=(x,y,h,m,s=1,sel=false)=>at(x,y,d(0,0,69,paper,sel?ochre:ink,3)+r(12,j=>at(0,0,at(0,-55,t(0,5,j||12,ink,14),1,-j*30),1,j*30))+
          [1,0].map(j=>{
            const needle=at(0,0,l(0,0,0,j?-30:-47,j===1?blue:coral,j?6:4)+l(0,0,0,j?-30:-47,'transparent',12),1,j===1?h*30+m/2:m*6);
            return i===7?needle:tap(1,j,needle);
          }).join('')+d(0,0,5,gold,ink),s);
        const art=bg()+(i===7?r(2,j=>tap(1,j,face(89+j*182,68,n+2*j,0,.84,j===k)+tab(89+j*182,145,116,'AB'[j]+(show?' · '+(n+2*j)+':00':''),j===k))):
          face(100,79,hour,min,1,true)+r(2,j=>tap(1,j,tab(265,49+49*j,130,hands[j],j===k)))+fit(265,139,show?(k?'hour hand':'minute hand'):'?',145,k?blue:coral,17))+
          (i===7?r(2,j=>tap(0,7+j*2,tab(90+180*j,181,130,'A = '+hours[j],7+j*2===n))):rail(min,0,0,55));
        return [art,i===7?'Frame '+'AB'[k]+': What time is it?':'Find the '+hands[k]+' hand.',i===7?'It is '+clock+'. 先看画格，再核对时针。':(k?'The short hand shows the hour.':'The long hand shows the minutes.')+' '+clock+' · 短针随分钟逐渐移动。'];
      });
  }
  for(const [i,a,z,sa,sz,ask] of [
    [11,'big stars','small stars','star','star','数一数大星和小星。改变其中一类，看看总数怎样变化。'],
    [56,'pens','books','pen','book','给每一类物品造 There is 或 There are 句子。'],
    [60,'fruit cards','animal cards','apple','panda','在复习词卡里分别数出水果和动物。'],
    [66,'balls','caps','ball','bluehat','调出“两只球、三顶帽子”的房间，再核对问题 How many caps?']
  ]){
    const one=s=>s==='caps'?'cap':s.slice(0,-1);
    add(picture,i,ask,[R(a,1,5,3),R(z,1,5,2)],(n,m,show)=>{
      const line=(x,name)=>x===1?'There is one '+one(name)+'.':'There are '+x+' '+name+'.';
      const art=bg()+r(2,j=>{
        const name=j?z:a,v=j?m:n;
        return b(10,6+j*97,340,89,paper,8)+fit(69,34+j*97,name,110,ink,14)+
          r(v,h=>at(145+42*h,34+j*97,shapes[j?sz:sa](),i===11?(j?.4:.8):.7))+rail(v,j,1,5,73+j*97);
      });
      return [art,line(n,a)+' '+line(m,z),i===66?'How many caps? '+m+'. '+(n===2&&m===3?'和目标一致。':'目标是 two balls and three caps。'):'In all: '+(m+n)+'. '+n+' + '+m+' = '+(m+n)+'。'];
    });
  }
  {
    const weather=['sunny','rainy'];
    add(picture,54,'独立切换今天和明天的天气。什么时候用 stay，什么时候用 turn？',[C('Today',weather),C('Tomorrow',weather,1)],(a,z,show)=>{
      const phrase=(a===z?'stay ':'turn ')+weather[z];
      const art=bg()+r(2,j=>{
        const k=j?z:a,x=88+j*184;
        return tap(j,1-k,b(x-77,13,154,127,k?sky:ivory,13)+t(x,36,j?'Tomorrow':'Today')+at(x,78,k?cloudRain():shapes.sun(),1.32)+t(x,126,weather[k],jade,16));
      })+fit(180,176,'It will '+(show?phrase:'… '+weather[z])+'.',318,blue,21);
      return [art,weather[a]+' → '+weather[z],'It will '+phrase+'. '+(a===z?'前后相同，用 stay。':'天气发生变化，用 turn。')];
    });
  }
  add(picture,55,'同样跑 5 秒，改变橙衣选手的速度。谁能写在 is faster than 前面？',[R('橙衣 Mia',1,5,4,'m/s'),C('镜头',['起点','5 秒后'],1)],(n,k,show)=>{
    const sentence=n===3?'They run at the same speed.':n>3?'Mia is faster than Ben.':'Ben is faster than Mia.';
    const art=bg()+r(2,j=>{
      const v=j?3:n,y=42+j*62;
      return b(9,y-30,342,59,paper,9)+fit(46,y-4,j?'Ben':'Mia',68)+t(46,y+15,v+' m/s',ink,13)+l(89,y+19,334,y+19,teal)+
        at(97+v*44*k,y,walking(j?blue:orange,'run'),.8);
    })+fit(180,149,show?sentence:'5 s  ·  Who is faster?',324,blue,16)+rail(n,0,1,5,179);
    return [art,'Mia '+(5*k*n)+' m / Ben '+(15*k)+' m',sentence+' 同时出发、相同用时，速度更大的选手走得更远。'];
  });
  add(picture,57,'点站点查看从家出发的路线，再拖动每段耗时。How long does it take?',[C('终点',['school','hall','park']),R('每一段',2,6,3,'min')],(h,m,show)=>{
    const places=['school','hall','park'],coords=[[121,47],[216,110],[314,47]],pts=[[38,110],...coords];
    const art=bg()+r(3,j=>l(...pts[j],...pts[j+1],j<=h?jade:'#bac9c5',6,'5 6'))+at(38,110,shapes.house(),.8)+t(38,150,'home')+
      r(3,j=>tap(0,j,at(...coords[j],d(0,0,31,j===h?gold:paper)+shapes[['school','hall','tree'][j]](),.78)+t(coords[j][0],coords[j][1]+40,places[j])))+
      fit(215,19,show?'It takes '+(h+1)*m+' minutes.':'How long does it take?',245,jade,15)+rail(m,1,2,6);
    return [art,'home → '+places[h]+' · '+m+' min per section','It takes '+(h+1)*m+' minutes. 沿路线经过 '+(h+1)+' 段，每段 '+m+' 分钟。'];
  });
  for(const bank of [amount,list,picture,events])for(const [id] of bank)if(!labs[id])throw Error('Unbound scene '+id);
  return labs;
})();
