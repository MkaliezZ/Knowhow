// Curated historical groups from handoff/R848/lessons.csv. Each year is a
// reference in the explanation, not necessarily the event's starting year.
// Negative years denote BCE. Original wording and page references stay in the
// course, with no external requests, dependencies or copy of the quiz answers.
const historyLabs = (() => {
  const groups=[
    ["商周政权与春秋战国","王朝起点有的只是约数。读周王室和诸侯的关系，分清都城东迁、各国变法和战争。","只有都城迁移的日期，能确定所有诸侯归属吗","还要看当时各地的控制和会盟记录",[["history.dynasty-transition-card",[-2070,-1600,-1046]],["history.spring-autumn-king-hegemons",[-770]],["history.shang-yang-reform-mechanisms",[-356]],["history.r848.007",[-260]]],["只核对周王室迁都地点","只查东周结束的年份"]],
    ["秦汉政权的建立与变动","秦亡与汉朝建立之间还有楚汉之争。跨过公元前后时，没有公元零年。","要解释秦朝为什么这样快灭亡，还要找什么","徭役、赋税和起义记录",[["history.qin-unification-timeline",[-221]],["history.qin-uprising-structural-trigger",[-209,-207]],["history.r847.017",[-202]],["history.early-han-recovery-policies",[-202]],["history.r848.012",[-154]],["history.r847.035",[9,25]],["history.r844.001",[25]],["history.huangjin-name-date",[184]]],["只比较秦汉都城的位置","只数两朝延续了多少年"]],
    ["汉唐时期的边疆与交往","西域都护、孙吴船队和文成公主入藏分别涉及治理、航行和交流。","只看船队抵达的年份，能认定当地的管辖制度吗","需要任官和行政管辖的记录",[["history.r846.003",[-60]],["history.r847.034",[230]],["history.tang-tibet-evidence-events",[641]]],["对照不同船只的航程","只看船队出发地"]],
    ["东汉末至西晋的政局","战役改变力量对比，政权建立还要看建国或称帝的记载。","如何分辨奠定基础和正式建国","把战役结果和建国记录对读",[["history.guandu",[200]],["history.red-cliffs",[208]],["history.three-kingdoms-overlap-map",[220,221,222,229]],["history.western-jin-unification-and-fragility",[266,280,316]]],["只统计双方参战人数","只核对战场地名"]],
    ["东晋南北朝与隋统一","南北政权可以同时存在。读政权变动，要先看所属地区，再看统一的范围。","怎样核对是否结束南北分裂","比较南北双方的政权更替与控制范围",[["history.eastern-jin-map-snapshot",[317,420]],["history.r846.005",[383]],["history.northern-wei-from-unification-to-luoyang",[439]],["history.northern-successor-branches",[577]],["history.sui-foundation-unification-timeline",[581,589]]],["只看南方一个都城的名称","只查北方一支军队的番号"]],
    ["唐朝的建立与兴衰","从建立到转折再到灭亡跨越多个世纪。安史之乱发生时唐朝还没有结束。","怎样解释唐朝由盛转衰","结合战乱与藩镇割据等长期变化",[["history.early-tang-founding-and-zhenguan",[618]],["history.r845.003",[690,705]],["history.tang-overview-turn",[755,907]],["history.r848.017",[875]],["history.late-tang-to-five-dynasties-map",[907]]],["只列唐初帝王在位年月","只统计起义的名称"]],
    ["宋辽夏与南宋","同一时期可能有多个政权。把建立、和议与都城变化分开，不能把相邻节点都理解成朝代取代。","什么资料有助于核对多个政权能否并立","同年不同地区的统治范围",[["history.liao-xixia-northern-song-coexistence",[916,1038]],["history.song-foundation-and-reunification-scope",[960]],["history.r848.025",[1044]],["history.jin-foundation-jingkang-and-southern-song",[1127]]],["各政权建都的建筑风格","一位君主的在位时间"]],
    ["蒙古政权与元朝统一","定国号、定都和完成统一是不同的步骤。把同一时期不同记载里的动词放在一起比较。","怎样核实定都时是否已完成统一","对照灭南宋和控制范围的记录",[["history.mongol-unification-yuan-and-southern-song",[1206,1271,1276,1279]],["history.yuan-capital-next-year",[1260,1271,1272]]],["只查定都时采用的地名","只比蒙古各部统一的年份"]],
    ["明清政权与治理","一次朝代更替可能涉及建立、迁都、入关等节点。还要分辨法律开始制订和正式颁行。","怎样核对法律沿革","比较不同版本和颁行记录",[["history.r845.008",[1368,1644]],["history.ming-code-revisions",[1397]],["history.r847.009",[1421]],["history.r844.006",[1616,1636,1644]],["history.r848.023",[1796]]],["只核对皇帝的在位年数","只比两处都城的街道图"]],
    ["明清对外交往与边界","把海上交往、边境议约、使团来访放在同一时期比较，注意它们要解决的问题不同。","一份海上通商规定能确定全部陆地边界吗","需要边界条约、附图等资料",[["history.zheng-he-voyages-routes-and-exchange",[1405,1433]],["history.r847.019",[1689]],["history.qing-overview-categories",[1689,1757]],["history.r848.024",[1793]]],["只统计到广州的商船","只核对郑和船队的航程"]],
    ["清朝边疆治理","收复、归附和设置行政机构各有含义。读图时先定位台湾、西北和西藏，再核对政策。","如何判断某地是否已经设立管理机构","核对设官和管辖范围的记录",[["history.zheng-chenggong-and-taiwan-recovery",[1661,1662]],["history.qing-taiwan-unification-and-administration",[1683,1684,1885]],["history.qing-northwest-governance-and-yili",[1762]],["history.r844.007",[1727]],["history.r847.021",[1771]]],["只看山川与地形图","只比较政权存在的年数"]],
    ["两次鸦片战争与通商","辨别战争爆发、战役发生和条约签订的先后。通商口岸如何变动还要核对两次战争后的条约。","判断通商口岸增加要查什么","前后条约中的口岸清单",[["history.lin-zexu-and-humen-public-ban",[1839,1840]],["history.first-opium-war-course-and-outcome",[1841,1842]],["history.nanjing-treaty-and-scope-of-sovereignty",[1842]],["history.r847.041",[1844]],["history.r848.027",[1856]],["history.yuanmingyuan-destruction-and-material-evidence",[1856,1860]],["history.r847.043",[1858,1860]]],["只数战争持续了几年","只查一处港口的贸易量"]],
    ["太平天国的兴衰","定都、军事行动与内部冲突是不同线索。南京与天京可能指同一城市。","怎样判断战事对政权的影响","结合战役结果和此后的局势",[["history.china-modern-ledger-renaming",[1851,1853]],["history.r848.028",[1853]],["history.taiping-tianjing-crisis-and-fall",[1856,1864]]],["只查起义前地方名称","只比较部队人数"]],
    ["晚清边疆与海防","军事占领、条约签署和行政变化有各自的时间。读边界图要先看图示年份。","怎样判断某年地图是否适合解释后来的边界","核对后续条约和实际管辖记录",[["history.r846.013",[1858]],["history.distinguish-occupation-marking-from-later-treaty-scope-on-an-ili-map",[1871,1881]],["history.social-records-province-proposal",[1884]],["history.sino-french-war-local-results-and-diplomacy",[1885]],["history.r847.045",[1874,1895]],["history.r847.047",[1887]],["history.jiawu-war-origins-and-chronology",[1894,1895]],["history.r848.029",[1894]],["history.social-records-newspaper-dates",[1894]]],["只查地图绘制工具","只比较纸面图幅大小"]],
    ["晚清变革与新式教育","新式学堂兴起和科举废除各有过程。改革遭遇挫折后，一部分教育措施仍会延续。","证明某所学堂在改革后继续运作要查什么","后续招生和办学记录",[["history.self-strengthening-education-and-new-services",[1862]],["history.distinguish-kangs-first-reform-memorial-copy-from-the-joint-petition",[1888,1895]],["history.social-records-reform-context",[1895]],["history.hundred-days-reform-measures-and-reversal",[1898]],["history.r846.015",[1898]],["history.trace-imperial-university-reopening-and-distinguish-its-successor-branches",[1902]],["history.late-qing-new-policies-and-constitutional-preparations",[1905]]],["只核对建立时的章程","只查同一地区的学校总数"]],
    ["义和团与八国联军侵华","事件、文物流失和条约后果需要不同的证据。找到年份后再看资料能回答哪一层问题。","核对流失典籍的去向要补什么","馆藏目录与流转记录",[["history.boxer-movement-social-context-and-limits",[1900]],["history.china-modern-ledger-loss",[1900]],["history.boxer-protocol-powers-and-burdens",[1901]]],["只查战争双方兵力","只查条约的签字时间"]],
    ["辛亥革命与民国初建","把组织成立、武装起义、临时政府成立和法律颁布分开。相同年份还需比较月日。","判断临时政府是否兑现承诺该查什么","政策实施和地方执行记录",[["history.sun-yat-sen-and-early-revolutionary-societies",[1894,1905]],["history.distinguish-an-editorial-an-indictment-and-a-judgment-in-the-subao-case",[1903,1904]],["history.early-uprisings-and-huanghuagang-memory",[1911]],["history.r847.048",[1911]],["history.revolution-timeline-1911",[1911,1912]],["history.china-modern-ledger-oath",[1912]],["history.r844.013",[1912]]],["只读就任时的誓词","只核对起义爆发地点"]],
    ["民国初年的政治与文化","政治冲突和思想文化变化可以同时发生。报刊发表能显示某一主张何时公开出现。","怎样了解思想实际传播的范围","发行、读者和其他报刊的记录",[["history.r847.049",[1913]],["history.r847.050",[1915]],["history.yuan-monarchy-and-national-protection",[1915,1916]],["history.r847.051",[1917]],["history.new-culture-publications-and-university",[1915]],["history.r846.016",[1918]]],["只看作者的出生年份","只核对文章的出版地点"]],
    ["五四运动与中国共产党成立","观察政治运动、思想传播和组织建设。判断不同群体参加的时间，需要对应群体的材料。","证明运动从学生扩展到社会各界要查什么","不同群体的行动记录",[["history.may-fourth-significance-and-education-access",[1919]],["history.china-modern-ledger-appeal",[1919]],["history.china-modern-ledger-study-group",[1920]],["history.r848.031",[1920]],["history.early-communist-groups-and-first-congress",[1921]],["history.r847.052",[1922]],["history.r847.053",[1923]]],["只读一份学生宣言","只查出版物印刷地点"]],
    ["国民革命与道路探索","从合作到破裂，再到武装起义和建立根据地，注意不同地区可能同时发生变化。","判断根据地建立条件要看什么","地形、组织建设和群众支持",[["history.first-kmt-ccp-cooperation-and-joint-program",[1923,1924,1926]],["history.r846.018",[1924]],["history.r848.033",[1927]],["history.nanjing-government-constituency-and-territorial-claim",[1927,1928]],["history.china-modern-ledger-turning",[1927]],["history.china-modern-ledger-site",[1927]],["history.nanchang-uprising-and-august-seven-conference",[1927]],["history.autumn-harvest-sanwan-and-jinggangshan",[1927,1928]],["history.gutian-conference-and-party-army-organization",[1929]],["history.r848.034",[1931]]],["只看一场战役的日期","只标出城市的直线距离"]],
    ["长征中的转折与会师","出发、会议、到达和会师对应不同阶段。事后的艺术作品还应与行军记录互证。","核实某支部队何时抵达要查什么","行军记录及同时期电文",[["history.fifth-encirclement-and-long-march-beginning",[1934]],["history.zunyi-meeting-and-revolutionary-turn@history/moe-junior-history-2025/90",[1935]],["history.long-march-stages-branches-and-convergence",[1935,1936]],["history.date-the-event-the-writing-and-the-first-performance-of-a-commemorative-work",[1964,1965]]],["只读后来创作的组歌","只看出发地的旧照片"]],
    ["从局部抗战到全民族抗战","把局部抵抗、全民族抗战开始和合作形成分开。地点相近和日期接近都不能代替行动证据。","核对某一地区的抗战开始时间要查什么","当地行动与当时记录",[["history.marco-polo-bridge-and-nationwide-resistance",[1931,1937]],["history.local-resistance-and-northeast-anti-japanese-united-army",[1932]],["history.december-ninth-movement-and-united-front-policy",[1935]],["history.r845.010",[1936]],["history.xian-incident-and-peaceful-settlement",[1936]],["history.china-modern-ledger-peace",[1937]],["history.china-modern-ledger-song",[1937]],["history.nanjing-massacre-and-independent-evidence",[1937]],["history.r848.035",[1937]],["history.r844.014",[1937]]],["只看战争结束时的地图","只核对别处战役的日期"]],
    ["抗战中的战场与动员","战场、运输、理论和文化动员相互联系。核对协作要看具体任务和实际执行。","怎样核对战场之间是否配合","双方行动时间、地点与任务",[["history.china-modern-ledger-argument",[1938]],["history.china-modern-ledger-education",[1938]],["history.anti-japanese-front-cooperation-and-society",[1940]],["history.frontal-resistance-and-war-phases",[1938]],["history.china-modern-ledger-duration",[1938]],["history.r845.013",[1940]],["history.r845.016",[1939]],["history.china-the-eastern-theater-and-allied-cooperation",[1942]]],["只比较战场直线距离","只看双方参战人数"]],
    ["抗战胜利的进程","胜利前的会议、反攻、签降和纪念日可在同一年。按年份定位后还要对读月日。","同年的事件怎样排先后","查各自的月日及活动记录",[["history.seventh-party-congress-and-guiding-thought",[1945]],["history.r846.021",[1945]],["history.r848.037",[1945]],["history.antijapanese-victory-causes-and-significance",[1945]],["history.r847.055",[1945]]],["只核对公历年份","只比较会场的大小"]],
    ["重庆谈判到解放战争胜利","谈判、法律政策和军事进程按不同材料记录。不同战役有时重叠，地点不能省略。","核实两场战役是否重叠要看什么","分别查两场战役的起止时间",[["history.china-modern-ledger-two-years",[1945,1946]],["history.china-modern-ledger-editorial",[1945]],["history.civil-war-outbreak-and-region-evidence",[1946]],["history.central-leadership-continues-during-northern-shaanxi-relocation",[1947]],["history.r846.022",[1947]],["history.dabie-mountains-and-strategic-offensive",[1947]],["history.liberated-area-land-reform-and-rural-support",[1947]],["history.r847.056",[1947]],["history.three-major-campaigns-and-peaceful-beiping",[1948,1949]],["history.yangtze-crossing-and-nanking-transition",[1949]],["history.second-plenum-and-democratic-revolution-victory",[1949]]],["只列双方将领","只标两处战场位置"]],
    ["新中国成立与制度建设","筹建、成立、制度确认和地方实施需要分别核实。先定位会议，再读文件。","确认一项制度何时在某地实施还要查什么","当地的机构设立与执行记录",[["history.first-pcc-and-common-program-building-state",[1949]],["history.founding-ceremony-public-announcement-and-symbols",[1949]],["history.founding-significance-sovereignty-and-world-context",[1949]],["history.national-song-submissions",[1949]],["history.r847.057",[1950]],["history.r847.058",[1951]],["history.autonomous-regions-map-and-development-evidence",[1947,1954,1955,1958]],["history.first-npc-and-constitution-of-1954",[1954]],["history.political-consultation-and-npc-institutional-distinction",[1949,1954]]],["只查宪法通过日期","只查首都的机构名录"]],
    ["新中国初期的内政与外交","比较建交、战争与国际会议。把人物经历放回具体的时间地点，再核对外交文件。","怎样核实一次国际会议的实际成果","会议文件与后续履行资料",[["history.r848.041",[1949]],["history.korean-war-entry-and-armistice-timeline",[1950,1953]],["history.honour-event-dating",[1950,1952]],["history.r847.061",[1954]]],["只看会议举办地点","只核对参会代表姓名"]],
    ["经济建设与社会改造","结合制度调整、生产组织和工业项目，区分计划、政策和实际产出。","核查某个生产目标是否实现要看什么","实际产量和统计口径",[["history.agrarian-reform-law-and-household-ownership",[1950]],["history.first-five-year-plan-projects-and-industrial-base",[1953,1957]],["history.transition-period-industrialization-and-transformation",[1956]],["history.r848.040",[1956]],["history.eighth-party-congress-social-needs-and-production@history/moe-junior-history-2025/101",[1956]],["history.ten-major-relationships-and-early-construction-debates",[1956]],["history.great-leap-and-communes-claims-versus-evidence@history/moe-junior-history-2025/102",[1958]],["history.r846.024",[1958]],["history.construction-exemplars-collective-work-and-evidence",[1960]],["history.economic-adjustment-after-severe-difficulties",[1961]]],["只读计划中的目标数字","只查工厂奠基日期"]],
    ["社会主义建设中的曲折与探索","把建设目标、社会冲击和恢复整顿分开，区分局部变化和一个历史阶段的结束。","怎样判断恢复的范围","按领域对读前后变化的资料",[["history.r847.063",[1964]],["history.cultural-revolution-timeline-and-social-effects@history/moe-junior-history-2025/106",[1966,1976,1975]],["history.r848.042",[1966]],["history.r847.067",[1977]],["history.r847.069",[1981]]],["只记录一个项目的完成日期","只看全国人口总数"]],
    ["新中国科技与重大工程","科研成果、投入使用与获奖可能相隔多年。要先说清比较的是哪一种日期。","如何确认科研成果何时真正开始应用","核对试用、推广或正式开通记录",[["history.science-milestones-and-first-earth-satellite",[1964,1966,1970]],["history.r847.065",[1965]],["history.r848.043",[1972,2015]],["history.r848.044",[1973]],["history.r847.074",[2006]],["history.eight-lower-index-launch-opening-and-return-as-separate-civil-space-milestones",[2020]],["history.r847.086",[2020]],["history.r848.048",[2020,2021]]],["只核对颁奖日期","只比较研究者的年龄"]],
    ["新中国对外交往","比较恢复席位、建立外交关系、参与组织和提出倡议。合作落地还需执行证据。","怎样核对一个合作项目是否真正落实","项目进度与实际运行记录",[["history.r844.016",[1971]],["history.r847.066",[1972,1978]],["history.r847.078",[1991,2001]],["history.read-diplomatic-speech-and-event-record-as-different-historical-evidence",[2006]],["history.r847.077",[2008]],["history.r847.085",[2013]]],["只读合作倡议","只查会议合影"]],
    ["改革开放与体制改革","从提出方向到地方试点再到制度建设，同一项改革可以有多个重要节点。","核实开放政策在不同城市的推进要查什么","分地区的政策和实际实施时间",[["history.r847.068",[1978]],["history.third-plenum-1978-and-economic-center",[1978]],["history.first-special-economic-zones-and-place-based-open-policy",[1980]],["history.urban-reform-1984-and-coastal-opening-expansion",[1984]],["history.hainan-pudong-and-deepening-of-opening",[1988,1990]],["history.distinguish-enterprise-autonomy-from-worker-pay-by-linking-two-dated-records",[1984]],["history.socialist-market-economy-target-and-institutions",[1992,1993]],["history.r847.073",[1992]],["history.r847.079",[2001]]],["只比较各地城市面积","只查一家企业的开业时间"]],
    ["改革开放以来的理论与目标","对照会议内容与文件，注意提出理论、写入文件和确立为指导思想各有语境。","如何分辨两次会议更新了什么","逐项对读报告和修改的文件",[["history.r847.070",[1982,1987]],["history.deng-xiaoping-theory-and-fifteenth-congress",[1997]],["history.r845.014",[2002]],["history.seventeenth-congress-and-scientific-development",[2007,2012]],["history.nineteenth-congress-guiding-thought-and-social-contradiction",[2017,1956]],["history.eighteenth-congress-china-dream-and-centenary-goals",[2012]],["history.evaluate-century-historical-lessons-across-periods",[2021]],["history.r848.047",[2017,2018]],["history.r848.046",[2013,2014]]],["只看会场位置","只比较参会代表人数"]],
    ["宪法与法治建设","法律通过、写入宪法和正式施行可能在不同年份。请先找材料中的动词。","判断某一天法律是否已经生效应看什么","施行条款和生效日期",[["history.r847.080",[1982,1997,1999]],["history.constitutional-events-calendar",[2014,2016,2018]],["history.r847.082",[2020,2021]],["history.r847.083",[2014,2015]]],["只查开始编纂的年份","只数法律条文"]],
    ["民生改善与社会发展","试点、扩大覆盖和全面实现目标涉及不同范围。区分制度覆盖与个人是否实际享受。","判断某项服务的实际使用情况要查什么","受益人和服务使用记录",[["history.separate-healthcare-scheme-coverage-and-actual-use-in-period-records",[2003]],["history.agricultural-tax-abolition-and-public-service-expansion",[2005,2006]],["history.date-the-rollout-of-compulsory-school-fee-relief-by-region-and-beneficiary",[2006,2007,2008]],["history.r847.072",[2002]],["history.first-centenary-goal-and-moderate-prosperity-milestones",[2021]],["history.poverty-alleviation-outcome-and-threshold-interpretation",[2020]],["history.r848.045",[1995]]],["只看制度颁布日期","只查项目名称"]],
    ["港澳回归与区域联系","区分国家治理、人员往来、经贸安排和交通设施。通车日期本身不能说明所有流量变化。","判断一座桥是否改善通行要补什么","通车前后可比的出行时间和客流",[["history.one-country-two-systems-proposal-and-negotiation",[1997,1999]],["history.r847.075",[1987,1993]],["history.distinguish-economic-agreement-policies-and-observed-local-uptake",[2003]],["history.bay-infrastructure-source",[2018]]],["只查桥梁总长度","只查开工日期"]],
    ["体育发展与国际赛事","把大赛获奖和赛事举办分开。赛事名称、组别和届次是核对记录的重要依据。","如何确认连续夺冠","逐届对照同一队伍的比赛结果",[["history.r847.088",[1981,1986]],["history.parallel-sport-editions",[2008]]],["只查一届比赛的冠军","只比较赛事举办地点"]],
    ["古罗马的政体与战争","辨认共和国与帝国的变化。跨公元前后比较时要注意没有公元零年。","哪里能核对政体实际怎样运转","官职、法律和决策过程的记录",[["history.roman-republic-institutions-and-citizen-struggles",[-509]],["history.r848.050",[-264,-146]],["history.roman-expansion-slavery-and-spartacus-uprising",[-73]],["history.compare-roman-title-ceremony-with-continuing-power",[-27]],["history.roman-division-western-fall-and-eastern-continuity",[-27,395,476]]],["只查战争的次数","只看城市建筑图"]],
    ["中世纪欧洲的政治与宗教","同一地区的王权和教会关系随时代改变。城市陷落与整个政权的终结要分开核实。","如何判断失去一座城市是否意味着国家结束","追查政权是否还在别处延续",[["history.franks-kingdom-conversion-and-church-relationship",[481]],["history.r848.051",[756]],["history.nine-upper-keep-an-early-territory-fill-apart-from-a-division-line",[800,843]],["history.byzantium-crises-1204-and-1453-timeline",[1204,1453]],["history.byzantine-art-orthodoxy-and-classical-transmission",[1453]]],["只查陷落当年的日期","只看这座城市的名称"]],
    ["远洋航行与殖民竞争","比较出发、抵达与返航的不同节点。一次海战胜利不等于立即建立全球优势。","如何还原一次航行的实际路线","逐段核对港口和航海记录",[["history.compare-first-arrival-and-geographical-naming",[1492]],["history.r846.029",[1498]],["history.r845.019",[1519,1522]],["history.colonial-rivalry-and-changing-overseas-control",[1588]]],["只比较起点与终点的距离","只核对船只数量"]],
    ["英国革命与议会制度","区分议会重开、内战、政体更替和法律限制。权力实际如何运行还应查政治记录。","怎样核实议会是否真正制约王权","对读法律与议会实际决策",[["history.separate-shared-crown-and-political-union",[1603,1707]],["history.english-parliament-taxation-and-petition-of-right",[1628]],["history.parliament-recall-1640-and-english-civil-wars",[1640,1642,1649]],["history.r847.103",[1649,1653,1660]],["history.r845.020",[1688,1689]],["history.english-bill-of-rights-and-limited-monarchy",[1689]]],["只核对君主即位日期","只核对内战开始的年份"]],
    ["美国独立与制度建设","宣布独立、军事胜利、承认独立与制定宪法是不同节点。文本原则还要与现实对照。","平等主张实际覆盖哪些人要查什么","法律适用范围与各群体处境",[["history.r847.104",[1773]],["history.r846.030",[1775,1777,1781]],["history.saratoga-alliance-yorktown-and-paris-treaty",[1776,1777,1781,1783]],["history.r848.054",[1776,1787]],["history.r847.105",[1787]]],["只核对宣言签署日期","只查总人口"]],
    ["法国革命与拿破仑时代","宣言、法典、革命和战争涉及不同社会群体。解释影响要考虑地区差异。","核实战争给当地造成什么影响要查什么","当地制度变化和战争负担",[["history.r847.106",[1789]],["history.r846.031",[1789]],["history.r844.010",[1789,1792,1804]],["history.napoleonic-civil-code-and-imperial-power",[1804]],["history.r847.107",[1812,1815]],["history.haitian-revolution-emancipation-and-independence",[1791,1804]]],["只查法典的颁布时间","只查战争爆发地点"]],
    ["美国内战与制度变动","当选、战争爆发、战时立法和修正案通过分别发生。核对废奴范围要看法律条款。","核实一项法律适用于哪些人要查什么","法条中的对象和适用条件",[["history.r848.060",[1860,1861]],["history.r845.021",[1862]],["history.civil-war-union-victory-and-constitutional-abolition",[1865]]],["只查法律通过的年份","只列交战双方名称"]],
    ["近代日本与明治维新","政权建立、迁都与法律变革可能发生在相同或不同年份。比较正式文件和实际措施。","怎样核对一项改革是否实施","政策条文与执行记录",[["history.meiji-modernization-and-regional-expansion-distinguished",[1868]],["history.separate-a-capital-city-renaming-date-from-government-relocation",[1868]],["history.order-meiji-programmes-and-constitutional-texts-by-function-and-period",[1868,1889,1946]],["history.r847.110",[1868]]],["只读改革前的地名","只查一次迁都的日期"]],
    ["工业革命与城市变化","技术发明、投入生产、交通应用和城市生活变化不是同一步。用可比记录核实推广范围。","怎样判断工厂是否普遍采用一项技术","不同时期工厂设备与使用情况",[["history.distinguish-application-and-invention-dates",[1785,1825]],["history.steam-railways-and-market-integration",[1825]],["history.industrial-chemistry-synthetic-dyes-and-new-materials",[1856]],["history.r846.032",[1903]],["history.r848.062",[1890]],["history.anchor-industrial-memoir-time-expressions",[1844,1845]]],["只查发明日期","只找最早的一家工厂"]],
    ["科学发现与传播","提出构想、完成发现、发表著作、获奖与普及有各自的时间。","如何判断一种发明是否普及","多个地区的实际使用记录",[["history.newton-principia-and-mathematical-explanation-of-motion",[1687]],["history.darwin-origin-and-history-of-evolutionary-evidence",[1859]],["history.sequence-curie-discovery-and-awards-as-different-records",[1898,1903,1911]],["history.separate-prize-fund-creation-first-award-and-later-prize-categories",[1901,1969]],["history.web-1989-and-information-society-adoption",[1989]]],["只看发现者获奖记录","只核对发明人姓名"]],
    ["马克思主义与工人运动","思想著作、跨国组织与具体行动分别提供不同线索。作品出版只能证明当时已公开发表。","判断一本书是否影响运动，还要查什么","参与者的阅读和行动记录",[["history.communist-manifesto-1848-content-and-milestone",[1848]],["history.distinguish-first-volume-and-complete-edition",[1867]],["history.trace-international-support-before-association",[1864]],["history.r844.012",[1871]],["history.eight-hour-demand-and-may-day-origin",[1886]]],["只核对出版年份","只查作者所在城市"]],
    ["第一次世界大战与战后秩序","开战、停战和签订条约不同。会议提出的安排和后来的执行情况也要分开。","怎样证明条约内容得到落实","参照执行文件和实际变化",[["history.sarajevo-july-crisis-and-escalation-decisions",[1914]],["history.r844.018",[1916]],["history.war-role",[1917]],["history.wwi-armistice-and-multiple-human-costs",[1918,1919]],["history.paris-participants-count",[1919]],["history.r847.118",[1919]],["history.paris-peace-conference-and-versailles-system-scope",[1919,1921,1922]],["history.league-of-nations-peace-aims-and-enforcement-limits",[1920]],["history.r845.024",[1922]]],["只查条约签署地点","只查会议开始时间"]],
    ["俄国革命与苏联建设","从农奴制改革到革命与国家建设，注意不同阶段的政治目标和经济措施。","核实经济政策效果要看什么","政策前后的可比生产和生活资料",[["history.russian-emancipation-1861-status-land-and-redemption",[1861]],["history.track-changes-in-tracing-time-and-affected-households-in-serfdom-codes",[1861]],["history.r846.033",[1917]],["history.lenin-april-theses-and-competing-1917-choices",[1917]],["history.october-revolution-and-global-socialist-movement-context",[1917]],["history.r847.117",[1918]],["history.soviet-union-1922-formation-and-1917-distinction",[1917,1922]],["history.soviet-war-communism-nep-and-tax-in-kind",[1921]],["history.r848.063",[1921]],["history.soviet-five-year-plans-heavy-industry-and-comparable-output",[1928]],["history.distinguish-a-constitutional-milestone-from-implementation-and-evaluation-of-an-economic-model",[1936]]],["只看计划指标","只看领导人名单"]],
    ["经济大危机与政治选择","各国应对危机的措施并不相同。比较危机和政权变动的时间可以先排除部分错误解释。","要证明两件事有因果联系还缺什么","中间过程和其他可能因素",[["history.production-purchase-gap",[1929]],["history.r847.119",[1929]],["history.new-deal-effects-and-limits-with-comparable-indicators",[1937,1938]],["history.nazi-rise-dictatorship-and-state-persecution",[1933]],["history.r848.066",[1922,1936]]],["只查两件事相隔的年数","只看两件事是否发生在同一国家"]],
    ["二战前的侵略与危机","不同战场的冲突起点有别。说明战争全面爆发时，还要指出讨论的地域与范围。","比较亚洲和欧洲战场应先确认什么","各自的地点与战事起止",[["history.axis-expansion-and-european-pacific-war-origins",[1931,1935,1939,1940]],["history.r845.022",[1935]],["history.r846.034",[1938]],["history.japanese-expansion-from-mukden-to-full-scale-war",[1931,1937,1941]],["history.r844.019",[1939]]],["只记录参战国数量","只比较首都之间的距离"]],
    ["第二次世界大战中的战场与会议","不同战场上的转折和盟国会议可以同时发生。不能将局部战事直接当作战争结束。","确定一场战争结束时应参照什么","投降文件与各战场的记录",[["history.r848.067",[1940]],["history.r844.020",[1941]],["history.declaration-by-united-nations-1942-and-allied-cooperation",[1942]],["history.r844.021",[1942,1943]],["history.r846.035",[1942]],["history.r847.121",[1942]],["history.cairo-conference-1943-and-allied-policy-on-japan",[1943]],["history.r844.022",[1944]],["history.yalta-potsdam-conference-and-proclamation-distinguished",[1945]],["history.wwii-surrender-1945-europe-asia-and-legal-dates",[1945]]],["一场局部战役的胜负","只看开战时的边界图"]],
    ["冷战与战后欧洲","政治主张、经济合作、军事集团和国家变动是不同线索。分清德国分裂与统一的阶段。","如何判断某国何时正式加入集团","成员名单和加入文件",[["history.truman-doctrine-and-1947-political-confrontation",[1947]],["history.marshall-plan-reconstruction-and-cold-war-alignment",[1947]],["history.r846.036",[1948,1949]],["history.german-occupation-berlin-crisis-and-two-german-states",[1949]],["history.nato-warsaw-pact-and-bipolar-alignment",[1949,1955]],["history.bloc-members",[1949]],["history.eastern-europe-1989-and-distinct-transitions",[1989,1990]],["history.two-turns",[1991]],["history.gorbachev-reforms-and-soviet-dissolution-1991",[1991]]],["只查组织成立日期","只查组织总部位置"]],
    ["亚非拉民族独立与社会变革","取得独立、收回经济主权和扩大政治权利各有条件。不能用单一日期代替全过程。","判断一国是否实际控制运河要查什么","管理权移交及运营记录",[["history.egyptian-wafd-1919-and-conditional-independence-1922",[1922]],["history.gandhi-1920-noncooperation-and-indian-mass-participation",[1922]],["history.r848.064",[1930]],["history.read-the-scope-of-a-historical-rights-provision-without-assuming-universal-enforcement",[1917]],["history.cardenas-agrarian-reform-and-oil-nationalization",[1938]],["history.r845.023",[1947]],["history.algerian-independence-and-decolonization-paths",[1954,1962]],["history.africa-year-1960-independence-and-decolonization-sequences",[1960,1957,1962]],["history.r847.122",[1952,1956]],["history.r847.123",[1959,1962]],["history.panama-canal-1977-treaties-and-1999-transfer",[1977,1999]],["history.south-africa-rights-timeline",[1991,1994]]],["只核对正式独立的日期","只查运河建成时间"]],
    ["战后国际组织与合作","对读倡议、签署、生效、机构成立和成员加入。它们未必同年。","要判断某国何时正式成为成员需查什么","入会文件及生效日期",[["history.postwar-economic-influence",[1944]],["history.un-date",[1945]],["history.western-european-coal-steel-eec-and-eu-stages",[1951,1967,1993]],["history.group-name-headcount",[1964]],["history.wto-1995-and-multilateral-trade-rules",[1994,1995,2001]],["history.declaration-members",[2001]],["history.bric-chronology",[2001,2009]],["history.g20-level-and-foundation",[1999,2008]],["history.climate-cooperation-paris-agreement-and-observed-results",[2015,2016]],["history.distinguish-a-womens-conference-commitment-from-observed-changes-in-participation",[1995]]],["只查机构成立日期","只比较现有成员总数"]],
  ];
  const labs={};
  let catalog;
  const approximate=new Set([-2070,-1600,-509]);
  const stamp=y=>(approximate.has(y)?'约':'')+(y<0?'公元前':'')+Math.abs(y)+'年';
  // Convert to a contiguous axis only for scale and distance. No year zero.
  const serial=y=>y<0 ? y+1 : y;
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text!==undefined) el.textContent=text;
    return el;
  };
  const button=(text,fn,cls='')=>{
    const el=make('button',cls,text);
    el.type='button';
    el.onclick=fn;
    return el;
  };
  const choose=(label,options,fn)=>{
    const el=make('select');
    el.setAttribute('aria-label',label);
    options.forEach((name,i)=>el.add(new Option(name,i)));
    el.onchange=()=>fn(el.selectedIndex);
    return el;
  };
  // Match only names explicitly mentioned in the explanation. These are
  // reading cues, not inferred coordinates or claims about an event's site.
  const places=('洛邑 洛阳 河南 河北 平城 长安 大都 建康 西域 西藏 台湾 新疆 夷洲 临安 官渡 赤壁 大泽乡 漠北 陕北 华北 东北 西北 南京 北京 北平 武昌 上海 重庆 西安 延安 香港 澳门 台湾 西宁 林县 贵州 武汉 徐州 山东 甘肃 天津 广州 海南 井冈山 遵义 瑞金 长春 深圳 浦东 南昌 台湾 南海 印度洋 东南亚 非洲 欧洲 北美 亚洲 太平洋 大西洋 罗马 伦敦 柏林 巴黎 莫斯科 君士坦丁堡 英国 法国 美国 德国 苏联 俄国 西欧 日本 意大利 奥地利 埃及 古巴 印度 巴基斯坦 巴拿马 雅尔塔 华盛顿 日内瓦 开罗 布雷顿森林 波兰 苏伊士运河 撒哈拉 阿尔及利亚 南非').split(' ');
  function desk(root,result,topic,[title,note,query,key,entries,distractors]){
    if(!catalog) {
      const history=window.humanities.find(c=>c.name==='history');
      catalog=new Map(history.details.map(d=>[d.topic,d]));
    }
    const events=entries.flatMap(([id,years])=>years.map(year=>({id,year,...catalog.get(id)})));
    const first=events.find(ev=>ev.id===topic);
    events.sort((a,b)=>a.year-b.year);
    let a=events.indexOf(first),b=events.findIndex((e,i)=>i>a&&e.id!==topic);
    if(b<0) b=events.findIndex(e=>e.id!==topic);
    const size=events.length,origin=serial(events[0].year);
    const span=serial(events.at(-1).year)-origin;
    // Timeline dots that share a year remain separate selectable entries.
    const x=i=>span?32+416*(serial(events[i].year)-origin)/span:240;
    const nav=make('div','hist-tools');
    const box=make('div','hist-desk');
    const guide=make('p','hist-guide','沿时间轴拖动乙，或在下方逐条读证。年份取自讲解，一条材料可有多个节点。');
    const stage=make('div','hist-view');
    const strip=make('div','hist-strip');
    const cards=make('div','hist-cards');
    const details=make('div','hist-notes');
    const test=make('div','hist-test');
    const browse=button('读时间轴',()=>switchMode('axis'));
    const compare=button('判断先后',()=>switchMode('guess'));
    const evidence=button('核对证据',()=>switchMode('evidence'));
    const tabs=[browse,compare,evidence];
    let mode='axis',response=-1;
    nav.append(...tabs);
    box.append(nav,guide,stage,strip,cards,details,test);
    root.append(box);
    const own=events.map((e,i)=>e.id===topic?i:-1).filter(i=>i>=0);
    const years=choose('甲 · 本课年份',own.map(i=>stamp(events[i].year)),n=>{a=own[n];change(b===a?b+1:b)});
    const options=choose('乙 · 对照材料',events.map(e=>stamp(e.year)+' · '+e.title),change);
    const prev=button('‹',()=>step(-1),'hist-arrow');
    const next=button('›',()=>step(1),'hist-arrow');
    prev.setAttribute('aria-label','前一条材料');
    next.setAttribute('aria-label','后一条材料');
    const bar=make('input','hist-range');
    bar.type='range'; bar.min=1; bar.max=size;
    bar.setAttribute('aria-label','比较材料序号');
    bar.oninput=()=>change(bar.valueAsNumber-1);
    const count=make('output','hist-count');
    strip.append(prev,bar,count,next);
    const choice=make('div','hist-selector');
    choice.append(options);
    strip.after(choice);
    if(own.length>1){
      const anchors=make('label','hist-pick','本课年份');
      anchors.append(years);choice.prepend(anchors);
    }
    const references=make('div','hist-places');
    const occur=new Map();
    for(const name of new Set(places)){
      const hits=events.flatMap((event,i)=>event.rule.includes(name)?[i]:[]);
      if(hits.length) occur.set(name,hits);
    }
    const shortcuts=[];
    if(occur.size){
      references.append(make('span','','讲解提到的地名'));
      for(const [name,hits] of occur){
        const link=button(name,()=>change(hits.find(i=>i>b)??hits[0]));
        link.setAttribute('aria-label',name+' · 查看下一条提及此地的讲解');
        shortcuts.push([link,hits]);
        references.append(link);
      }
      choice.after(references);
    }
    const fixed=make('article','hist-a'),moving=make('article','hist-b');
    cards.append(fixed,moving);

    function change(index){
      b=(index+size)%size;
      response=-1;
      paint();
    }
    function step(d){
      change(b+d);
    }
    function switchMode(nextMode){
      mode=nextMode;
      if(mode==='guess'&&(events[a].id===events[b].id||events[b].title.includes(String(Math.abs(events[b].year))))) {
        const other=events.findIndex(e=>e.id!==topic&&!e.title.includes(String(Math.abs(e.year))));
        if(other>=0)b=other;
      }
      response=-1;
      paint();
    }
    function renderAxis(hidden) {
      const u=x(a),v=x(b),start=Math.min(u,v),width=Math.abs(u-v);
      const mark=(i,lane,tag,fill)=>{
        const pos=x(i),cx=Math.max(83,Math.min(397,pos)),y=lane?119:9;
        return '<g><path d="M'+pos+' 83V'+(lane?103:62)+'L'+cx+' '+(lane?119:46)+'" stroke="'+fill+'" stroke-width="2" fill="none"/>'+
          '<rect x="'+(cx-78)+'" y="'+y+'" width="156" height="36" rx="9" fill="'+fill+'"/>'+
          '<text x="'+cx+'" y="'+(y+24)+'" fill="#103142" font-size="18" font-weight="700">'+tag+' · '+stamp(events[i].year)+'</text>'+
          '<circle cx="'+pos+'" cy="83" r="'+(lane?8:12)+'" fill="'+fill+'" stroke="#123949" stroke-width="3"/></g>';
      };
      const distinct=new Map();
      events.forEach((e,i)=>distinct.set(e.year,i));
      const line='<path d="M23 83H458m-9-6 9 6-9 6" fill="none" stroke="#97b9ba" stroke-width="2"/>';
      const dots=[...distinct.values()].map(i=>'<circle cx="'+x(i)+'" cy="83" r="5" fill="#b5d5d4" stroke="#173646" stroke-width="1.5"/>').join('');
      const glow='<rect x="'+start+'" y="67" width="'+width+'" height="32" rx="4" fill="#8cd8be34"/>';
      stage.innerHTML='<svg viewBox="0 0 480 165" aria-hidden="true" focusable="false" text-anchor="middle">'+
        (hidden?'':glow)+line+dots+mark(a,false,'甲','#91e4c6')+(hidden?
        '<text x="240" y="141" font-size="18" fill="#ffe398">乙的年份在哪里？</text>':mark(b,true,'乙','#ffd892'))+'</svg>';
      stage.dataset.masked=String(hidden);
    }
    function showSource(card,i,tag,hidden) {
      const e=events[i],heading=make('div','hist-stamp',tag+' · '+(hidden?'待判断':stamp(e.year)));
      const title=make('strong','',hidden?e.title.replace(/(?:公元)?前?[0-9]{3,4}年/g,'某年'):e.title);
      card.replaceChildren(heading,title);
      if(hidden){
        const masked=e.rule.replace(/(?:公元)?前?([0-9]{1,4})(?=年|[至—－][0-9]{3,4}年)/g,(_,n)=>Number(n)===Math.abs(e.year)?'【乙】':'某');
        const focus=masked.split('。').find(s=>s.includes('【乙】'));
        card.append(make('p','',focus?focus+'。':'请根据材料主题判断。'));
        return;
      }
      const quote=make('p');
      const numeral=String(Math.abs(e.year));
      const pattern=new RegExp('(^|[^0-9])('+numeral+')(?=年|[至—－][0-9]{3,4}年)');
      const match=pattern.exec(e.rule);
      if(match){
        const at=match.index+match[1].length;
        quote.append(e.rule.slice(0,at),make('mark','',numeral),e.rule.slice(at+numeral.length));
      }else quote.textContent=e.rule;
      card.append(quote,make('small','','课程讲解 · 对应课标第 '+e.page+' 页'));
    }
    function outcome() {
      const left=events[a].year,right=events[b].year,diff=Math.abs(serial(right)-serial(left));
      if(!diff)return '两处标出的年份相同。月份和日期还需另查，不能由此判断事件同时发生。';
      const before=right<left?'乙早于甲':'乙晚于甲',approx=approximate.has(left)||approximate.has(right);
      return before+'，年份相差'+(approx?'约 ':' ')+diff+' 年。'+
        (left*right<0?'跨越公元前后时没有公元零年。':'这是年份之差，实际间隔还要看月日。');
    }
    let pointer=null;
    function move(ev){
      if(ev.pointerId!==pointer)return;
      const bounds=stage.getBoundingClientRect();
      const at=(ev.clientX-bounds.left)*480/bounds.width;
      const nearest=events.map((e,i)=>i).reduce((pick,i)=>Math.abs(x(i)-at)<Math.abs(x(pick)-at)?i:pick,0);
      if(b!==nearest)change(nearest);
    }
    stage.onpointerdown=ev=>{
      if(mode!=='axis'||ev.button!==0||pointer!==null)return;
      pointer=ev.pointerId;stage.setPointerCapture(pointer);move(ev);
    };
    stage.onpointermove=move;
    stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=ev=>{
      if(ev.pointerId===pointer)pointer=null;
    };
    function paint(){
      const guessing=mode==='guess',checking=mode==='evidence',hidden=guessing&&response<0;
      const left=events[a],right=events[b];
      tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(['axis','guess','evidence'][i]===mode)));
      box.dataset.mode=mode;
      guide.textContent=guessing?'只看标出的年份，乙相对甲是更早、同年还是更晚？':checking?
        '回看这一组材料，找出能支持判断的证据。':'拖动乙或逐条读证。各点按年份间隔定位，同年记录可用箭头切换。';
      strip.hidden=choice.hidden=guessing;
      references.hidden=guessing;
      for(const [el,hits] of shortcuts)el.setAttribute('aria-pressed',String(hits.includes(b)));
      years.selectedIndex=own.indexOf(a);options.selectedIndex=b;
      bar.value=b+1;bar.setAttribute('aria-valuetext',stamp(right.year)+' · '+right.title);
      count.textContent=(b+1)+' / '+size;
      renderAxis(hidden);
      showSource(fixed,a,'甲',false);showSource(moving,b,'乙',hidden);
      details.hidden=hidden||checking;
      details.textContent=note;
      test.replaceChildren();test.hidden=mode==='axis';
      if(mode==='axis'){
        result.textContent=a===b?'甲乙指向同一处记录。换一个年份或另一份材料比较。':outcome();
        return;
      }
      const correct=checking?(title.charCodeAt(0)+title.length)%3:right.year<left.year?0:right.year===left.year?1:2;
      const labels=checking?[...distractors]:['乙更早','同年','乙更晚'];
      if(checking)labels.splice(correct,0,key);
      if(checking)test.append(make('strong','',query+'？'));
      const row=make('div','hist-answers');
      test.append(row);
      labels.forEach((label,i)=>{
        const opt=button(label,()=>{
          response=i;paint();
          test.querySelectorAll('.hist-answers button')[i].focus({preventScroll:true});
        });
        opt.setAttribute('aria-pressed',String(i===response));
        if(i===response)opt.dataset.correct=String(i===correct);
        row.append(opt);
      });
      if(guessing&&response>=0&&events.some((e,i)=>i!==b&&e.id!==topic&&!e.title.includes(String(Math.abs(e.year))))){
        test.append(button('换一组',()=>{
          for(let n=1;n<=size;n++){
            const i=(b+n)%size,e=events[i];
            if(i!==a&&e.id!==topic&&!e.title.includes(String(Math.abs(e.year)))){
              change(i);test.querySelector('button').focus({preventScroll:true});return;
            }
          }
        },'hist-again'));
      }
      result.textContent=response<0?(guessing?'选出乙与甲的先后关系，再查看两段讲解。':'时间轴提供先后线索。要解释关系，还需要哪些材料？'):
        (response===correct?'判断正确。':'再核对一下。')+(checking?(response===correct?note:'这条证据不能独自解决问题。'+note):outcome());
    }
    paint();
  }
  for(const group of groups){
    for(const [id] of group[4]){
      if(labs[id])throw Error('Duplicate timeline entry '+id);
      labs[id]={model:'history-timeline',title:group[0],run:(root,result)=>desk(root,result,id,group)};
    }
  }
  return labs;
})();
