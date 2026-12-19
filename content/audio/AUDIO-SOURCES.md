# 听辨录音来源

## English reservation listening clips

`english-reservation-01.wav` and `english-reservation-02.wav` are original synthetic recordings of scripts written for Knowhow. See the [project license and attribution](../../NOTICE.md) for these scripts and recordings.

Both clips were rendered locally with Piper 1.8.0 using Bryce Beattie’s US English **LJSpeech (medium)** voice. Beattie released this voice model into the public domain. Keith Ito’s public-domain LJ Speech dataset supplied its training recordings. The distributed files contain newly synthesized speech. [Voice author and license](https://brycebeattie.com/files/tts/) · [LJ Speech dataset](https://keithito.com/LJ-Speech-Dataset/) · [Piper model card](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

The repository assets are mono, 22,050 Hz, 16-bit PCM WAV files. The rendering engine and model are local production tools. [Piper](https://github.com/OHF-Voice/piper1-gpl) · [GNU FAQ on program output](https://www.gnu.org/licenses/gpl-faq.html#GPLOutput)

## 普通话听指令与听故事

八段脚本取自 Knowhow 原创诊断题，在本地用 Kokoro v1.0 的普通话音色 zf_xiaoxiao 合成。录音为单声道、24,000 Hz、16 位 PCM WAV。题目保留原编号，原文随作答反馈显示。模型和音色属于制作工具。 [Kokoro 模型卡](https://huggingface.co/hexgrad/Kokoro-82M) · [音色说明](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)

## 艺术一至二年级听辨

十段 `arts-g12-*.wav` 是 Knowhow 合成的短音型，采用 16,000 Hz 单声道 16 位 PCM WAV。强弱比较改变振幅，高低比较改变基频，快慢比较改变发音间隔，音色比较改变谐波配比。二拍与三拍用等间隔的合成音呈现不同重拍位置。录音与原创题目随 Knowhow 按项目许可证分发。

## 艺术三至五年级听辨

八段 `arts-g35-*.wav` 采用同样的 PCM 格式。旋律走向题改变相邻音的高度，力度题在等速下改变振幅，结构题用原创短旋律标示主题的返回，声部题以相同旋律错开与不同旋律同时出现作对照。所有音型独立合成，按项目许可证分发。

## 艺术六至七年级听辨

六段 `arts-g67-*.wav` 为 Knowhow 独立合成的练习音型，采用 16,000 Hz 单声道 16 位 PCM WAV。重音题比较两层声音在同拍和拍间的位置，动机题比较短旋律的局部变化与整体换段，进入点题比较主旋律与伴奏开始的时点。录音随原创题按项目许可证分发。

## 艺术八至九年级听辨

两段 `arts-g89-theme-*.wav` 使用 16,000 Hz 单声道 16 位 PCM WAV。第一段的末句将原主题整体升高并保持节奏与相邻音程。第二段在中句改变主题结尾，随后转入下行的对比句。各音型独立创作和合成，随原创题按项目许可证分发。

## 高中艺术选择性必修听辨

`arts-g11-ensemble-balance.wav` 两遍使用同一段合成旋律。第二遍减弱旋律进入附近的持续声部。`arts-g11-audio-seam.wav` 比较同一合成音型在硬剪接和短交叉淡化下的效果，后段的高音标记保持同一时点。两段均为 Knowhow 用合成振荡音独立制作的 16,000 Hz 单声道 16 位 PCM WAV，随题按项目许可证分发。

`arts-g11-shared-melody.wav` 也采用上述 PCM 格式。两遍保持相同的低声部与共同句点，第二遍只在高声部的空隙加入短经过音。音型由 Knowhow 独立编写与合成，随题按项目许可证分发。

`arts-g11-local-note-timing.wav` 采用同一 PCM 格式。两遍维持相同敲击间隔、音高和总时长，第二遍的第三个高音延后 165 毫秒，其他音的时间相同。音型由 Knowhow 独立编写与合成，随题按项目许可证分发。

`arts-g11-string-attack-and-sustain.wav` 为 Knowhow 独立合成的弦声音色对照，16,000 Hz 单声道 16 位 PCM。两段音均长 1.6 秒，基频约 293.66 Hz，谐波配比和峰值相同，中间留白 0.5 秒。第一段起音快，随后衰减。第二段持续增强至收音。素材用于比较奏法所对应的声音包络。

高中的两个节奏版本比较听例采用同样的 PCM 格式，均由 Knowhow 独立合成。低声部给出等间隔拍点，高声部用相同起音数呈现四拍内不同的疏密次序。

- `arts-g11-compare-phrase-density.wav` 的两段拍速相同，高音分别在句首或句末加密。
- `arts-g11-recognize-rescaled-rhythm.wav` 先给出示范，再比较两个候选版本。甲同时改变音高和整段速度，乙与示范同速但加密位置不同。

## 英语课标听辨题

以下录音使用项目原创台词，以本页所列 Piper 和公有领域 LJSpeech 声线离线合成。学生端通过音频作答，台词供教师核对。词重音、意群停顿与校园广播按各题实际播放内容评分。独立朗读和口头交流另需课堂录音或当场观察。

| 文件 | 录音材料 |
| --- | --- |
| english-implied-intent-01.wav | Thank you for asking me to lead the practice on Friday evening. My last bus leaves before it starts. Is there a Saturday group? |
| english-implied-intent-02.wav | I have put the new map on the wall, but the corner keeps falling down. I see you have some tape. Could I have a little? |
| english-junior-instructions-01.wav | Welcome to the art club. Before you go in, show your green card. You may bring a pencil, but we have some here. |
| english-junior-instructions-02.wav | For today only, leave your bag by the door. Then give your name to Kim. A notebook is useful, but you can join without one. |
| english-listen-map-01.wav | Start at the star. Follow the path to the right. Stop at the second box. |
| english-listen-map-02.wav | Start at the dot. Go down one square, then right one square. Put your bag there. |
| english-oral-story-chain-01.wav | The school garden was locked, so Ana could not water the beans. She saw the caretaker carrying the garden key towards the gate. Ana picked up the watering can again. |
| english-oral-story-chain-02.wav | Ben was taking a class photo when the camera battery died. Jo found a charger, but the room had no power. Then a classmate held up her charged phone. Everyone was still standing in place. |
| english-phrase-groups-01.wav | After lunch, we draw. |
| english-phrase-groups-02.wav | Near the school gate, the two friends waited. |
| english-primary-actions-01.wav | Touch your ear. Then point to the floor. |
| english-primary-actions-02.wav | Put your hands on your knees. Now lift one hand and wave. |
| english-school-notice-01.wav | This is a message for the art club. Our drawing session begins at four today. Meet in the library. The art room is closed. |
| english-school-notice-02.wav | For the school book swap, bring a book with your name inside. The swap begins on Thursday, in the hall. You can collect a book after lunch. |
| english-senior-clarification-01.wav | Last entry is at four. The galleries close at five. A visitor asks, does last entry mean I have to leave at four? |
| english-senior-definition-01.wav | For this survey, a visit means one entry through the gallery door. Someone who leaves for lunch and comes back makes a second visit. |
| english-senior-definition-02.wav | In this library study, a return means a book placed in the box. Three books brought back together give three returns. Scanning a book twice adds no extra return. |
| english-senior-talk-01.wav | My proposal is to keep the reading room open after five. For instance, twelve students arrived just after closing last Friday. You might say one Friday proves very little. I agree. So I propose a trial for four Fridays before we decide. |
| english-spoken-pause-01.wav | Oh, no. More paper, please. |
| english-spoken-pause-02.wav | Let's help, May. |
| english-student-bulletin-01.wav | A short update on the after-school bus. It will still leave at four. Road work means it will leave from the east gate today, instead of the sports hall. |
| english-student-bulletin-02.wav | Here is an update for the science fair. The talks will stay in the hall. The plant display has moved to the library. It opens at half past two, after the first talk. |
| english-weather-change-01.wav | We planned to draw outside. It is raining now. Let us draw in the hall. |
| english-weather-change-02.wav | It was windy this morning. The wind has stopped. Take your kite home. We can play ball outside instead. |
| english-word-beats-01.wav | Rabbit. Rabbit. |
| english-word-beats-02.wav | Today. Today. |

## 预备级活动与学业质量听辨

本组采用项目原创台词和同一公有领域 LJSpeech 英语声线，以 Piper 离线合成。预备级录音在两步指令或故事的动作之间留出操作时间。教师可在[活动指南](../practice/english-preparatory.md)查看道具和观察方法。

| 录音 | 教师台词 |
| --- | --- |
| [english-junior-spelling-club-card.wav](english-junior-spelling-club-card.wav) | Clerk: I'll check both names for your club card. First name: J-A-Y. Family name: M-O-S-S. Have I got those right? / Student: The first name is right. My family name starts with R, as in red. Please keep the other letters. / Clerk: So the only change is the first letter of your family name? / Student: Exactly. Thank you. |
| [english-junior-spelling-name-tag.wav](english-junior-spelling-name-tag.wav) | Clerk: Let me check the spelling for your name tag. B-E-L-L. Is that right? / Student: Please change the first letter to D, as in dog. / Clerk: Let me read it back. D-E-L-L. / Student: Yes, that's right. |
| [english-prep-listen-book.wav](english-prep-listen-book.wav) | Open your book. Close your book. |
| [english-prep-listen-cat-ball.wav](english-prep-listen-cat-ball.wav) | Cat has a ball. It rolls away. Cat looks in the box. No ball! Cat looks under the chair. There it is! |
| [english-prep-listen-circle-blue.wav](english-prep-listen-circle-blue.wav) | Draw a circle. Colour it blue. |
| [english-prep-listen-cup-spoon.wav](english-prep-listen-cup-spoon.wav) | Point to the cup. Put the spoon in the cup. |
| [english-prep-listen-duck-scarf.wav](english-prep-listen-duck-scarf.wav) | Duck is cold. Bear has a hat and a scarf. Bear gives the scarf to Duck. Now Duck is warm. |
| [english-prep-listen-stand-clap.wav](english-prep-listen-stand-clap.wav) | Stand up. Clap once. |
| [english-quality-primary-greeting.wav](english-quality-primary-greeting.wav) | Good morning, Mia. It is nice to see you! |
| [english-quality-primary-new-partner.wav](english-quality-primary-new-partner.wav) | Bye, Ben! Oh, hello! You must be my new partner. I'm Eva. |
| [english-quality-primary-praise.wav](english-quality-primary-praise.wav) | Your picture is lovely, Mia! I really like the little blue bird. |
| [english-quality-upper-club-time.wav](english-quality-upper-club-time.wav) | Here is a message for the drawing club. Today we will meet in the art room at two o’clock. Please bring a pencil. |
| [english-quality-upper-visitor-update.wav](english-quality-upper-visitor-update.wav) | A quick change for our story afternoon. Mrs Green will still tell the story at three. Meet her in the library today, not in the music room. |
| [english-two-artists-requests.wav](english-two-artists-requests.wav) | Bo says, I draw slowly, but I like my picture. I want to try the next one on my own. Lin says, I can't start mine. Can you help me choose a colour? |

## 英语重音对照和语境猜词

四段录音采用 Knowhow 原创英文脚本和本页所列公有领域 LJSpeech 声线，以 Piper 离线合成，为单声道、22,050 Hz、16 位 PCM WAV。两段重音题各以同一句合成读法为底，通过 Praat 调整对应词的音高、时值并微调响度，保留其余词的语音内容。课堂上可用两种不同的误听内容引出学生本人朗读。

| 文件 | 录音内容 |
| --- | --- |
| [english-focus-person-or-object.wav](english-focus-person-or-object.wav) | Nina packed the lemons. 第一遍强调 Nina，第二遍强调 lemons。 |
| [english-focus-colour-or-day.wav](english-focus-colour-or-day.wav) | Maya sent the blue folder on Monday. 第一遍强调 blue，第二遍强调 Monday。 |
| [english-context-infer-unlit.wav](english-context-infer-unlit.wav) | We took the short path to practice. It was unlit. There were no lights between the gate and the hall. We could only see the steps when a guard turned on a lamp. |
| [english-context-infer-muffled.wav](english-context-infer-muffled.wav) | The announcement was muffled. I could hear a voice but I could not make out the words. I asked the hall monitor to repeat the room number by the doorway. It was Room Twelve, not Room Two. |

## 五至六年级意群、范读和复述

四段为 Knowhow 原创英文脚本，继续采用本页所列公有领域 LJSpeech 声线，以 Piper 合成单声道 22,050 Hz、16 位 PCM WAV。练习分别需要学生听出完整词组、对照两种停顿、辨认问答用途和记录两个人物的需要。

| 文件 | 录音内容 |
| --- | --- |
| [english-upper-model-meaning-group.wav](english-upper-model-meaning-group.wav) | After lunch, we meet by the library. 时点后有一处停顿。 |
| [english-upper-model-question-reply.wav](english-upper-model-question-reply.wav) | Are the cards ready? Yes. They are on the desk under the blue sign. |
| [english-upper-model-split-location.wav](english-upper-model-split-location.wav) | Please put the box by the desk. 第一遍在 by 后留出明显停顿，第二遍在同一短语中连贯读出地点。 |
| [english-upper-retell-from-a-card.wav](english-upper-retell-from-a-card.wav) | Jo took a big sheet for the poster. Ana needed a piece so she could make a sign. Jo shared half of the sheet. Both of them finished their work. |

## 义务教育英语语音附录

30 段录音采用 Knowhow 独立编写的台词和本页所列的公有领域 LJSpeech 声线，以 Piper 1.8.0 离线生成，为单声道、22,050 Hz、16 位 PCM WAV。两组语调用同一句的底稿在 Praat 调整句尾音高，以便对照升降。节奏题用刻意拉长连接词的版本与自然范读对照。素材供听辨，学生的实际发音在课堂上记录。[语音课堂活动](../practice/english-pronunciation.md)

| 录音 | 内容与播放顺序 |
| --- | --- |
| [english-phon-letters-abcde.wav](english-phon-letters-abcde.wav) | D / B / E / A / C |
| [english-phon-letters-fghij.wav](english-phon-letters-fghij.wav) | J / G / I / F / H |
| [english-phon-letters-klmno.wav](english-phon-letters-klmno.wav) | M / O / K / N / L |
| [english-phon-letters-pqrst.wav](english-phon-letters-pqrst.wav) | T / R / P / S / Q |
| [english-phon-letters-uvwxyz.wav](english-phon-letters-uvwxyz.wav) | V / Y / U / Z / X / W |
| [english-phon-letters-replace-middle.wav](english-phon-letters-replace-middle.wav) | First label. M, C, J. Second label. M, V, J. |
| [english-phon-letters-replace-last.wav](english-phon-letters-replace-last.wav) | First label. P, G, E. Second label. P, G, D. |
| [english-phon-initial-m.wav](english-phon-initial-m.wav) | map / mouse / cup / tap |
| [english-phon-initial-p.wav](english-phon-initial-p.wav) | pen / phone / peach / bend |
| [english-phon-vowels-ee.wav](english-phon-vowels-ee.wav) | seed / green / goat / house |
| [english-phon-vowels-oa.wav](english-phon-vowels-oa.wav) | boat / road / loud / blue |
| [english-phon-vowels-ou.wav](english-phon-vowels-ou.wav) | out / shout / group |
| [english-phon-consonants-sh.wav](english-phon-consonants-sh.wav) | shop / sheep / chat / chop |
| [english-phon-consonants-ch.wav](english-phon-consonants-ch.wav) | cheese / chain / ship / shape |
| [english-phon-consonants-th.wav](english-phon-consonants-th.wav) | thin / thank / them / chin |
| [english-phon-clusters-l.wav](english-phon-clusters-l.wav) | glide / blue / clap / flap |
| [english-phon-clusters-mixed.wav](english-phon-clusters-mixed.wav) | slice / plot / brick / crab |
| [english-phon-clusters-s.wav](english-phon-clusters-s.wav) | smile / skip / spill / step |
| [english-phon-clusters-three.wav](english-phon-clusters-three.wav) | spray / strap / scrap |
| [english-phon-clusters-pr-qu.wav](english-phon-clusters-pr-qu.wav) | print / quick |
| [english-phon-stop-picture.wav](english-phon-stop-picture.wav) | 第一遍 picture。第二遍在 k 与后面的辅音间故意多读一个听得见的元音。 |
| [english-phon-stop-blackboard.wav](english-phon-stop-blackboard.wav) | 第一遍 black 后故意插入元音。第二遍连读 blackboard。 |
| [english-phon-link-turn-on.wav](english-phon-link-turn-on.wav) | Turn on the light. 第一遍把 turn 和 on 隔开。第二遍连续读。 |
| [english-phon-link-pick-it-up.wav](english-phon-link-pick-it-up.wav) | Pick it up. 第一遍连续读。第二遍在 pick 和 it 之间加入明显停顿。 |
| [english-phon-weak-to.wav](english-phon-weak-to.wav) | I want to read. 第一遍在 to 上用较完整的元音，第二遍用短而轻的元音。 |
| [english-phon-weak-and.wav](english-phon-weak-and.wav) | Tea and toast. 第一遍轻读 and。第二遍强调 and 并保留完整读音。 |
| [english-phon-intonation-at-nine.wav](english-phon-intonation-at-nine.wav) | At nine. 第一遍句尾升调，用作核实。第二遍句尾降调，可作确认。 |
| [english-phon-intonation-room-three.wav](english-phon-intonation-room-three.wav) | Room three. 第一遍句尾降调，可确认地点。第二遍句尾升调，可向同伴核实。 |
| [english-phon-rhythm-map-gate.wav](english-phon-rhythm-map-gate.wav) | Bring a map to the gate. 第一遍故意把连接成分拉得饱满，第二遍重拍在 bring、map、gate，短连接自然带过。 |
| [english-phon-rhythm-bag-shelf.wav](english-phon-rhythm-bag-shelf.wav) | Leave the bag on the shelf. 第一遍重拍在 leave、bag、shelf，第二遍故意拖长语流中的连接部分。 |

## 义教英语教学案例听力

11 段录音采用 Knowhow 原创台词，使用本页所列公有领域 LJSpeech 声线，以 Piper 1.8.0 离线生成。文件为单声道、22,050 Hz、16 位 PCM WAV。每段对话由同一合成声线朗读，换人时留停顿。题目通过对话内容区分人物、时间、行动和转述责任。[教学案例及课堂活动](../practice/english-teaching-cases.md)

| 录音 | 依播放顺序排列的各轮台词 |
| --- | --- |
| [english-case-family-album-count.wav](english-case-family-album-count.wav) | How many people are in your picture, Tia? / There are four. My father is here. My two cousins sit by the tree, and I am next to them. |
| [english-case-family-job-role.wav](english-case-family-job-role.wav) | Is this your aunt? / Yes. She's a bus driver. In this photo she's holding my violin. She helps me carry it after my lesson. |
| [english-case-chores-week-plan.wav](english-case-chores-week-plan.wav) | Do you want to draw with us after class, Kim? / Not today. I need to put the cups away at home. Can we draw on Friday? / Friday works for me. See you then. |
| [english-case-chores-new-invitation.wav](english-case-chores-new-invitation.wav) | Let's play a board game after lunch, Mei. / I'm going to feed the rabbit first. Shall we meet at two? / Two is fine. I have to leave at three. / Then let's play from two to half past two. |
| [english-case-chores-phone-routine.wav](english-case-chores-phone-routine.wav) | Hello, this is Ana. Are you free now, Jo? / I usually wash the cups after dinner, but right now I'm putting books on the shelf. Could you call at four? / Sure, I'll call then. |
| [english-case-chores-phone-cousin.wav](english-case-chores-phone-cousin.wav) | Hello, Leo. Do you usually set the table? / Yes, but today my cousin is doing it. I'm hanging up the towels now. Let's talk again when I'm done. |
| [english-case-river-first-report.wav](english-case-river-first-report.wav) | When and where did you see foam? / At four in the afternoon, just downstream from the footbridge. / Did you see where it came from? / No. A person near the bridge said it came from a drain, but I didn't see that. |
| [english-case-river-follow-up.wav](english-case-river-follow-up.wav) | Did you see the same thing today? / At five, I looked at the water from the path upstream from the footbridge. It looked clear. I did not visit the downstream bank. / So we only know what it looked like at that place today. We still haven't got the lab report. |
| [english-case-picnic-call-first.wav](english-case-picnic-call-first.wav) | Hi, this is Ava. We leave at nine on Saturday. Let's meet by the school gate. / What should Dana's group bring? / Please remind them to bring plates. My group already has cups and apples. |
| [english-case-picnic-change-call.wav](english-case-picnic-change-call.wav) | A quick change to the picnic plan. We'll meet at the library entrance instead of the school gate. / Is it still nine on Saturday? / Yes. Please tell Dana's group to bring plates as planned. Ava's group already has the cups. |
| [english-case-picnic-transfer-activity.wav](english-case-picnic-transfer-activity.wav) | Could you pass a message to Ezra about the art display? It's at four on Thursday in Room Six. / I have the time and room. Who should bring the stands? / Ezra's group should bring two stands. We've got the markers already. |

## 人教版 PEP 六年级上册诊断录音

32 段录音使用 Knowhow 独立编写的英语台词。使用本页所列公有领域 LJSpeech 声线，以 Piper 1.8.0 离线生成。文件为单声道、22,050 Hz、16 位 PCM WAV。同一声线朗读不同轮次，换人时留停顿。题目靠语言线索识别人和行动，教师可查看台词核对。[六年级上册教材定位](../textbooks/english-primary-pep-grade6-upper.md)

| 录音文件 | 各轮台词 |
| --- | --- |
| [english-pep6-upper-trip-habit-first.wav](english-pep6-upper-trip-habit-first.wav) | Lena, do you usually draw at home on Saturdays? / Yes, I do. Last Saturday I visited a small boat museum with my aunt. |
| [english-pep6-upper-trip-habit-new-place.wav](english-pep6-upper-trip-habit-new-place.wav) | Do you and Ali usually ride bikes on Sundays, Jon? / We do. Yesterday it rained. We went to the town library and saw a model bridge. / We might go to the train museum next week. |
| [english-pep6-upper-trip-place-activity-basic.wav](english-pep6-upper-trip-place-activity-basic.wav) | How was your trip to the print museum, Aya? / It was great. We went there by bus and looked at old maps. My favourite part was using an old printing tool. |
| [english-pep6-upper-trip-place-activity-transfer.wav](english-pep6-upper-trip-place-activity-transfer.wav) | Mia, what did you like at Clear Lake? / I liked the lights along the shore. We watched them from the steps. / I'm Omar. I went later and liked the story our guide told us about an old ferry. |
| [english-pep6-upper-festival-past-yes-basic.wav](english-pep6-upper-festival-past-yes-basic.wav) | How was the school art day yesterday, Kim? / It was fun. I made a paper flower. / Did you paint a card, too? / No, I didn't. I took some photos. |
| [english-pep6-upper-festival-past-transfer.wav](english-pep6-upper-festival-past-transfer.wav) | What did you do at the winter party, Nina? / I sang with my cousins. My brother made a paper star. / Did you both take photos? / No, just my brother did. |
| [english-pep6-upper-event-role-and-reaction.wav](english-pep6-upper-event-role-and-reaction.wav) | What did you do at the school fair, Bo? / I made a paper kite. My sister watched the boats start. I liked helping the younger pupils fly their paper kites best. |
| [english-pep6-upper-event-role-and-reaction-transfer.wav](english-pep6-upper-event-role-and-reaction-transfer.wav) | I ran in the relay race at the park, said Isa. / I took pictures near the finish line, said Ken. I liked all the cheering, but I did not run. |
| [english-pep6-upper-health-stated-and-planned-basic.wav](english-pep6-upper-health-stated-and-planned-basic.wav) | Aya, can you come on the class trip? / My head hurts today. I can't come. / You could rest for a while. / Yes. My aunt is coming at three. I will stay with her this afternoon. |
| [english-pep6-upper-health-stated-and-planned-transfer.wav](english-pep6-upper-health-stated-and-planned-transfer.wav) | My throat hurts, Noa. I won't run today. / Pat, perhaps you should sit with the teacher for a while. / I can do that. My dad will meet me at the school gate at noon. |
| [english-pep6-upper-wellbeing-class-talk-basic.wav](english-pep6-upper-wellbeing-class-talk-basic.wav) | Is the class talk about our maths test? / No. Next week we will share ways to make a new pupil feel welcome. / Good idea. We can talk about clubs and games. |
| [english-pep6-upper-wellbeing-class-talk-transfer.wav](english-pep6-upper-wellbeing-class-talk-transfer.wav) | What could we do if a new pupil doesn't know anyone? / We could ask them to join a game at lunch tomorrow, said Nina. / Let's first ask which games they enjoy. |
| [english-pep6-upper-allowance-listen-amount-basic.wav](english-pep6-upper-allowance-listen-amount-basic.wav) | Mia, how much did you have before today? / Forty yuan. I got sixteen yuan this morning. Now I have fifty-six yuan. |
| [english-pep6-upper-allowance-listen-amount-transfer.wav](english-pep6-upper-allowance-listen-amount-transfer.wav) | I had forty-two yuan yesterday. I paid twelve yuan for a book this morning. / And the ruler for six yuan, Bo? / I may get that tomorrow. I haven't bought it. |
| [english-pep6-upper-allowance-decide-need-basic.wav](english-pep6-upper-allowance-decide-need-basic.wav) | I need a bus ticket for our school trip. I'm going to buy it first. / And the toy car? / Maybe later. I haven't decided. |
| [english-pep6-upper-allowance-decide-need-transfer.wav](english-pep6-upper-allowance-decide-need-transfer.wav) | I am going to buy paper for our project today. / We need twelve yuan for the bus tomorrow. Will you keep it? / Yes. I want a new bag too, but I'll wait until next month. |
| [english-pep6-upper-space-view-listen-basic.wav](english-pep6-upper-space-view-listen-basic.wav) | In the first picture, we can see the path from the ground. The second picture is from a station high above Earth. It shows where the river meets the sea. |
| [english-pep6-upper-space-view-listen-transfer.wav](english-pep6-upper-space-view-listen-transfer.wav) | We took the first photo outside the hall. You can see its clock. / The second photo came from space. It shows the long coastline. You cannot see the clock in it. |
| [english-pep6-upper-planet-evidence-listen-basic.wav](english-pep6-upper-planet-evidence-listen-basic.wav) | Here is the latest update from our Mars display. A sample from the ground contained ice. The team is still checking what the other parts of the sample can tell us. |
| [english-pep6-upper-planet-evidence-transfer.wav](english-pep6-upper-planet-evidence-transfer.wav) | What can these old valleys tell us? / They show that water flowed here long ago. The report does not confirm that anything lived here. |
| [english-pep6-upper-energy-project-question-basic.wav](english-pep6-upper-energy-project-question-basic.wav) | What do we know about the hall? / We know it uses power for the lights and fans. We'd like to find out when it uses the most power. |
| [english-pep6-upper-energy-project-question-transfer.wav](english-pep6-upper-energy-project-question-transfer.wav) | We found out that the largest reading on Tuesday was after lunch. / Do we know whether that happens every day? / No. Let's check on Friday, too. |
| [english-pep6-upper-energy-action-listen-basic.wav](english-pep6-upper-energy-action-listen-basic.wav) | How can our class save electricity? / When the room is empty, the last group can turn off the lights. / Yes, let's use that idea. |
| [english-pep6-upper-energy-action-listen-transfer.wav](english-pep6-upper-energy-action-listen-transfer.wav) | We want to compare the reading with the light on and with it off. / Let's use this same room when it is empty. Use the same length of time for each reading. / Good plan. We will use the same meter. |
| [english-pep6-upper-museum-revision-retell-basic.wav](english-pep6-upper-museum-revision-retell-basic.wav) | What did you see at the museum, Lele? / I saw a model glider above our heads. A guide told me that it shows how people once studied flight. |
| [english-pep6-upper-museum-revision-retell-transfer.wav](english-pep6-upper-museum-revision-retell-transfer.wav) | In the first room I saw a small boat model, said Rui. / Where is the real boat? / I didn't see it. The sign said the original boat is at another site. |
| [english-pep6-upper-event-photo-plan-listen-basic.wav](english-pep6-upper-event-photo-plan-listen-basic.wav) | Last year our group read a story with our neighbours for arts day. / What will we do this year? / We are going to sing with them next month. |
| [english-pep6-upper-event-photo-plan-listen-transfer.wav](english-pep6-upper-event-photo-plan-listen-transfer.wav) | This is the photo from the small hall last Friday. Hana and Lee played a song. / Did they paint our poster? / Not then. The class is going to paint one next Friday. |
| [english-pep6-upper-earth-moon-sun-fact-card-basic.wav](english-pep6-upper-earth-moon-sun-fact-card-basic.wav) | Let's finish our space cards. Earth travels around the Sun. The Moon goes around Earth. Put each fact on the right card. |
| [english-pep6-upper-earth-moon-sun-fact-card-transfer.wav](english-pep6-upper-earth-moon-sun-fact-card-transfer.wav) | Turn the ball on its own, please. That's the first motion to show. / Now move the ball around the lamp. Keep the lamp in the middle. The ball can still turn as it travels. |
| [english-pep6-upper-energy-talk-outline-listen-basic.wav](english-pep6-upper-energy-talk-outline-listen-basic.wav) | First, let's ask why the fans are left on when the hall is empty. / Then I can show what the group recorded on Tuesday. / We can end with a small change to try. |
| [english-pep6-upper-energy-talk-outline-listen-transfer.wav](english-pep6-upper-energy-talk-outline-listen-transfer.wav) | Our table is about one hall, not all the rooms. / What could we ask people to try? / Ask the last group to turn the fans off when the hall is empty, and to write down the time for one week. |

## 人教版 PEP 六年级下册诊断录音

12 段录音由 Knowhow 独立编写并用 Piper 1.9.0、Cori medium 英式音色合成，输出为单声道 22,050 Hz、16 位 PCM WAV。开篇录音供口语和学唱前的理解练习，正文录音供营地听辨、节目顺序、人物行动和观点核对。Cori 音色使用 Cori Samuel 的 LibriVox 录音，基于 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 配音文本 |
| --- | --- |
| `english-pep6-lower-happy-together-u1-greet-audio-basic.wav` | At our club I say hello when a visitor arrives. Then I point to a picture card. The card shows the game we can play together. |
| `english-pep6-lower-happy-together-u1-greet-audio-transfer.wav` | We both know some English, so we try that first. If I miss a word, I ask my partner to say it again. |
| `english-pep6-lower-happy-together-u1-camp-listen-basic.wav` | My name is Ola. I can speak English. I haven't made a paper boat before. Shall we make one together now? |
| `english-pep6-lower-happy-together-u1-camp-listen-transfer.wav` | This is Mika. I can use English for our group task. Let's draw a map of the camp together after lunch. |
| `english-pep6-lower-happy-together-u1-show-order-basic.wav` | We have two acts. Theo is first, with photos of the garden. May is second. She will sing a song in English. |
| `english-pep6-lower-happy-together-u1-show-order-transfer.wav` | First comes Rosa. She can speak Spanish and English and will show us a picture. Then Arun will read a poem. |
| `english-pep6-lower-happy-together-u1-show-profile-basic.wav` | Our first guest, Eva, will show a drawing. Our second guest is Lia. She speaks French and English. She will play some music. |
| `english-pep6-lower-happy-together-u1-show-profile-transfer.wav` | Rosa is from Spain and will read a poem in Spanish. Aki is from Japan. He will do a magic trick and explain it in Japanese and English. |
| `english-pep6-lower-happy-together-u1-hero-listen-basic.wav` | Ned says his role model works in the school library. She helps new pupils find books they can enjoy. His friend chooses a cleaner who keeps their street tidy. |
| `english-pep6-lower-happy-together-u1-hero-listen-transfer.wav` | Uma admires her neighbour Asha. Asha fixed the light on a neighbour's bike. Rui chose Lee, who reads with children after school. |
| `english-pep6-lower-happy-together-u1-action-audio-basic.wav` | Sam made a new map. People couldn't read his first map, so he tried larger letters. Then he asked two friends to test it. |
| `english-pep6-lower-happy-together-u1-action-audio-transfer.wav` | Mo stayed after school yesterday. She showed two new team members how to use the sign-in sheet. They filled it in themselves. |

### 人物海报配套项目

四段听辨使用 Knowhow 原创台词及合成配音。学生用录音和题目资料卡核对谁做了什么，或听出追问的要点再做回答。

| 文件 | 原创台词 |
| --- | --- |
| `english-pep6-lower-happy-together-project-profile-listen-basic.wav` | The note says that Sam brought some books. On Friday, Sam read one of them to two new pupils in the hall. |
| `english-pep6-lower-happy-together-project-profile-listen-transfer.wav` | Jo made three large signs for visitors. Ana stood by the side gate and showed visitors the way. Both jobs were on Saturday. |
| `english-pep6-lower-happy-together-project-audience-listen-basic.wav` | Your poster says that Lian made signs for the library. Who did the signs help? |
| `english-pep6-lower-happy-together-project-audience-listen-transfer.wav` | Your picture shows Emi outside the hall. What time did she begin helping? |

## 人教版 PEP 五年级下册诊断录音

42 段录音使用 Knowhow 独立编写的英语台词。以 Piper 1.8.0 和本页所列公有领域 LJSpeech 声线离线生成，为单声道、22,050 Hz、16 位 PCM WAV。对话用停顿分开轮次，词音对照在示例间留出听辨时间。学生根据录音作答，教师可核查下表台词。[五年级下册教材定位](../textbooks/english-primary-pep-grade5-lower.md)

| 录音文件 | 各轮台词 |
| --- | --- |
| [english-pep5-lower-rules-required-basic.wav](english-pep5-lower-rules-required-basic.wav) | Welcome to the small animal show. You must stay behind the yellow line. Please don't open the gate or give food to the animals. |
| [english-pep5-lower-rules-required-transfer.wav](english-pep5-lower-rules-required-transfer.wav) | Today you can take pictures of the posters in the hall. / What about the dancers in the practice room? / Please do not photograph people in that room. |
| [english-pep5-lower-rules-turn-basic.wav](english-pep5-lower-rules-turn-basic.wav) | The line is long. Can we walk to the front? / Please wait in line and keep your voices low. You can go in when it is your turn. |
| [english-pep5-lower-rules-turn-transfer.wav](english-pep5-lower-rules-turn-transfer.wav) | Until noon you wait at the red door. At noon, the line will move to the blue door. Please still wait for your turn before you go in. |
| [english-pep5-lower-ey-sound-basic.wav](english-pep5-lower-ey-sound-basic.wav) | Donkey. Valley. / Grey. Obey. |
| [english-pep5-lower-ey-sound-transfer.wav](english-pep5-lower-ey-sound-transfer.wav) | Money. Grey. / Honey. They. |
| [english-pep5-lower-community-route-basic.wav](english-pep5-lower-community-route-basic.wav) | Go east along King Street. Pass the library, then turn north at Pine Lane. Your stop is across the lane from the park. |
| [english-pep5-lower-community-route-transfer.wav](english-pep5-lower-community-route-transfer.wav) | The path behind the park is closed today. / Which gate should I use? / Go north on Pine Lane. Use the park gate on your right just after you pass the library junction. |
| [english-pep5-lower-community-job-action-basic.wav](english-pep5-lower-community-job-action-basic.wav) | What does Mira do? / She works as a nurse. / Is she working at the clinic today? / No. She is helping at the community book sale today. |
| [english-pep5-lower-community-job-action-transfer.wav](english-pep5-lower-community-job-action-transfer.wav) | Rui repairs bikes for work. Today is the community open day. This afternoon he is showing visitors the way from the hall to the garden. |
| [english-pep5-lower-community-facilities-basic.wav](english-pep5-lower-community-facilities-basic.wav) | Our new community has one reading room beside the hall. / Do we have space for games, too? / Yes. There are two courts behind the hall. |
| [english-pep5-lower-community-facilities-transfer.wav](english-pep5-lower-community-facilities-transfer.wav) | Keep the garden and the two small shops on the map. / What about a pool? / Maybe next year. It isn't in today's plan. |
| [english-pep5-lower-oi-oy-shared-basic.wav](english-pep5-lower-oi-oy-shared-basic.wav) | Coin. Toy. / Coin. Toy. |
| [english-pep5-lower-oi-oy-shared-transfer.wav](english-pep5-lower-oi-oy-shared-transfer.wav) | Join. Joy. / Join. Joy. |
| [english-pep5-lower-season-reason-basic.wav](english-pep5-lower-season-reason-basic.wav) | I like autumn best, said Mina. I can walk in the park when the weather is cool. / I like winter, said Lei. I enjoy the shows inside our town hall. |
| [english-pep5-lower-season-reason-transfer.wav](english-pep5-lower-season-reason-transfer.wav) | Bo, does the rain change your weekend game on the grass? / Yes. We can play inside the hall instead. / My show is already indoors, said Nina. I can still go. |
| [english-pep5-lower-calendar-event-month-basic.wav](english-pep5-lower-calendar-event-month-basic.wav) | This year our sports day is in October. Reading week is in November. It starts on the sixth. |
| [english-pep5-lower-calendar-event-month-transfer.wav](english-pep5-lower-calendar-event-month-transfer.wav) | The class show was on the sixth of May. / Has it changed? / Yes. It will be on the eighth of May. We will still start at ten. |
| [english-pep5-lower-ou-ow-sound-basic.wav](english-pep5-lower-ou-ow-sound-basic.wav) | Cloud. Down. / Snow. Slow. |
| [english-pep5-lower-ou-ow-sound-transfer.wav](english-pep5-lower-ou-ow-sound-transfer.wav) | Cloud. Show. / Crowd. Grow. |
| [english-pep5-lower-hometown-place-detail-basic.wav](english-pep5-lower-hometown-place-detail-basic.wav) | I live in Maple Town. It is known for an old covered bridge. My cousin lives in Lake Town. |
| [english-pep5-lower-hometown-place-detail-transfer.wav](english-pep5-lower-hometown-place-detail-transfer.wav) | Pine End is a town near the hills. It is famous for its old stone gate. Visitors can join a short walk that starts from the gate. |
| [english-pep5-lower-compare-places-criterion-basic.wav](english-pep5-lower-compare-places-criterion-basic.wav) | River Town is known for sweet rolls and a walk by the river. / Hill Town has rice cakes and a tower on the hill. |
| [english-pep5-lower-compare-places-criterion-transfer.wav](english-pep5-lower-compare-places-criterion-transfer.wav) | At Leaf Bay, visitors can walk on a short path beside the sea. It also has a coat shop. / In Orange Town, visitors can walk through an orchard. There's a nice cake shop, too. |
| [english-pep5-lower-silent-letters-heard-basic.wav](english-pep5-lower-silent-letters-heard-basic.wav) | Knit. / Write. / Lamb. |
| [english-pep5-lower-silent-letters-heard-transfer.wav](english-pep5-lower-silent-letters-heard-transfer.wav) | Please knock on the door. Lee has a band around his wrist. He gives me a thumbs up. / Knock. Wrist. Thumb. |
| [english-pep5-lower-leg-mode-basic.wav](english-pep5-lower-leg-mode-basic.wav) | How do you get to school, Lin? / I walk from home to the bus stop. Then I take the bus to school. |
| [english-pep5-lower-leg-mode-transfer.wav](english-pep5-lower-leg-mode-transfer.wav) | I usually go to the station by bike and then take the train. / Today the bike is at the shop. I am going to the station on foot. I'll take the same train. |
| [english-pep5-lower-weekend-route-goal-basic.wav](english-pep5-lower-weekend-route-goal-basic.wav) | Are you walking to the park on Saturday, Zoe? / No. I'm going to the art room in West Town. I'll take the train. |
| [english-pep5-lower-weekend-route-goal-transfer.wav](english-pep5-lower-weekend-route-goal-transfer.wav) | How shall we go to the book fair? We could take a taxi. / Let's go by bus. It's cheaper and still gets us there before ten. / All right. We'll take the bus. |
| [english-pep5-lower-travel-survey-listen-basic.wav](english-pep5-lower-travel-survey-listen-basic.wav) | Seven students are going to the park this weekend. Four will walk there. The other three will go by bus. |
| [english-pep5-lower-travel-survey-listen-transfer.wav](english-pep5-lower-travel-survey-listen-transfer.wav) | Six pupils are going to the pool. Two of them plan to take the bus. / Five are visiting the library. Three of that group will take the bus. |
| [english-pep5-lower-lr-blends-basic.wav](english-pep5-lower-lr-blends-basic.wav) | Blue. Clean. / Blue. Clean. |
| [english-pep5-lower-lr-blends-transfer.wav](english-pep5-lower-lr-blends-transfer.wav) | Flow. Draw. / Flow. Draw. |
| [english-pep5-lower-s-and-three-blends-basic.wav](english-pep5-lower-s-and-three-blends-basic.wav) | Skip. / Spin. / Stop. |
| [english-pep5-lower-s-and-three-blends-transfer.wav](english-pep5-lower-s-and-three-blends-transfer.wav) | We will meet by the street with tall trees. / Street. |
| [english-pep5-lower-summer-plan-when-basic.wav](english-pep5-lower-summer-plan-when-basic.wav) | I'm going to the lake in July, said Ella. / Have you chosen a place to stay? / Not yet. We need to find one. |
| [english-pep5-lower-summer-plan-when-transfer.wav](english-pep5-lower-summer-plan-when-transfer.wav) | Our plan said we would leave on the eighteenth of July for Hill Town. / We still want to go there. Change our date to the twentieth, please. |
| [english-pep5-lower-trip-order-listen-basic.wav](english-pep5-lower-trip-order-listen-basic.wav) | Let's choose which train to take. / We need to check when the museum opens before we buy the tickets. Then we can choose a train. |
| [english-pep5-lower-trip-order-listen-transfer.wav](english-pep5-lower-trip-order-listen-transfer.wav) | We have to meet the guide at ten. / The craft room is closed in the morning. Could we go after lunch? / Yes. Let's put it after lunch and keep the morning guide. |
| [english-pep5-lower-travel-source-listen-basic.wav](english-pep5-lower-travel-source-listen-basic.wav) | We want to walk around Stone Town on Saturday. We know how to get there. / What do we still need to find out? / We need to see whether it will rain on Saturday. |
| [english-pep5-lower-travel-source-listen-transfer.wav](english-pep5-lower-travel-source-listen-transfer.wav) | Last year's leaflet says the museum opens at nine. / Today's museum notice says Sunday visits start at eleven. We are going this Sunday. / Let's use the Sunday hours from today's notice. |

## 人教版 PEP 五年级上册诊断录音

44 段录音使用 Knowhow 独立编写的英语台词。以 Piper 1.8.0 和本页所列公有领域 LJSpeech 声线离线生成，为单声道、22,050 Hz、16 位 PCM WAV。对话用停顿区分轮次，拼读题在词之间留出听辨时间。[五年级上册教材定位](../textbooks/english-primary-pep-grade5-upper.md)

| 录音文件 | 各轮台词 |
| --- | --- |
| [english-pep5-upper-classmate-intro-basic.wav](english-pep5-upper-classmate-intro-basic.wav) | Our new classmate is Leo. He wears round glasses and he can take good photos. / Could someone show Leo how to use our school map? He would like help with that. |
| [english-pep5-upper-classmate-intro-transfer.wav](english-pep5-upper-classmate-intro-transfer.wav) | Nora writes short plays for fun. Her friend has seen two of them. / We don't know if she wants to read one aloud at the club. Ben, please ask her. |
| [english-pep5-upper-festival-roles-basic.wav](english-pep5-upper-festival-roles-basic.wav) | I can make signs, but I can't lead the dance, said Ivy. / I can lead the dance, said Sam. Can you make the sign for our group? |
| [english-pep5-upper-festival-roles-transfer.wav](english-pep5-upper-festival-roles-transfer.wav) | Ada can finish the poster before lunch. / The poster needs to go up at two. Ada will be at a piano lesson then. Who can hang it? |
| [english-pep5-upper-ai-ay-basic.wav](english-pep5-upper-ai-ay-basic.wav) | Rain. / Stay. |
| [english-pep5-upper-ai-ay-transfer.wav](english-pep5-upper-ai-ay-transfer.wav) | Brain, branch. / Spray, spring. |
| [english-pep5-upper-different-plans-basic.wav](english-pep5-upper-different-plans-basic.wav) | Ming: Could we draw the sign first? I have the paper here. / Eva: The music room closes soon. Shall we practise the song first? / Ming: Yes, let's do that. We can draw after practice. |
| [english-pep5-upper-different-plans-transfer.wav](english-pep5-upper-different-plans-transfer.wav) | Jo: I can meet on Thursday after school. I have the photos ready. / Leena: The art room is busy then. What about Friday before school by the library? / Jo: That works. I'll bring the photos. |
| [english-pep5-upper-school-project-feeling-basic.wav](english-pep5-upper-school-project-feeling-basic.wav) | I wrote the beginning. There are still three parts to finish, and we need them tomorrow. I'm worried. |
| [english-pep5-upper-school-project-feeling-transfer.wav](english-pep5-upper-school-project-feeling-transfer.wav) | We had different ideas about the display. I want to tell someone what happened first. / Can you listen for a minute, please? I can think about what to do afterwards. |
| [english-pep5-upper-feelings-book-basic.wav](english-pep5-upper-feelings-book-basic.wav) | Ira was worried about reading the opening. Her partner offered to practise it with her after class. Ira felt calmer. |
| [english-pep5-upper-feelings-book-transfer.wav](english-pep5-upper-feelings-book-transfer.wav) | Tia was excited to show her paper bridge. It fell off the desk and she looked upset. / Ali helped her put it back together. When it stood again, Tia smiled. |
| [english-pep5-upper-ee-ea-basic.wav](english-pep5-upper-ee-ea-basic.wav) | Green. / Team. |
| [english-pep5-upper-ee-ea-transfer.wav](english-pep5-upper-ee-ea-transfer.wav) | Week. / Clean. / Bread. |
| [english-pep5-upper-weekly-schedule-basic.wav](english-pep5-upper-weekly-schedule-basic.wav) | On Wednesday we have music before lunch. Our art club meets after school that day. / Basketball club meets after school on Thursday. |
| [english-pep5-upper-weekly-schedule-transfer.wav](english-pep5-upper-weekly-schedule-transfer.wav) | Ava has piano at four on Thursday. Her robot club used to meet on Thursday too. / The robot club now meets at three on Friday. Please keep the piano time as it is. |
| [english-pep5-upper-weekend-regular-basic.wav](english-pep5-upper-weekend-regular-basic.wav) | I often put our books away on Saturday. This Saturday I'm going to the library afterwards. |
| [english-pep5-upper-weekend-regular-transfer.wav](english-pep5-upper-weekend-regular-transfer.wav) | Nia: I usually help with breakfast on Sundays. / Lee: Can you set the table for lunch this Sunday? We will be back late. / Nia: Yes. I'll help at lunch this week. |
| [english-pep5-upper-ie-igh-basic.wav](english-pep5-upper-ie-igh-basic.wav) | Pie. / Night. |
| [english-pep5-upper-ie-igh-transfer.wav](english-pep5-upper-ie-igh-transfer.wav) | Tie. / Bright. / Sigh. |
| [english-pep5-upper-habit-advice-basic.wav](english-pep5-upper-habit-advice-basic.wav) | During the reading break, please put your phone away. / After the break we will use the phones for a class photo. |
| [english-pep5-upper-habit-advice-transfer.wav](english-pep5-upper-habit-advice-transfer.wav) | If the yard stays closed, you can use the indoor hall. / Before you leave the classroom, please tell your teacher where you are going. |
| [english-pep5-upper-habit-checklist-basic.wav](english-pep5-upper-habit-checklist-basic.wav) | Elin: I left my water bottle at home twice this week. / Gus: I brought my water bottle. I forgot my library book yesterday. |
| [english-pep5-upper-habit-checklist-transfer.wav](english-pep5-upper-habit-checklist-transfer.wav) | For our afternoon reading group, we take a short break at three. / A class may still be using the reading room. If it is, please take the break in the hall. |
| [english-pep5-upper-oa-ow-basic.wav](english-pep5-upper-oa-ow-basic.wav) | Coat. / Grow. |
| [english-pep5-upper-oa-ow-transfer.wav](english-pep5-upper-oa-ow-transfer.wav) | Road. / Show. / Crowd. |
| [english-pep5-upper-food-order-basic.wav](english-pep5-upper-food-order-basic.wav) | What would you like for lunch? / I'd like noodles, please. / Would you like tea? / Water, please. No tea, thank you. |
| [english-pep5-upper-food-order-transfer.wav](english-pep5-upper-food-order-transfer.wav) | Mei: One plate of dumplings and orange juice, please. / Pia: I'll have rice and water. / Pia: Could I have dumplings instead of rice? I'll still have water. / Server: Two plates of dumplings, then. Orange juice for Mei and water for Pia. |
| [english-pep5-upper-farm-lunch-basic.wav](english-pep5-upper-farm-lunch-basic.wav) | Kim: Could I have a vegetable sandwich, please? / Omar: I'll have a bowl of soup. |
| [english-pep5-upper-farm-lunch-transfer.wav](english-pep5-upper-farm-lunch-transfer.wav) | Two salads and two cups of water, please. / Can we change one salad to soup? Please keep the other salad and both cups of water. |
| [english-pep5-upper-food-origin-basic.wav](english-pep5-upper-food-origin-basic.wav) | We sell these apples at the town market. A farm outside North Hill grows them. / The school kitchen uses some of them for fruit salad. |
| [english-pep5-upper-food-origin-transfer.wav](english-pep5-upper-food-origin-transfer.wav) | River Farm grew these pears and sent some to the school. / The school cooks used the pears in a fruit dish for the fair. There was a stall at the market too. |
| [english-pep5-upper-oo-vowels-basic.wav](english-pep5-upper-oo-vowels-basic.wav) | Book. / Foot. / Food. / Moon. |
| [english-pep5-upper-oo-vowels-transfer.wav](english-pep5-upper-oo-vowels-transfer.wav) | Book. / Moon. / Wood. / Spoon. |
| [english-pep5-upper-park-features-basic.wav](english-pep5-upper-park-features-basic.wav) | There is one pond near the east gate. There are two gardens near the west gate. |
| [english-pep5-upper-park-features-transfer.wav](english-pep5-upper-park-features-transfer.wav) | The old map shows a bridge near the south gate. The bridge is by the north gate. / The two ponds on the map are correct. Please leave them both on the new map. |
| [english-pep5-upper-park-project-basic.wav](english-pep5-upper-park-project-basic.wav) | Fir Park has a grove of pine trees. There is a short path into the grove. / Lake Park has a small lake and a wide grass area. |
| [english-pep5-upper-park-project-transfer.wav](english-pep5-upper-park-project-transfer.wav) | The lake is still open for visitors today. / The bridge walk is off today, while staff check the bridge. |
| [english-pep5-upper-forecast-update-basic.wav](english-pep5-upper-forecast-update-basic.wav) | It will rain at West Park this afternoon. Please move the outdoor reading there into its hall. / The morning talk at North Hall is unchanged. |
| [english-pep5-upper-forecast-update-transfer.wav](english-pep5-upper-forecast-update-transfer.wav) | The first message said fog was likely all day. / The latest update says the fog should clear before lunch. The ten o'clock walk group will use the indoor room. / The two o'clock tour is still planned. |
| [english-pep5-upper-al-au-aw-basic.wav](english-pep5-upper-al-au-aw-basic.wav) | Tall. / Pause. / Draw. |
| [english-pep5-upper-al-au-aw-transfer.wav](english-pep5-upper-al-au-aw-transfer.wav) | Tall. / Lawn. / Tail. |
| [english-pep5-upper-mixed-vowels-basic.wav](english-pep5-upper-mixed-vowels-basic.wav) | Brain. / Food. |
| [english-pep5-upper-mixed-vowels-transfer.wav](english-pep5-upper-mixed-vowels-transfer.wav) | Tie. / Bright. / Show. |

## 人教版 PEP 四年级上下册诊断录音

72 段录音使用 Knowhow 独立编写的英语台词。采用本页所列公有领域 LJSpeech 声线和 Piper 1.8.0 离线生成，为单声道、22,050 Hz、16 位 PCM WAV。不同话轮和词例之间留停顿。两个语调听辨题按实际录音的句尾走向核对。学生用录音作答，教师可查阅台词。

### 四年级上册录音

| 文件 | 各轮台词 |
| --- | --- |
| [english-pep4-upper-ch-sh-listening-basic.wav](english-pep4-upper-ch-sh-listening-basic.wav) | Chop. / Shop. |
| [english-pep4-upper-ch-sh-listening-transfer.wav](english-pep4-upper-ch-sh-listening-transfer.wav) | Wash. / Watch. |
| [english-pep4-upper-ck-listening-basic.wav](english-pep4-upper-ck-listening-basic.wav) | Back. / Lock. |
| [english-pep4-upper-ck-listening-transfer.wav](english-pep4-upper-ck-listening-transfer.wav) | Snack. / Stick. |
| [english-pep4-upper-clothes-owners-basic.wav](english-pep4-upper-clothes-owners-basic.wav) | This blue scarf is mine. My name is Nia. / Fay: The green scarf is mine. |
| [english-pep4-upper-clothes-owners-transfer.wav](english-pep4-upper-clothes-owners-transfer.wav) | Leo left his yellow hat here. This red coat is mine. Please keep the coat in my bag. |
| [english-pep4-upper-community-place-count-basic.wav](english-pep4-upper-community-place-count-basic.wav) | There is one park on our street. There are two shops beside it. |
| [english-pep4-upper-community-place-count-transfer.wav](english-pep4-upper-community-place-count-transfer.wav) | Our community model has one library and one playground. / We are adding another playground. Please keep the same library. |
| [english-pep4-upper-community-place-purpose-basic.wav](english-pep4-upper-community-place-purpose-basic.wav) | You can borrow books in the reading room from two to four. / The sports hall opens at four. The cafe serves drinks. |
| [english-pep4-upper-community-place-purpose-transfer.wav](english-pep4-upper-community-place-purpose-transfer.wav) | The reading group meets at half past four. / The activity room is closed today. Meet in the library at the same time. |
| [english-pep4-upper-family-jobs-basic.wav](english-pep4-upper-family-jobs-basic.wav) | Ava: My brother drives a bus. My sister is a student. / Ben: My brother teaches music at our school. |
| [english-pep4-upper-family-jobs-transfer.wav](english-pep4-upper-family-jobs-transfer.wav) | Mia: My dad is a cook. My aunt repairs bikes at the market. / My brother helps her put up the sign on Sundays. |
| [english-pep4-upper-forecast-or-observation-basic.wav](english-pep4-upper-forecast-or-observation-basic.wav) | It is sunny in East Park now. The forecast says it may rain there tomorrow. |
| [english-pep4-upper-forecast-or-observation-transfer.wav](english-pep4-upper-forecast-or-observation-transfer.wav) | West Park is dry now. It may rain there tomorrow. / It is raining in North Park now. |
| [english-pep4-upper-helper-now-or-usually-basic.wav](english-pep4-upper-helper-now-or-usually-basic.wav) | Sara usually cleans the school yard. Look at her now. She is putting chairs in a row for our play. |
| [english-pep4-upper-helper-now-or-usually-transfer.wav](english-pep4-upper-helper-now-or-usually-transfer.wav) | Bo usually puts books away. Right now, in the photo, he is helping two visitors find their seats. |
| [english-pep4-upper-ph-listening-basic.wav](english-pep4-upper-ph-listening-basic.wav) | Phone. / Elephant. / Fan. |
| [english-pep4-upper-ph-listening-transfer.wav](english-pep4-upper-ph-listening-transfer.wav) | Photo. / Dolphin. |
| [english-pep4-upper-revision-help-plan-basic.wav](english-pep4-upper-revision-help-plan-basic.wav) | Ivy: I am free at three and I can read to the children. / Ali: I need to take the boxes to the centre at three. |
| [english-pep4-upper-revision-help-plan-transfer.wav](english-pep4-upper-revision-help-plan-transfer.wav) | Sol will read the stories at the park now, as the children are meeting there. / Mae, please still bring the posters to the school. |
| [english-pep4-upper-season-reasons-basic.wav](english-pep4-upper-season-reasons-basic.wav) | Bo: I like autumn because I can fly my kite on cool days. / Una: I like summer because I enjoy picking berries. |
| [english-pep4-upper-season-reasons-transfer.wav](english-pep4-upper-season-reasons-transfer.wav) | Aya: I like spring. I can look at the small flowers in our garden. / Min: I like winter because we practise our dances indoors. |
| [english-pep4-upper-shared-friend-activity-basic.wav](english-pep4-upper-shared-friend-activity-basic.wav) | Lea: I like flying kites and sketching birds. / Ed: I like flying kites too. I also like feeding fish. |
| [english-pep4-upper-shared-friend-activity-transfer.wav](english-pep4-upper-shared-friend-activity-transfer.wav) | Jo: I like making model boats. I also like drawing maps. / Isa: I like making boats too. I don't like drawing maps. |
| [english-pep4-upper-specific-help-basic.wav](english-pep4-upper-specific-help-basic.wav) | I am bringing these books to the shelf. I have too many in my arms. |
| [english-pep4-upper-specific-help-transfer.wav](english-pep4-upper-specific-help-transfer.wav) | I am folding the tablecloth. We still need to put the clean cups on the tray. / Could you help with that? |
| [english-pep4-upper-th-voice-basic.wav](english-pep4-upper-th-voice-basic.wav) | Thin. / Then. |
| [english-pep4-upper-th-voice-transfer.wav](english-pep4-upper-th-voice-transfer.wav) | Thick. / Them. / Thumb. |
| [english-pep4-upper-weather-change-choice-basic.wav](english-pep4-upper-weather-change-choice-basic.wav) | We planned to play in the open field. It is raining now, so we will use the school hall. |
| [english-pep4-upper-weather-change-choice-transfer.wav](english-pep4-upper-weather-change-choice-transfer.wav) | Rain has started near the outdoor painting tables. Today we will paint in the covered room. / Tomorrow we will still have story time in the library. |
| [english-pep4-upper-wh-pronunciation-basic.wav](english-pep4-upper-wh-pronunciation-basic.wav) | When? / Who? |
| [english-pep4-upper-wh-pronunciation-transfer.wav](english-pep4-upper-wh-pronunciation-transfer.wav) | Who? / White. / Whole. |
| [english-pep4-upper-who-is-the-friend-basic.wav](english-pep4-upper-who-is-the-friend-basic.wav) | This is my new friend Nia. She wears square glasses. |
| [english-pep4-upper-who-is-the-friend-transfer.wav](english-pep4-upper-who-is-the-friend-transfer.wav) | I thought Sam was in the team photo. Is that him with the ball? / Sam was away that day. That is Jo. He is holding the ball. |

### 四年级下册录音

| 文件 | 各轮台词 |
| --- | --- |
| [english-pep4-lower-air-listening-basic.wav](english-pep4-lower-air-listening-basic.wav) | Chair. / Fair. |
| [english-pep4-lower-air-listening-transfer.wav](english-pep4-lower-air-listening-transfer.wav) | Hair. / Stair. / Star. |
| [english-pep4-lower-ar-or-listening-basic.wav](english-pep4-lower-ar-or-listening-basic.wav) | Park. / Fork. |
| [english-pep4-lower-ar-or-listening-transfer.wav](english-pep4-lower-ar-or-listening-transfer.wav) | Car. / Corn. / Dark. / Short. / Work. |
| [english-pep4-lower-buying-two-items-basic.wav](english-pep4-lower-buying-two-items-basic.wav) | How much are the small hats? I want two. / They are eight yuan each. |
| [english-pep4-lower-buying-two-items-transfer.wav](english-pep4-lower-buying-two-items-transfer.wav) | Three notebooks, please. How much is one? / Five yuan each. / I will take two notebooks today, please. |
| [english-pep4-lower-clothes-choice-count-basic.wav](english-pep4-lower-clothes-choice-count-basic.wav) | Four pupils in the Green Group choose white shirts. Six in the Orange Group choose white shirts. |
| [english-pep4-lower-clothes-choice-count-transfer.wav](english-pep4-lower-clothes-choice-count-transfer.wav) | Four in the Blue Group and three in the Red Group choose black shoes. / One more pupil in the Blue Group has chosen black shoes. The Red Group is unchanged. |
| [english-pep4-lower-clothes-in-stock-basic.wav](english-pep4-lower-clothes-in-stock-basic.wav) | We have the blue hat in medium. The small hat we have is green. |
| [english-pep4-lower-clothes-in-stock-transfer.wav](english-pep4-lower-clothes-in-stock-transfer.wav) | I need a blue shirt in medium. / We have small blue shirts and medium red shirts. The medium blue shirts come tomorrow. |
| [english-pep4-lower-ear-listening-basic.wav](english-pep4-lower-ear-listening-basic.wav) | Near. / Pear. |
| [english-pep4-lower-ear-listening-transfer.wav](english-pep4-lower-ear-listening-transfer.wav) | Near. / Pear. / Hear. / Wear. |
| [english-pep4-lower-er-weak-syllable-basic.wav](english-pep4-lower-er-weak-syllable-basic.wav) | Teacher. / Winter. |
| [english-pep4-lower-er-weak-syllable-transfer.wav](english-pep4-lower-er-weak-syllable-transfer.wav) | Farmer. / Dinner. |
| [english-pep4-lower-family-step-order-basic.wav](english-pep4-lower-family-step-order-basic.wav) | Please wash your hands before you take your plate. |
| [english-pep4-lower-family-step-order-transfer.wav](english-pep4-lower-family-step-order-transfer.wav) | When you get home, put your bag on the shelf before you feed the cat. / You may read after you have fed the cat. |
| [english-pep4-lower-farm-animal-products-basic.wav](english-pep4-lower-farm-animal-products-basic.wav) | Our cows give us milk. Our hens lay eggs. There is a horse near the gate too. |
| [english-pep4-lower-farm-animal-products-transfer.wav](english-pep4-lower-farm-animal-products-transfer.wav) | We keep hens and grow carrots on East Farm. / West Farm grows apples and sells its cows’ milk. |
| [english-pep4-lower-farm-feature-match-basic.wav](english-pep4-lower-farm-feature-match-basic.wav) | The small green peas are in this bowl. The red tomatoes are on the tray. |
| [english-pep4-lower-farm-feature-match-transfer.wav](english-pep4-lower-farm-feature-match-transfer.wav) | Both baskets have tomatoes. The west basket has small yellow ones. / The east basket has large red ones. |
| [english-pep4-lower-ir-ur-listening-basic.wav](english-pep4-lower-ir-ur-listening-basic.wav) | Bird. / Turn. |
| [english-pep4-lower-ir-ur-listening-transfer.wav](english-pep4-lower-ir-ur-listening-transfer.wav) | Bird. / Shirt. / Burn. / Short. |
| [english-pep4-lower-phrase-end-melody-basic.wav](english-pep4-lower-phrase-end-melody-basic.wav) | At noon. / At noon? |
| [english-pep4-lower-phrase-end-melody-transfer.wav](english-pep4-lower-phrase-end-melody-transfer.wav) | Is it mine? / The bag is blue. |
| [english-pep4-lower-revision-clothes-for-plan-basic.wav](english-pep4-lower-revision-clothes-for-plan-basic.wav) | We are going for a short walk. Rain is possible, so please bring a raincoat. |
| [english-pep4-lower-revision-clothes-for-plan-transfer.wav](english-pep4-lower-revision-clothes-for-plan-transfer.wav) | We used to meet in the field. It is raining, so we will meet in the covered hall. / Leave the outdoor hats at school today. |
| [english-pep4-lower-rule-action-or-ban-basic.wav](english-pep4-lower-rule-action-or-ban-basic.wav) | Please keep the table clear and wait for your turn. Do not use the paint until the teacher asks. |
| [english-pep4-lower-rule-action-or-ban-transfer.wav](english-pep4-lower-rule-action-or-ban-transfer.wav) | Bring a pencil to the new room. You can use the tablet after the reading task, but not during it. |
| [english-pep4-lower-rules-by-room-basic.wav](english-pep4-lower-rules-by-room-basic.wav) | Keep the reading room quiet all day. You may practise singing in the music room after lunch. |
| [english-pep4-lower-rules-by-room-transfer.wav](english-pep4-lower-rules-by-room-transfer.wav) | Grandpa is resting in the living room. Keep it quiet until four. / You can use the kitchen table for your blocks now. |
| [english-pep4-lower-table-item-request-basic.wav](english-pep4-lower-table-item-request-basic.wav) | Would you like a fork? / No, thank you. Could I have a spoon, please? |
| [english-pep4-lower-table-item-request-transfer.wav](english-pep4-lower-table-item-request-transfer.wav) | Could you pass me one bowl and one spoon, please? / Please pass me a bowl as well. I do not need a spoon. |
| [english-pep4-lower-three-syllable-stress-basic.wav](english-pep4-lower-three-syllable-stress-basic.wav) | Beautiful. / Tomato. |
| [english-pep4-lower-three-syllable-stress-transfer.wav](english-pep4-lower-three-syllable-stress-transfer.wav) | Animal. / Computer. |
| [english-pep4-lower-time-for-or-time-to-basic.wav](english-pep4-lower-time-for-or-time-to-basic.wav) | Good morning, Jo. It is time to get up. |
| [english-pep4-lower-time-for-or-time-to-transfer.wav](english-pep4-lower-time-for-or-time-to-transfer.wav) | We have lunch now. After lunch we need to pack our bags. |
| [english-pep4-lower-time-point-and-length-basic.wav](english-pep4-lower-time-point-and-length-basic.wav) | Drawing starts at nine o’clock. It lasts for thirty minutes. |
| [english-pep4-lower-time-point-and-length-transfer.wav](english-pep4-lower-time-point-and-length-transfer.wav) | Piano used to start at ten on Saturday. It will start at half past ten this week. / The lesson will still take thirty minutes. |

## 人教版 PEP 三年级上下册诊断录音

92 段录音采用 Knowhow 独立编写的台词，以 Piper 1.8.0 和本页所列公有领域 LJSpeech 声线离线生成。文件为单声道、22,050 Hz、16 位 PCM WAV。不同话轮和单词例子之间留有停顿，字母名可以按表中转写发音作核对。

### 三年级上册录音

| 录音 | 各轮台词或字母名 |
| --- | --- |
| [english-pep3-upper-age-or-number-basic.wav](english-pep3-upper-age-or-number-basic.wav) | How old are you, Ben? / I am five. |
| [english-pep3-upper-age-or-number-transfer.wav](english-pep3-upper-age-or-number-transfer.wav) | Lea is eight today. We have six cups on the table. |
| [english-pep3-upper-colour-do-two-actions-basic.wav](english-pep3-upper-colour-do-two-actions-basic.wav) | Blue first. Red next. |
| [english-pep3-upper-colour-do-two-actions-transfer.wav](english-pep3-upper-colour-do-two-actions-transfer.wav) | Blue, then green. |
| [english-pep3-upper-colour-trial-record-basic.wav](english-pep3-upper-colour-trial-record-basic.wav) | We mixed yellow paint and blue paint. We got green paint in this test. |
| [english-pep3-upper-colour-trial-record-transfer.wav](english-pep3-upper-colour-trial-record-transfer.wav) | First we used red and blue. We got purple. Next we used yellow and blue. We got green. |
| [english-pep3-upper-fruit-preferences-basic.wav](english-pep3-upper-fruit-preferences-basic.wav) | Lia: Yes, I like oranges. / Omar: No, I do not. I like apples. |
| [english-pep3-upper-fruit-preferences-transfer.wav](english-pep3-upper-fruit-preferences-transfer.wav) | I thought Lin liked apples. / Lin: No, pears are my favourite. / Ada: I like grapes. |
| [english-pep3-upper-guest-and-host-basic.wav](english-pep3-upper-guest-and-host-basic.wav) | Would you like some water? |
| [english-pep3-upper-guest-and-host-transfer.wav](english-pep3-upper-guest-and-host-transfer.wav) | Can I borrow your pencil, please? / Yes, you can. Here it is. |
| [english-pep3-upper-letters-unit-1-basic.wav](english-pep3-upper-letters-unit-1-basic.wav) | A. / See. |
| [english-pep3-upper-letters-unit-1-transfer.wav](english-pep3-upper-letters-unit-1-transfer.wav) | Bee. / See. / Dee. / A. |
| [english-pep3-upper-letters-unit-2-basic.wav](english-pep3-upper-letters-unit-2-basic.wav) | Ee. / Gee. |
| [english-pep3-upper-letters-unit-2-transfer.wav](english-pep3-upper-letters-unit-2-transfer.wav) | F. / Gee. / Aitch. / Ee. |
| [english-pep3-upper-letters-unit-3-basic.wav](english-pep3-upper-letters-unit-3-basic.wav) | Eye. / Kay. |
| [english-pep3-upper-letters-unit-3-transfer.wav](english-pep3-upper-letters-unit-3-transfer.wav) | Jay. / Kay. / Ell. / Eye. |
| [english-pep3-upper-letters-unit-4-basic.wav](english-pep3-upper-letters-unit-4-basic.wav) | Em. / Oh. |
| [english-pep3-upper-letters-unit-4-transfer.wav](english-pep3-upper-letters-unit-4-transfer.wav) | En. / Oh. / Pee. / Em. |
| [english-pep3-upper-letters-unit-5-basic.wav](english-pep3-upper-letters-unit-5-basic.wav) | Cue. / Ess. |
| [english-pep3-upper-letters-unit-5-transfer.wav](english-pep3-upper-letters-unit-5-transfer.wav) | Are. / Ess. / Tee. / You. / Cue. |
| [english-pep3-upper-letters-unit-6-basic.wav](english-pep3-upper-letters-unit-6-basic.wav) | Vee. / Ex. |
| [english-pep3-upper-letters-unit-6-transfer.wav](english-pep3-upper-letters-unit-6-transfer.wav) | Double you. / Ex. / Why. / Zee. / Vee. |
| [english-pep3-upper-names-in-dialogue-basic.wav](english-pep3-upper-names-in-dialogue-basic.wav) | Hello. I am Aya. What is your name? / Hi, I am Bo. Nice to meet you. |
| [english-pep3-upper-names-in-dialogue-transfer.wav](english-pep3-upper-names-in-dialogue-transfer.wav) | I am Leo. Is your name Mina? / Hello, Leo. My name is Nina. Nina. |
| [english-pep3-upper-onsets-unit-1-basic.wav](english-pep3-upper-onsets-unit-1-basic.wav) | Apple. / Bag. |
| [english-pep3-upper-onsets-unit-1-transfer.wav](english-pep3-upper-onsets-unit-1-transfer.wav) | Cat. / Duck. |
| [english-pep3-upper-onsets-unit-2-basic.wav](english-pep3-upper-onsets-unit-2-basic.wav) | Egg. / Fish. |
| [english-pep3-upper-onsets-unit-2-transfer.wav](english-pep3-upper-onsets-unit-2-transfer.wav) | Go. / Hat. |
| [english-pep3-upper-onsets-unit-3-basic.wav](english-pep3-upper-onsets-unit-3-basic.wav) | Ink. / Jam. |
| [english-pep3-upper-onsets-unit-3-transfer.wav](english-pep3-upper-onsets-unit-3-transfer.wav) | Kite. / Lamp. |
| [english-pep3-upper-onsets-unit-4-basic.wav](english-pep3-upper-onsets-unit-4-basic.wav) | Map. / Nest. |
| [english-pep3-upper-onsets-unit-4-transfer.wav](english-pep3-upper-onsets-unit-4-transfer.wav) | Ox. / Pen. |
| [english-pep3-upper-onsets-unit-5-basic.wav](english-pep3-upper-onsets-unit-5-basic.wav) | Queen. / Red. |
| [english-pep3-upper-onsets-unit-5-transfer.wav](english-pep3-upper-onsets-unit-5-transfer.wav) | Sun. / Up. |
| [english-pep3-upper-onsets-unit-6-basic.wav](english-pep3-upper-onsets-unit-6-basic.wav) | Van. / Wet. |
| [english-pep3-upper-onsets-unit-6-transfer.wav](english-pep3-upper-onsets-unit-6-transfer.wav) | Yes. / Zoo. |
| [english-pep3-upper-pet-owned-or-liked-basic.wav](english-pep3-upper-pet-owned-or-liked-basic.wav) | I have a cat. I like rabbits too. |
| [english-pep3-upper-pet-owned-or-liked-transfer.wav](english-pep3-upper-pet-owned-or-liked-transfer.wav) | Noah: I have a fish. I like dogs, but I do not have one. / Ava: Thank you. I will put fish in the Have column. |
| [english-pep3-upper-plant-need-or-give-basic.wav](english-pep3-upper-plant-need-or-give-basic.wav) | Our apple tree needs water. It gives us apples. |
| [english-pep3-upper-plant-need-or-give-transfer.wav](english-pep3-upper-plant-need-or-give-transfer.wav) | This plant needs light. Its flowers give food to some insects. |
| [english-pep3-upper-prepare-a-listening-target-basic.wav](english-pep3-upper-prepare-a-listening-target-basic.wav) | Listen for what Jo does to help a friend on the first day. |
| [english-pep3-upper-prepare-a-listening-target-transfer.wav](english-pep3-upper-prepare-a-listening-target-transfer.wav) | We already know where they meet. This time, listen for which new friend asks for a pencil. |
| [english-pep3-upper-show-a-friend-action-basic.wav](english-pep3-upper-show-a-friend-action-basic.wav) | Nei: You can use my crayons too. / Tom: I can listen to your story. |
| [english-pep3-upper-show-a-friend-action-transfer.wav](english-pep3-upper-show-a-friend-action-transfer.wav) | Mila brought a book for us to share. / Two pages fell out. Rui helped me pick them up. |
| [english-pep3-upper-small-market-price-basic.wav](english-pep3-upper-small-market-price-basic.wav) | One pear is three yuan. One apple is two yuan. |
| [english-pep3-upper-small-market-price-transfer.wav](english-pep3-upper-small-market-price-transfer.wav) | No, two oranges are six yuan. Two apples are four yuan. |
| [english-pep3-upper-two-animal-clues-basic.wav](english-pep3-upper-two-animal-clues-basic.wav) | It has long ears and a short tail. |
| [english-pep3-upper-two-animal-clues-transfer.wav](english-pep3-upper-two-animal-clues-transfer.wav) | It has two wings. Watch it fly. |
| [english-pep3-upper-which-colour-which-thing-basic.wav](english-pep3-upper-which-colour-which-thing-basic.wav) | The bag is green. The ruler is red. |
| [english-pep3-upper-which-colour-which-thing-transfer.wav](english-pep3-upper-which-colour-which-thing-transfer.wav) | The big box is still blue. The small box is yellow now. |
| [english-pep3-upper-which-person-in-family-basic.wav](english-pep3-upper-which-person-in-family-basic.wav) | I am Chen. This is Lin, my sister. Yi is my cousin. |
| [english-pep3-upper-which-person-in-family-transfer.wav](english-pep3-upper-which-person-in-family-transfer.wav) | Mia: Look. My brother and I are drawing at the table. / Noa: My cousin Kai and I are reading. |
| [english-pep3-upper-x-z-word-endings-basic.wav](english-pep3-upper-x-z-word-endings-basic.wav) | Box. / Buzz. |
| [english-pep3-upper-x-z-word-endings-transfer.wav](english-pep3-upper-x-z-word-endings-transfer.wav) | Fox. / Six. / Fizz. |

### 三年级下册录音

| 录音 | 各轮台词或字母名 |
| --- | --- |
| [english-pep3-lower-a-e-basic.wav](english-pep3-lower-a-e-basic.wav) | Tap. / Tape. |
| [english-pep3-lower-a-e-transfer.wav](english-pep3-lower-a-e-transfer.wav) | Mat. / Mate. |
| [english-pep3-lower-borrowing-the-right-tool-basic.wav](english-pep3-lower-borrowing-the-right-tool-basic.wav) | Can I borrow your ruler, please? I want to draw a straight line. |
| [english-pep3-lower-borrowing-the-right-tool-transfer.wav](english-pep3-lower-borrowing-the-right-tool-transfer.wav) | May I borrow your eraser? Oh, here is mine. May I use your pencil instead? |
| [english-pep3-lower-c-and-g-basic.wav](english-pep3-lower-c-and-g-basic.wav) | Cap. / Face. |
| [english-pep3-lower-c-and-g-transfer.wav](english-pep3-lower-c-and-g-transfer.wav) | Goat. / Page. |
| [english-pep3-lower-each-or-for-three-basic.wav](english-pep3-lower-each-or-for-three-basic.wav) | One bag is four yuan. Three bags are ten yuan. |
| [english-pep3-lower-each-or-for-three-transfer.wav](english-pep3-lower-each-or-for-three-transfer.wav) | One folder is three yuan. You can get three folders for eight yuan. / I wanted one before, but I will take three for our group. |
| [english-pep3-lower-feelings-and-shown-action-basic.wav](english-pep3-lower-feelings-and-shown-action-basic.wav) | I like playing with Lin. I made a card for her today, said Lina. |
| [english-pep3-lower-feelings-and-shown-action-transfer.wav](english-pep3-lower-feelings-and-shown-action-transfer.wav) | My brother is away with Dad. I miss him. We usually draw pictures together. |
| [english-pep3-lower-find-the-toy-after-a-change-basic.wav](english-pep3-lower-find-the-toy-after-a-change-basic.wav) | I looked under the shelf. Here it is, in the yellow box. |
| [english-pep3-lower-find-the-toy-after-a-change-transfer.wav](english-pep3-lower-find-the-toy-after-a-change-transfer.wav) | The toy train was under the chair. / I tidied the floor and put it on the low shelf. |
| [english-pep3-lower-hear-eleven-to-twenty-basic.wav](english-pep3-lower-hear-eleven-to-twenty-basic.wav) | We have fifteen pencils and thirteen cards. |
| [english-pep3-lower-hear-eleven-to-twenty-transfer.wav](english-pep3-lower-hear-eleven-to-twenty-transfer.wav) | There are twelve boxes and sixteen cards. / Please correct the cards. There are eighteen cards and still twelve boxes. |
| [english-pep3-lower-hear-the-tool-and-action-basic.wav](english-pep3-lower-hear-the-tool-and-action-basic.wav) | Use a ruler to draw a straight line. |
| [english-pep3-lower-hear-the-tool-and-action-transfer.wav](english-pep3-lower-hear-the-tool-and-action-transfer.wav) | First put the pencils in the case. Then put the books on the shelf. |
| [english-pep3-lower-i-e-basic.wav](english-pep3-lower-i-e-basic.wav) | Kit. / Kite. |
| [english-pep3-lower-i-e-transfer.wav](english-pep3-lower-i-e-transfer.wav) | Pin. / Pine. |
| [english-pep3-lower-l-first-and-last-basic.wav](english-pep3-lower-l-first-and-last-basic.wav) | Leaf. / Bell. |
| [english-pep3-lower-l-first-and-last-transfer.wav](english-pep3-lower-l-first-and-last-transfer.wav) | Lake. / Hill. |
| [english-pep3-lower-name-and-where-from-basic.wav](english-pep3-lower-name-and-where-from-basic.wav) | Rui: I am from China. / Ava: I am from Canada. |
| [english-pep3-lower-name-and-where-from-transfer.wav](english-pep3-lower-name-and-where-from-transfer.wav) | Is Mila from the UK? / Mila: No. I am from Canada. My friend Ed is from the UK. |
| [english-pep3-lower-o-e-basic.wav](english-pep3-lower-o-e-basic.wav) | Hop. / Hope. |
| [english-pep3-lower-o-e-transfer.wav](english-pep3-lower-o-e-transfer.wav) | Rod. / Rode. |
| [english-pep3-lower-open-e-basic.wav](english-pep3-lower-open-e-basic.wav) | He. / We. |
| [english-pep3-lower-open-e-transfer.wav](english-pep3-lower-open-e-transfer.wav) | Me. / Red. / She. |
| [english-pep3-lower-order-what-they-accept-basic.wav](english-pep3-lower-order-what-they-accept-basic.wav) | Would you like some bread and milk? / Bread and water, please. |
| [english-pep3-lower-order-what-they-accept-transfer.wav](english-pep3-lower-order-what-they-accept-transfer.wav) | Jade wants rice and water. / Bo wants rice and milk. Oh, Bo would like noodles instead of rice. The milk stays. |
| [english-pep3-lower-polite-reply-to-help-basic.wav](english-pep3-lower-polite-reply-to-help-basic.wav) | Thanks for picking up my picture book. |
| [english-pep3-lower-polite-reply-to-help-transfer.wav](english-pep3-lower-polite-reply-to-help-transfer.wav) | I have these two boxes in my hands. I cannot hold the door. |
| [english-pep3-lower-reuse-choice-basic.wav](english-pep3-lower-reuse-choice-basic.wav) | I will keep the toy boat. Give the clean bag to Eva. We can use the old box for pencils. |
| [english-pep3-lower-reuse-choice-transfer.wav](english-pep3-lower-reuse-choice-transfer.wav) | The puzzles still go to the club. / Change the plan for the small box. Use it to hold buttons. |
| [english-pep3-lower-senses-what-was-evidence-basic.wav](english-pep3-lower-senses-what-was-evidence-basic.wav) | I can hear a ringing sound. I can see something yellow. |
| [english-pep3-lower-senses-what-was-evidence-transfer.wav](english-pep3-lower-senses-what-was-evidence-transfer.wav) | I could smell mint. When I touched the surface, it felt rough. |
| [english-pep3-lower-u-e-basic.wav](english-pep3-lower-u-e-basic.wav) | Cub. / Cube. |
| [english-pep3-lower-u-e-transfer.wav](english-pep3-lower-u-e-transfer.wav) | Cut. / Cute. |
| [english-pep3-lower-y-in-two-positions-basic.wav](english-pep3-lower-y-in-two-positions-basic.wav) | Yes. / My. |
| [english-pep3-lower-y-in-two-positions-transfer.wav](english-pep3-lower-y-in-two-positions-transfer.wav) | Yellow. / Fly. |

## 人教版初中英语七年级上下册诊断录音

92 段由 Knowhow 编写并以 Piper 1.8.0 与本页所列 LJSpeech 声线离线合成。各读词和话轮之间有停顿。两条语流同化示范和 read 过去式在合成时给定目标音，按文中记号核对。文件为单声道、22,050 Hz、16 位 PCM WAV。

[七年级上册逐页对照](../textbooks/english-junior-pep-grade7-upper.md) · [七年级下册逐页对照](../textbooks/english-junior-pep-grade7-lower.md)

| 文件 | 台词或词例 |
| --- | --- |
| `english-pep7-lower-check-unchanged-spelling-and-changed-read-vowel-basic.wav` | Yesterday, I read（/red/） the note. |
| `english-pep7-lower-check-unchanged-spelling-and-changed-read-vowel-transfer.wav` | Did you read the sign? ／ Yes, I read（/red/） it at noon. |
| `english-pep7-lower-hear-a-decision-and-consequence-in-a-story-basic.wav` | Everyone thought the key was on the hook. ／ The traveller pointed to the empty hook. Only then did the group start looking for the key. |
| `english-pep7-lower-hear-a-decision-and-consequence-in-a-story-transfer.wav` | Mira checked the labels before planting and found the two seed bags were mixed up. ／ Ren checked the date before hanging the play poster and found the hall was booked for a different day. |
| `english-pep7-lower-hear-a-phone-invitation-and-confirm-basic.wav` | Hi, Maya. Are you free to meet at the park this afternoon? ／ Sorry, I'm practising for the school show today. How about tomorrow? |
| `english-pep7-lower-hear-a-phone-invitation-and-confirm-transfer.wav` | Shall we meet by the pond at two fifteen? ／ The path to the pond is closed. Could we meet at the east gate at two thirty? ／ Yes, two thirty at the east gate. |
| `english-pep7-lower-hear-animal-features-and-supported-jobs-basic.wav` | These seals have a layer of fat under the skin. It helps keep them warm in cold water. ／ You can see their sharp teeth in the next picture. |
| `english-pep7-lower-hear-animal-features-and-supported-jobs-transfer.wav` | A duck's webbed feet help it paddle through water. ／ A camel's broad feet spread its weight over a larger area on soft sand. |
| `english-pep7-lower-hear-exercise-frequency-in-the-same-week-basic.wav` | I swim on Tuesdays and Fridays. I often take a long walk on Saturday. |
| `english-pep7-lower-hear-exercise-frequency-in-the-same-week-transfer.wav` | I'm Pat. I cycled four times in the last two weeks. ／ I'm Ren. I cycled three times this week. |
| `english-pep7-lower-hear-the-amount-and-unit-of-a-food-order-basic.wav` | Would you like a pot of carrot soup? ／ Two bowls please. We don't need a whole pot. |
| `english-pep7-lower-hear-the-amount-and-unit-of-a-food-order-transfer.wav` | You have one bowl of rice and two cups of tea on this ticket. ／ Could you make that two bowls of rice? The tea stays the same. |
| `english-pep7-lower-hear-the-current-weather-and-the-next-warning-basic.wav` | It's sunny here on the coast now. ／ There may be showers in the hills later this morning. |
| `english-pep7-lower-hear-the-current-weather-and-the-next-warning-transfer.wav` | The earlier report warned of possible strong winds this afternoon. ／ At nine, observers in the valley reported fog. The wind forecast hasn't changed. |
| `english-pep7-lower-hear-what-a-trip-speaker-saw-firsthand-basic.wav` | I saw a small pump working at the plant. ／ Our guide said an old pipe broke last month. I wasn't there for that. |
| `english-pep7-lower-hear-what-a-trip-speaker-saw-firsthand-transfer.wav` | I'm Sal. I was in the room when the lights went out. ／ I'm Jo. I arrived a minute later and heard about it from Sal. |
| `english-pep7-lower-hear-which-actions-a-rule-requires-basic.wav` | Before you enter, you must sign in at the entrance. ／ You may bring your own badminton racket. |
| `english-pep7-lower-hear-which-actions-a-rule-requires-transfer.wav` | If your group uses the projector, turn it off before you go. ／ You must not turn off the safety alarm. ／ Your group used the projector today. |
| `english-pep7-lower-recognise-past-negative-contractions-basic.wav` | We found the path and reached the lake. ／ But we didn't see the bridge. |
| `english-pep7-lower-recognise-past-negative-contractions-transfer.wav` | Mina wasn't at the workshop, but she did read the guide. |
| `english-pep7-lower-sound-a-ai-ay-al-aw-basic.wav` | Track. ／ Truck. ／ Tray. |
| `english-pep7-lower-sound-a-ai-ay-al-aw-transfer.wav` | Pay. ／ Paw. ／ Play. |
| `english-pep7-lower-sound-a-aw-and-al-spellings-basic.wav` | Call. ／ Clay. ／ Draw. |
| `english-pep7-lower-sound-a-aw-and-al-spellings-transfer.wav` | Walk. ／ Wake. ／ Chalk. |
| `english-pep7-lower-sound-c-ck-g-and-x-basic.wav` | Call. ／ Cell. ／ Gel. |
| `english-pep7-lower-sound-c-ck-g-and-x-transfer.wav` | Fix. ／ Gem. |
| `english-pep7-lower-sound-ch-ph-sh-th-and-wh-basic.wav` | Shore. ／ Photo. ／ Chair. |
| `english-pep7-lower-sound-ch-ph-sh-th-and-wh-transfer.wav` | Thorn. ／ Those. ／ Wheel. |
| `english-pep7-lower-sound-e-ea-ee-and-context-basic.wav` | Bread. ／ Bead. ／ Seed. |
| `english-pep7-lower-sound-e-ea-ee-and-context-transfer.wav` | Meat. ／ Sweat. ／ Seat. |
| `english-pep7-lower-sound-ear-in-near-and-bear-basic.wav` | Hare. ／ Hear. |
| `english-pep7-lower-sound-ear-in-near-and-bear-transfer.wav` | Wear. ／ Fear. ／ Share. |
| `english-pep7-lower-sound-i-ie-y-in-different-positions-basic.wav` | Fry. ／ Free. ／ Fee. |
| `english-pep7-lower-sound-i-ie-y-in-different-positions-transfer.wav` | Field. ／ Shield. ／ Style. |
| `english-pep7-lower-sound-o-and-vowel-pair-variations-basic.wav` | Hoop. ／ Shook. ／ Scoop. |
| `english-pep7-lower-sound-o-and-vowel-pair-variations-transfer.wav` | Grow. ／ Growl. |
| `english-pep7-lower-sound-oa-and-ou-vowel-groups-basic.wav` | Coat. ／ Out. ／ Road. |
| `english-pep7-lower-sound-oa-and-ou-vowel-groups-transfer.wav` | Shout. ／ Touch. ／ Cloud. |
| `english-pep7-lower-sound-r-vowels-across-spellings-basic.wav` | First. ／ Far. ／ Turn. |
| `english-pep7-lower-sound-r-vowels-across-spellings-transfer.wav` | Term. ／ Third. ／ Fur. |
| `english-pep7-lower-sound-u-with-and-without-a-glide-basic.wav` | Cool. ／ Cube. ／ Cup. |
| `english-pep7-lower-sound-u-with-and-without-a-glide-transfer.wav` | Mud. ／ Moon. ／ Music. |
| `english-pep7-lower-use-phonetic-cues-to-recover-you-basic.wav` | Would you（合读） like to hear the story? |
| `english-pep7-lower-use-phonetic-cues-to-recover-you-transfer.wav` | Don’t you（合读） want to try again? |
| `english-pep7-upper-exchange-class-and-origin-basic.wav` | Are you in Class Two, Jay? ／ No, I'm in Class Three. ／ Where are you from? ／ I'm from Bristol. |
| `english-pep7-upper-exchange-class-and-origin-transfer.wav` | I'm Lina from York. I'm in Seven B. ／ Hi, Lina. I'm Sam. I'm from Leeds and I'm in Seven A. |
| `english-pep7-upper-hear-a-birthday-date-and-its-event-basic.wav` | My birthday is on June twelfth. ／ We can have the party on June twentieth. |
| `english-pep7-upper-hear-a-birthday-date-and-its-event-transfer.wav` | We pencilled in March third for the party. ／ My birthday is on March thirteenth, but the hall is booked then. ／ The party is now confirmed for March thirtieth. |
| `english-pep7-upper-hear-a-routine-with-fixed-or-optional-times-basic.wav` | I eat breakfast at seven thirty. A quarter to eight is when I leave for school. |
| `english-pep7-upper-hear-a-routine-with-fixed-or-optional-times-transfer.wav` | I'm Noor. We start practice at four thirty here. ／ I'm Ed. We start at four thirty here too, but my clock is one hour ahead of yours. |
| `english-pep7-upper-hear-club-signups-and-needed-skills-basic.wav` | Would you like to join the photo club? ／ Yes. Do I need my own camera? ／ No. You need one printed photo for the first meeting. We lend cameras. |
| `english-pep7-upper-hear-club-signups-and-needed-skills-transfer.wav` | For the music club, please play a short piece on Wednesday. ／ For the photo club, put your name on the list by Wednesday. Then show us one photo at the Thursday meeting. |
| `english-pep7-upper-hear-positive-and-negative-short-forms-basic.wav` | We're on the list for the choir. ／ So am I. |
| `english-pep7-upper-hear-positive-and-negative-short-forms-transfer.wav` | Nell isn't here, but they're here already. |
| `english-pep7-upper-hear-two-qualified-subject-opinions-basic.wav` | I'm Nora. Art is hard for me, but I enjoy drawing at home. ／ I'm Ben. Art is my favourite because I can work with clay. |
| `english-pep7-upper-hear-two-qualified-subject-opinions-transfer.wav` | Eva here. Science reading takes me a long time, but I like the experiments. ／ I'm Hugo. I like reading about science. I only wish we had more time for the experiments. |
| `english-pep7-upper-identify-the-relative-in-an-introduction-basic.wav` | This is my aunt, Carla. ／ This is her son Owen. ／ We've been in the same class since September. |
| `english-pep7-upper-identify-the-relative-in-an-introduction-transfer.wav` | I'm Ivy. My mother Lila is by the window. ／ Her sister Jo is by the door. ／ Jo is Nina's mother. |
| `english-pep7-upper-sound-diphthong-start-and-glide-basic.wav` | Late. ／ Light. ／ Loot. |
| `english-pep7-upper-sound-diphthong-start-and-glide-transfer.wav` | Gown. ／ Grown. ／ Crown. |
| `english-pep7-upper-sound-foot-and-goose-basic.wav` | Pull. ／ Pool. ／ Cool. |
| `english-pep7-upper-sound-foot-and-goose-transfer.wav` | Soot. ／ Suit. ／ Foot. |
| `english-pep7-upper-sound-hushing-affricates-and-two-th-sounds-basic.wav` | Sell. ／ Cheer. ／ Shell. |
| `english-pep7-upper-sound-hushing-affricates-and-two-th-sounds-transfer.wav` | Jet. ／ Chess. ／ Thick. |
| `english-pep7-upper-sound-i-e-and-a-basic.wav` | Pill. ／ Pen. ／ Peel. |
| `english-pep7-upper-sound-i-e-and-a-transfer.wav` | Ten. ／ Tan. ／ Pen. |
| `english-pep7-upper-sound-lot-and-thought-basic.wav` | Cot. ／ Caught. |
| `english-pep7-upper-sound-lot-and-thought-transfer.wav` | Talk. ／ Tock. |
| `english-pep7-upper-sound-nasals-and-liquid-consonants-basic.wav` | Ram. ／ Ran. ／ Rang. |
| `english-pep7-upper-sound-nasals-and-liquid-consonants-transfer.wav` | Lake. ／ Rake. |
| `english-pep7-upper-sound-place-and-voicing-p-b-t-d-k-g-f-v-basic.wav` | Pale. ／ Bale. ／ Tale. |
| `english-pep7-upper-sound-place-and-voicing-p-b-t-d-k-g-f-v-transfer.wav` | Safe. ／ Save. ／ Sag. |
| `english-pep7-upper-sound-schwa-and-stressed-vowels-basic.wav` | Ago. ／ Under. |
| `english-pep7-upper-sound-schwa-and-stressed-vowels-transfer.wav` | About. ／ Above. ／ Around. |
| `english-pep7-upper-sound-strut-and-palm-basic.wav` | Dunk. ／ Dawn. ／ Ding. |
| `english-pep7-upper-sound-strut-and-palm-transfer.wav` | Calm. ／ Come. |
| `english-pep7-upper-sound-voiced-fricatives-and-unvoiced-partners-basic.wav` | Breath. ／ Breathe. |
| `english-pep7-upper-sound-voiced-fricatives-and-unvoiced-partners-transfer.wav` | Fisher. ／ Vision. ／ Mission. |
| `english-pep7-upper-starter-count-animals-in-two-places-basic.wav` | There are four ducks in the pond. You can see two more by the gate. |
| `english-pep7-upper-starter-count-animals-in-two-places-transfer.wav` | The north pen has four goats. There were seven in the south pen before lunch. ／ Two moved out. There are five in the south pen now. |
| `english-pep7-upper-starter-find-things-before-packing-basic.wav` | Is the blue notebook in my bag? ／ No, it's under the desk. The red pencil is in the pencil case. |
| `english-pep7-upper-starter-find-things-before-packing-transfer.wav` | The clips were under the chair. I've put them in the green box. ／ The ruler is still on the shelf. |
| `english-pep7-upper-starter-hear-which-object-has-which-colour-basic.wav` | My bag is red. ／ Can you see a green bottle beside it? That's mine too. |
| `english-pep7-upper-starter-hear-which-object-has-which-colour-transfer.wav` | For the student by the window, take a yellow notebook. ／ Wait, use a white notebook and a yellow folder for that student. |
| `english-pep7-upper-starter-letter-name-vowels-in-words-basic.wav` | Time. ／ Tim. ／ Team. |
| `english-pep7-upper-starter-letter-name-vowels-in-words-transfer.wav` | Tap. ／ Tip. ／ Tape. |
| `english-pep7-upper-starter-letter-names-and-vowel-groups-basic.wav` | Jay. ／ Gee. ／ Kay. |
| `english-pep7-upper-starter-letter-names-and-vowel-groups-transfer.wav` | Aitch. ／ Kay. ／ Ee. |
| `english-pep7-upper-starter-short-vowels-basic.wav` | Fin. ／ Fan. ／ Fun. |
| `english-pep7-upper-starter-short-vowels-transfer.wav` | Pan. ／ Fan. ／ Run. |
| `english-pep7-upper-starter-tell-at-which-turn-to-greet-basic.wav` | Good morning, Leo! ／ Good morning, Ada! |
| `english-pep7-upper-starter-tell-at-which-turn-to-greet-transfer.wav` | Good afternoon, Max. I'm Dani, from the next class. ／ I have to catch the bus now. See you on Monday. |

## 人教版初中英语八年级上下册诊断录音

70 段录音使用 Knowhow 原创台词和本页所列公有领域 LJSpeech 声线，以 Piper 1.8.0 离线合成。不同话轮和独立词例留出停顿。文件为单声道、22,050 Hz、16 位 PCM WAV。

[八年级上册逐页对照](../textbooks/english-junior-pep-grade8-upper.md) · [八年级下册逐页对照](../textbooks/english-junior-pep-grade8-lower.md)

| 录音文件 | 台词或词例 |
| --- | --- |
| `english-pep8-lower-hear-books-authors-and-reading-progress-basic.wav` | I'm reading The Blue Harbour by Zora Vale. ／ Sam has already finished The Empty Station by Ari Bell. |
| `english-pep8-lower-hear-books-authors-and-reading-progress-transfer.wav` | The first book was The Blue Harbour. Readers have to follow clues about a missing boat. ／ Tracks in Winter tells a skiing story. Tess hasn't started The Empty Station yet. |
| `english-pep8-lower-hear-depths-from-the-same-water-surface-basic.wav` | The robot was eighty metres below the water surface. ／ It was also eighteen metres away from the marked wall. |
| `english-pep8-lower-hear-depths-from-the-same-water-surface-transfer.wav` | At site C, the sensor hung thirty metres above the floor shown in the diagram. ／ At site D the sensor was sixty-five metres below the surface. |
| `english-pep8-lower-hear-height-measurements-and-their-reference-basic.wav` | The viewpoint is six hundred metres above sea level. ／ The path from the gate to the bridge is one kilometre. |
| `english-pep8-lower-hear-height-measurements-and-their-reference-transfer.wav` | Lookout A is seven hundred and forty metres above sea level. ／ Lookout B rises three hundred metres above its car park. Its altitude is seven hundred and ten metres. |
| `english-pep8-lower-hear-hobby-survey-counts-and-group-sizes-basic.wav` | Eight people answered our Friday survey. Six of those chose drawing. ／ For the Tuesday group, eight of twelve picked music. |
| `english-pep8-lower-hear-hobby-survey-counts-and-group-sizes-transfer.wav` | On Monday we asked eighteen students. Nine chose gardening. ／ On Thursday, six of twelve in the other group picked gardening. |
| `english-pep8-lower-hear-how-to-check-a-meal-custom-basic.wav` | Some families bring a small dish for a shared dinner. ／ But we haven't heard what this host prefers. Ask before you bring food, Isa. |
| `english-pep8-lower-hear-how-to-check-a-meal-custom-transfer.wav` | The family gathering is on Friday, and six is fine. ／ At our club you walk straight in. A family gathering can be different, so check what to do when you arrive. |
| `english-pep8-lower-hear-particular-hosts-and-visitor-customs-basic.wav` | At our partner school, visitors normally wait for a host to greet them. ／ Other schools may use a different routine. |
| `english-pep8-lower-hear-particular-hosts-and-visitor-customs-transfer.wav` | I'm Jin. At my house, please ask before helping yourself. ／ I'm Sara. At my house the host serves everyone before we begin. |
| `english-pep8-lower-hear-volunteer-experience-and-frequency-basic.wav` | How often could you volunteer, Lynn? ／ Once a week. Saturday mornings are usually free. |
| `english-pep8-lower-hear-volunteer-experience-and-frequency-transfer.wav` | We need a volunteer to file visitor forms on Wednesday. ／ I'm Ravi. I am only free on Thursday. ／ I'm Kai. I kept records at school last year and I am free on Wednesday. |
| `english-pep8-lower-hear-weather-interviews-and-restriction-update-basic.wav` | The east walkway is open after the storm. ／ The west walkway is still closed. |
| `english-pep8-lower-hear-weather-interviews-and-restriction-update-transfer.wav` | I live beside the hall. I think it might open soon. ／ Office bulletin at one. The hall is still closed. We'll issue another update at two. |
| `english-pep8-lower-hear-what-to-report-after-an-incident-basic.wav` | I saw the student trip at the gym door. ／ Kai told me something about a shoe, but I didn't see it. |
| `english-pep8-lower-hear-what-to-report-after-an-incident-transfer.wav` | Theo told me his hand hurt near the gym door. ／ Update from the office: Theo arrived here at eleven ten. We haven't sent any other update. |
| `english-pep8-lower-hear-when-a-concern-started-and-changed-basic.wav` | My throat started feeling sore after lunch yesterday. ／ It felt different before breakfast today. |
| `english-pep8-lower-hear-when-a-concern-started-and-changed-transfer.wav` | I'm Lee. Yesterday I felt tired. ／ Today I felt dizzy before class. I haven't found out why, and the teacher asked me to tell the school office. |
| `english-pep8-lower-hear-which-disruption-was-observed-basic.wav` | Training message. At eight, there might be changes near the river. ／ At nine, our new report confirms that the riverside gate is closed. |
| `english-pep8-lower-hear-which-disruption-was-observed-transfer.wav` | I saw water on the path at eight fifty. I'm Jo, from the rowing club. ／ This is the office update at nine fifteen. The path is now closed. |
| `english-pep8-lower-hear-which-volunteer-shift-fits-basic.wav` | On Saturday morning we need someone to welcome visitors and give directions. ／ In the afternoon the team will write announcements. |
| `english-pep8-lower-hear-which-volunteer-shift-fits-transfer.wav` | We need someone at the information desk on Sunday afternoon or at the gate on Sunday morning. ／ I can give directions, but I have a class in the morning. I can come in the afternoon. |
| `english-pep8-lower-hear-why-a-person-tries-a-hobby-basic.wav` | Luca, why did you start taking photos? ／ I started to record the changes in our garden. |
| `english-pep8-lower-hear-why-a-person-tries-a-hobby-transfer.wav` | I only have a few minutes on the bus, and I don't have a camera. ／ Try quick sketches. I use just paper and a pencil when I travel. |
| `english-pep8-lower-spot-apology-and-change-in-attitude-basic.wav` | Rio, I'm sorry I knocked over your frame. ／ Thanks, Tess. I was upset when I found it. |
| `english-pep8-lower-spot-apology-and-change-in-attitude-transfer.wav` | Tess, I was angry when I saw that the frame had fallen. ／ I'm sorry. I'll ask before moving it next time. ／ I appreciate that. Let's fix it together. |
| `english-pep8-lower-take-notes-from-two-book-reports-basic.wav` | The book is set near a station. The action starts when the class finds an old photograph. ／ I liked how the small clues fitted together. |
| `english-pep8-lower-take-notes-from-two-book-reports-transfer.wav` | I'm Mich. The Hill takes a few chapters to introduce everyone. I'd recommend it to patient readers. ／ I'm Noa. Short Walk has quick scenes and uses a different setting in each chapter. |
| `english-pep8-lower-track-why-the-student-is-upset-basic.wav` | I was worried I'd have to read aloud without enough practice. ／ After Mia said we can rehearse at lunch, I felt more confident. |
| `english-pep8-lower-track-why-the-student-is-upset-transfer.wav` | I'm Dev. I wasn't sure where to meet, but the south gate makes sense. I'm happy with that now. ／ I'm Nila. The place is fine for me too. I still need to find out how much it costs. |
| `english-pep8-upper-ay-eye-and-oy-in-new-words-basic.wav` | Coin. ／ Same. ／ Rhyme. |
| `english-pep8-upper-ay-eye-and-oy-in-new-words-transfer.wav` | Smile. ／ Soil. |
| `english-pep8-upper-back-vowels-for-home-words-basic.wav` | Suit. ／ Soot. ／ Seat. |
| `english-pep8-upper-back-vowels-for-home-words-transfer.wav` | Cut. ／ Cart. |
| `english-pep8-upper-diphthongs-with-contrast-in-two-spellings-basic.wav` | Snow. ／ Shout. ／ Spare. |
| `english-pep8-upper-diphthongs-with-contrast-in-two-spellings-transfer.wav` | Toast. ／ Cheer. ／ Town. |
| `english-pep8-upper-front-vowels-across-holiday-words-basic.wav` | Lid. ／ Leek. ／ Led. |
| `english-pep8-upper-front-vowels-across-holiday-words-transfer.wav` | Pen. ／ Pin. ／ Pan. |
| `english-pep8-upper-hear-a-planned-next-step-and-alternative-basic.wav` | I'm going to try the Saturday design workshop. ／ First, I need to complete the online form today. |
| `english-pep8-upper-hear-a-planned-next-step-and-alternative-transfer.wav` | My plan is to practise presenting on Wednesday in the activity room. ／ The room may close early. I'll confirm the opening time first. If it's closed, I've got a library slot. |
| `english-pep8-upper-hear-conditions-predictions-and-proposals-basic.wav` | We may have more electric buses in ten years. ／ For now, the council should test one route first. |
| `english-pep8-upper-hear-conditions-predictions-and-proposals-transfer.wav` | Suppose we have more shade behind the hall next year. ／ Pupils might work outdoors more often. ／ I'm Mira. I'd try it with one class for a week before changing the timetable. |
| `english-pep8-upper-hear-ng-and-tch-in-new-positions-basic.wav` | Win. ／ Wink. ／ Wing. |
| `english-pep8-upper-hear-ng-and-tch-in-new-positions-transfer.wav` | Batch. ／ Badge. ／ Bar. |
| `english-pep8-upper-hear-the-actual-chore-handoff-basic.wav` | Jo, could you feed the fish while I do the laundry? ／ Yes, I can do that. I'll do it before six. |
| `english-pep8-upper-hear-the-actual-chore-handoff-transfer.wav` | Sam, I'll move the box out at six. Could you put clean towels in the guest room after that? ／ Sure, Ren. ／ I'll message you at seven, when both jobs are done. |
| `english-pep8-upper-hear-the-comparison-criterion-basic.wav` | Nico and Emi both ran a hundred metres. ／ Nico ran faster, but Emi carried the heavier bag on the walk back. |
| `english-pep8-upper-hear-the-comparison-criterion-transfer.wav` | Marta and Bo played the first piece at the same speed. ／ I need to correct my note about the second piece. Bo, not Marta, played it more quietly. |
| `english-pep8-upper-hear-the-meeting-topic-change-basic.wav` | The library is booked for Monday. Now let's move on to collecting the feedback forms. ／ Could each group return one by Tuesday? |
| `english-pep8-upper-hear-the-meeting-topic-change-transfer.wav` | That settles the date: next Friday. ／ Turning to equipment, some suggested using the portable screen. Please check whether the store still has it. |
| `english-pep8-upper-hear-where-each-ingredient-goes-basic.wav` | Put the beans and dressing into the small bowl. Stir them together. ／ Then tip the mixture into the large bowl with the rice. |
| `english-pep8-upper-hear-where-each-ingredient-goes-transfer.wav` | I said to add the lemon juice first. Let me correct that. ／ Fold in the chopped cucumber first, then add the lemon juice. ／ Keep the bowl chilled, as before. |
| `english-pep8-upper-holiday-plan-and-what-changed-basic.wav` | How was the trip, Mira? ／ The coast path was closed, so I was disappointed at first. ／ A guide took us to the old harbour instead. I loved drawing there. |
| `english-pep8-upper-holiday-plan-and-what-changed-transfer.wav` | I'm Yu. The sun came out at noon and our short boat ride was great. ／ I'm Tess. My hike was cancelled, but I found an indoor market. I really enjoyed it. |
| `english-pep8-upper-listen-for-the-limits-of-an-animal-record-basic.wav` | Among the birds our class counted on Monday, the herons were the tallest. ／ We didn't count the birds outside the school grounds. |
| `english-pep8-upper-listen-for-the-limits-of-an-animal-record-transfer.wav` | Among the trees we measured by the playground, the pine was the tallest. ／ The beech is the tallest tree in this year's whole-school record. Keep those two groups separate on the poster. |
| `english-pep8-upper-listen-to-qu-wh-and-th-basic.wav` | Whiz. ／ Quiz. ／ His. |
| `english-pep8-upper-listen-to-qu-wh-and-th-transfer.wav` | Thick. ／ Those. |
| `english-pep8-upper-relate-an-emotional-voice-to-the-exchange-basic.wav` | Did the team list come out? ／ It did, and I'm on it! That's brilliant! |
| `english-pep8-upper-relate-an-emotional-voice-to-the-exchange-transfer.wav` | I was worried we wouldn't have a microphone. ／ There is one in the music room. ／ Oh, that's a relief! But can you check the batteries before we start? |
| `english-pep8-upper-relay-the-right-message-by-channel-basic.wav` | It's Lucia from the art group. ／ Please call me back to confirm the new meeting room and the start time. |
| `english-pep8-upper-relay-the-right-message-by-channel-transfer.wav` | I left a message earlier about the hall and the projector. ／ New message: Room Three is confirmed, but the speaker hasn't said whether a projector is needed. |
| `english-pep8-upper-stressed-and-reduced-er-sounds-basic.wav` | Burn. ／ Banana. ／ Earn. |
| `english-pep8-upper-stressed-and-reduced-er-sounds-transfer.wav` | Early. ／ Around. |
| `english-pep8-upper-use-short-groups-to-keep-conditions-together-basic.wav` | If you hear that the gate is closed, ／ go to the front office. ／ If it's still open, ／ meet on the sports field. |
| `english-pep8-upper-use-short-groups-to-keep-conditions-together-transfer.wav` | If it rains, ／ rehearse in Room Two. ／ If it stays dry, ／ wait by the gate after lunch. |
| `english-pep8-upper-word-endings-with-a-quiet-syllable-basic.wav` | Cattle. ／ Cotton. ／ Cottage. |
| `english-pep8-upper-word-endings-with-a-quiet-syllable-transfer.wav` | Little. ／ Listen. |

## 人教版初中英语九年级诊断录音

72 段录音采用 Knowhow 原创台词，以 Piper 1.8.0 和本页说明所列公有领域 LJSpeech 声线离线合成。话轮之间保留停顿，情景包括校园通报、模拟访问、短剧排练和听读短说明。文件为单声道、22,050 Hz、16 位 PCM WAV。

[九上逐页对照](../textbooks/english-junior-pep-grade9-upper.md) · [九下公开样本预对照](../textbooks/english-junior-pep-grade9-lower-sample.md)

| 文件 | 台词 |
| --- | --- |
| `english-pep9-lower-hear-a-cue-and-time-the-next-actors-line-basic.wav` | Dana, wait for the sentence, the list is complete. ／ Here is the last name. The list is complete. |
| `english-pep9-lower-hear-a-cue-and-time-the-next-actors-line-transfer.wav` | We took out the spoken cue. ／ Watch for the actor putting the card on the table. Then enter from the left. |
| `english-pep9-lower-hear-a-festival-term-and-explain-its-context-basic.wav` | The invitation calls it a reunion meal. That means relatives come together for a meal. |
| `english-pep9-lower-hear-a-festival-term-and-explain-its-context-transfer.wav` | Our local host plans to display lanterns outside on Saturday. ／ We have not heard what time it will open, so ask the host before you invite anyone. |
| `english-pep9-lower-hear-a-graduation-memory-and-its-next-step-basic.wav` | During a club task my partner asked me to check the missing time before I shared a message. That taught me to ask for details. |
| `english-pep9-lower-hear-a-graduation-memory-and-its-next-step-transfer.wav` | Our checklist helped me confirm dates before sending notices. ／ Next term I plan to use it again when our new club publishes something. |
| `english-pep9-lower-hear-a-museum-report-and-find-the-strength-of-a-claim-basic.wav` | The record confirms a painted mark under the rim. ／ It might be a name, but some guides suggest another use. |
| `english-pep9-lower-hear-a-museum-report-and-find-the-strength-of-a-claim-transfer.wav` | We earlier guessed it might be metal. Tests now confirm it is clay. ／ We are still working out who made it. |
| `english-pep9-lower-hear-a-remembered-school-experience-and-retell-it-basic.wav` | I remember our display was in the hall. I helped write labels. ／ I also remember the hall. I worked on the opening note. |
| `english-pep9-lower-hear-a-remembered-school-experience-and-retell-it-transfer.wav` | Our notes name the hall and the three groups that wrote labels, drew the layout, and checked the dates. ／ Write for pupils who have not seen the display. |
| `english-pep9-lower-hear-an-art-gallery-arrangement-and-what-is-verified-basic.wav` | We will meet at the information desk on Sunday. ／ We can ask there which room has the print exhibition. |
| `english-pep9-lower-hear-an-art-gallery-arrangement-and-what-is-verified-transfer.wav` | I can see a row of trees in the print. ／ I have not read the label yet, so I need to check who made it. |
| `english-pep9-lower-hear-an-object-description-before-its-interpretation-basic.wav` | This piece has two small holes near the top. ／ Some people wonder whether it once held a cord. |
| `english-pep9-lower-hear-an-object-description-before-its-interpretation-transfer.wav` | One label suggests the piece hung from a cord. A second label suggests the holes were decorative. ／ The collection records where similar pieces were found and how the holes were worn. |
| `english-pep9-lower-hear-environmental-actions-and-distinguish-their-purpose-basic.wav` | We put up one shared sign, so each group did not need to print a new one. |
| `english-pep9-lower-hear-environmental-actions-and-distinguish-their-purpose-transfer.wav` | We handed the same folders back out next week. ／ The damaged paper went to a service that processes it into new material. |
| `english-pep9-lower-hear-local-constraints-before-adapting-waste-advice-basic.wav` | We have found three ideas, but there is room for only one collection tray. |
| `english-pep9-lower-hear-local-constraints-before-adapting-waste-advice-transfer.wav` | The first group suggested a tray for used sheets. We already have one. ／ The second mentioned compost. Our building has no food-waste pickup. |
| `english-pep9-lower-hear-two-festival-accounts-with-the-same-comparison-point-basic.wav` | This group has a lantern display on Friday evening in the yard. ／ The visitors’ group will show theirs on Sunday afternoon in a hall. |
| `english-pep9-lower-hear-two-festival-accounts-with-the-same-comparison-point-transfer.wav` | In my family we share food with relatives in the evening. ／ At our neighbourhood event we share food with invited visitors. |
| `english-pep9-lower-hear-two-readings-of-the-same-artwork-basic.wav` | The picture shows a path under a dark sky. ／ I find it quiet rather than frightening. |
| `english-pep9-lower-hear-two-readings-of-the-same-artwork-transfer.wav` | I see an empty square and it feels peaceful to me. ／ I see the same square, but it feels lonely. The artist’s name is given on the label. |
| `english-pep9-lower-hear-two-scene-clues-before-explaining-the-reveal-basic.wav` | Scene one. I will leave the delivery list next to the door. ／ Scene two. Sam says, this tag number matches the one on the delivery list. This box belongs in the other room. |
| `english-pep9-lower-hear-two-scene-clues-before-explaining-the-reveal-transfer.wav` | Kim was away in scene one and did not see the board leave. ／ In scene two let Kim read the dated return slip before saying what happened. |
| `english-pep9-upper-connect-an-admired-persons-words-to-their-actions-basic.wav` | Our lab volunteer said patience means checking one thing carefully. ／ When a label was unclear she returned to the same sample to check it. |
| `english-pep9-upper-connect-an-admired-persons-words-to-their-actions-transfer.wav` | I admire the scientist who left dates on each notebook page. ／ When she said leave a record others can check, she was explaining how to trace the chart back to the notebook. |
| `english-pep9-upper-hear-a-biography-turning-point-and-verifiable-work-basic.wav` | Lina first planned to print more records. ／ In an interview she learnt that volunteers struggled with the index. Then she designed a clearer one. |
| `english-pep9-upper-hear-a-biography-turning-point-and-verifiable-work-transfer.wav` | Mia led the index revision. We can see the team changes in the dated drafts. ／ Keep the separate story about the national award out of this paragraph. |
| `english-pep9-upper-hear-a-concert-rehearsal-correction-basic.wav` | Rehearse on Tuesday, wait, Thursday at six. ／ The pieces on the programme stay the same. |
| `english-pep9-upper-hear-a-concert-rehearsal-correction-transfer.wav` | We first planned to meet in the large hall at four. ／ Actually, make it the small hall at five. Bring the same score on the first page. |
| `english-pep9-upper-hear-a-learning-problem-and-a-matching-strategy-basic.wav` | I mix up fifteen and fifty when I hear a price. ／ Try listening to both on fresh sets of tickets. Check each answer after you choose. |
| `english-pep9-upper-hear-a-learning-problem-and-a-matching-strategy-transfer.wav` | I know the words but miss how the second sentence connects to the first. ／ Mark the linking clue, then see if you can use that method in a new short passage. |
| `english-pep9-upper-hear-a-mission-update-and-its-measurement-basic.wav` | In our training news report, the camera recorded a bright patch. ／ The team is still checking what the patch is made of. |
| `english-pep9-upper-hear-a-mission-update-and-its-measurement-transfer.wav` | The goal is to record two views of the same area. ／ The first view is ready. The second is still planned for tomorrow. |
| `english-pep9-upper-hear-a-music-profile-with-dated-evidence-basic.wav` | Arin first played only short pieces. After an open rehearsal, visitors asked how each instrument sounded. ／ She started introducing instruments during later performances. |
| `english-pep9-upper-hear-a-music-profile-with-dated-evidence-transfer.wav` | The dated programme lists two pieces performed by Orin. ／ We do not have a record of what listeners did after the show. |
| `english-pep9-upper-hear-a-reason-for-a-music-choice-basic.wav` | I’d choose quiet music as visitors arrive. ／ That way people can hear the opening announcement. |
| `english-pep9-upper-hear-a-reason-for-a-music-choice-transfer.wav` | For the rehearsal I’d pick music with a steady beat. It helps us enter together. ／ During reading I prefer something instrumental and soft. |
| `english-pep9-upper-hear-a-report-with-dated-reasons-and-effects-basic.wav` | A timetable went up in April. The station reopened in May. ／ The passenger count was published after its first month. |
| `english-pep9-upper-hear-a-report-with-dated-reasons-and-effects-transfer.wav` | The July count rose at the east stop. ／ The west stop has not sent its data yet. |
| `english-pep9-upper-hear-a-space-class-question-and-next-action-basic.wav` | We have put both pictures on the screen. ／ Were they taken before the schedule changed? ／ I will check the time printed on each file. |
| `english-pep9-upper-hear-a-space-class-question-and-next-action-transfer.wav` | Two views have already been collected. ／ Please check the view labels and compare the time on each file before asking for another picture. |
| `english-pep9-upper-hear-a-sports-day-agreement-with-a-qualification-basic.wav` | Let’s add a relay after the long jump. ／ I agree if we can finish before the next event starts. |
| `english-pep9-upper-hear-a-sports-day-agreement-with-a-qualification-transfer.wav` | A second group would give more pupils a chance to run. ／ I could agree if we have enough judges. Let’s check that before we announce the schedule. |
| `english-pep9-upper-hear-a-sports-report-and-apply-the-stated-ranking-rule-basic.wav` | The lower time ranks first. ／ Nira ran in twelve seconds and Ned ran in thirteen. |
| `english-pep9-upper-hear-a-sports-report-and-apply-the-stated-ranking-rule-transfer.wav` | Jo and Mei both finished this run in thirteen seconds. ／ The published rule uses the shorter previous-round time in a tie. Jo ran fourteen there, and Mei ran fifteen. |
| `english-pep9-upper-hear-a-sports-speech-and-classify-its-evidence-basic.wav` | The programme added a relay. Five groups finished. ／ Afterwards, one team helped return another team’s equipment. |
| `english-pep9-upper-hear-a-sports-speech-and-classify-its-evidence-transfer.wav` | Team A won this match by one point. ／ Team B noticed a lost scorecard and returned it to the official. |
| `english-pep9-upper-hear-an-example-of-a-memory-technique-basic.wav` | I often forget a long list of codes. ／ One way to practise is to arrange the codes in two shorter groups. |
| `english-pep9-upper-hear-an-example-of-a-memory-technique-transfer.wav` | On this short test our group remembered more items after grouping them. ／ We have not tried this with new people or a harder list. |
| `english-pep9-upper-hear-an-exhibit-invention-and-its-use-basic.wav` | Our label holder solves a small problem. A raised edge keeps the cards from sliding out of the slot. |
| `english-pep9-upper-hear-an-exhibit-invention-and-its-use-transfer.wav` | Model A fits inside the school bag. The team reused the same holder all week. ／ Model B uses less card, but it will not fit in that bag. |
| `english-pep9-upper-hear-an-indirect-suggestion-at-an-english-club-basic.wav` | I missed the second step. Could we go through that part a little more slowly? ／ Of course. I will start at the second step. |
| `english-pep9-upper-hear-an-indirect-suggestion-at-an-english-club-transfer.wav` | Four might be difficult. The bus arrives after that. ／ Could we do half past four and ask whether Sal can make it? |
| `english-pep9-upper-hear-ideas-in-a-short-space-explainer-basic.wav` | The team wants to compare how the room looks at two times. ／ The first recording shows a bright window. |
| `english-pep9-upper-hear-ideas-in-a-short-space-explainer-transfer.wav` | Two instruments sent different readings, one before and one after the door was opened. ／ We need to compare those conditions before explaining the difference. |
| `english-pep9-upper-hear-parallel-changes-and-test-a-cause-basic.wav` | We added shade over the benches near the entrance. ／ That same week the park put up a sign pointing from the bus stop. |
| `english-pep9-upper-hear-parallel-changes-and-test-a-cause-transfer.wav` | Some visitors say the sign makes the gate easier to find. ／ Use the same route and compare the walkers who turned correctly, before and after the sign went up. |
| `english-pep9-upper-hear-past-and-current-hometown-records-basic.wav` | Ten years ago, buses stopped near the school on weekends only. ／ The new timetable now has buses there on weekdays too. |
| `english-pep9-upper-hear-past-and-current-hometown-records-transfer.wav` | The new ramp opened in March. An April count showed more visitors. ／ Train tickets were also reduced in March, so we are still checking what caused the increase. |
| `english-pep9-upper-hear-where-two-recollections-agree-basic.wav` | Our class put up pictures at school. I think it was Thursday. ／ I remember the pictures too, but I thought it was Friday. |
| `english-pep9-upper-hear-where-two-recollections-agree-transfer.wav` | I remember the display in Room Four. Jo remembers the same room but a different day. ／ Let’s look up the dated booking for Room Four. |
| `english-pep9-upper-hear-which-action-inspired-each-speaker-basic.wav` | I admire Maya. She collected the questions visitors kept asking and made a short guide that our group could use. |
| `english-pep9-upper-hear-which-action-inspired-each-speaker-transfer.wav` | Nuri turned our first route notes into a map people still use. ／ Chen trained new students to read the directions aloud. |
| `english-pep9-upper-hear-which-source-can-answer-the-learning-question-basic.wav` | We already know how to spell the word. We need to choose its pronunciation in this sentence. ／ The dictionary has both audio and a sample sentence. |
| `english-pep9-upper-hear-which-source-can-answer-the-learning-question-transfer.wav` | Our method was to ask a question before each paragraph. ／ We then tried a new passage and checked whether we had found its main point. |
| `english-pep9-upper-infer-a-new-word-from-a-lecturers-local-explanation-basic.wav` | Please recheck the meeting time. Take the original note and check it once more. |
| `english-pep9-upper-infer-a-new-word-from-a-lecturers-local-explanation-transfer.wav` | They did not simply report the meeting time. They misreported it as nine when it started at eight. ／ The original log shows the difference. |
| `english-pep9-upper-listen-for-what-a-prototype-can-actually-do-basic.wav` | We tested the small stand with a paper card. ／ Next month we may try a bigger frame, but it has not been made yet. |
| `english-pep9-upper-listen-for-what-a-prototype-can-actually-do-transfer.wav` | In a dry room, we inserted and removed the cards in both models. ／ A’s slot worked six times. B started bending on the fourth try. |
| `english-pep9-upper-listen-to-a-process-and-its-supporting-example-basic.wav` | Start by sorting the used card by thickness. ／ Next, choose one piece that can stand up after it is folded. |
| `english-pep9-upper-listen-to-a-process-and-its-supporting-example-transfer.wav` | Our test asked whether a folded edge could help a small board stand. ／ The first test was on a flat table. The board stood up after we folded the sides. |

### 九下公开样本新增听力

10 段为 Knowhow 独立编写，以 Piper 1.3.0 和 Cori medium 英式音色合成，单声道、22,050 Hz、16 位 PCM WAV。Cori 音色使用 Cori Samuel 的 LibriVox 录音，属于 Bakhturina、Lavrukhin、Ginsburg 和 Zhang 的 NVIDIA Hi-Fi TTS 数据集。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 台词 |
| --- | --- |
| `english-pep9-lower-source-u1-listen-basic.wav` | Have you seen our lantern walk before? ／ No, this is my first visit. ／ In my family, we write good wishes for our neighbours on the paper lanterns before they arrive. |
| `english-pep9-lower-source-u1-listen-transfer.wav` | At this community workshop, we fold coloured paper and write greetings to friends and relatives who have moved away. ／ I have only made one of these. My cousin says their town does it differently. |
| `english-pep9-lower-source-u2-listen-basic.wav` | The clay fragment has a single scratch. We measured it yesterday. ／ Some visitors think the piece came from a cooking pot, but we have no record that can confirm it. |
| `english-pep9-lower-source-u2-listen-transfer.wav` | The hole in the piece is almost six millimetres across. The team has measured it twice. ／ It could be part of a decoration, or it could have held two pieces together. We still have to check both ideas. |
| `english-pep9-lower-source-u3-listen-basic.wav` | Are we meeting at the bus stop? ／ Let's meet at the library door instead. We can walk to the gallery together. ／ All right. I'll be at the library door at three. |
| `english-pep9-lower-source-u3-listen-transfer.wav` | The exhibition is upstairs. I can see the new paintings from the landing. ／ Can you tell me who made the one with orange lines? ／ I haven't checked the label yet. I'll find out when we arrive. |
| `english-pep9-lower-source-u4-listen-basic.wav` | This afternoon, leave clean cardboard boxes in the paper bin beside the library. ／ The container by the playground is for something else, and the kitchen oil goes to the canteen staff. |
| `english-pep9-lower-source-u4-listen-transfer.wav` | The bottle collection point is closed today. Please keep clean bottles in the classroom box until it opens again. ／ If the paper bin is open, we can still put our clean cardboard there. |
| `english-pep9-lower-source-u5-listen-basic.wav` | I used to give up when an instruction was long. Then my desk partner showed me how to break an instruction into small steps. Now I know where to start. |
| `english-pep9-lower-source-u5-listen-transfer.wav` | I did not want to speak in class at first. Then I tried writing down one question I could check. I ask questions in class more often now. |

## 人教版高中英语必修三册诊断录音

85 段采用 Knowhow 独立编写的台词与本页所列公有领域 LJSpeech 声线，以 Piper 1.8.0 离线合成。不同话轮和独立词例留有间隔。文件为单声道、22,050 Hz、16 位 PCM WAV。[人教版高中英语必修三册逐页对照](../textbooks/english-senior-pep-required.md)

| 录音文件 | 自编台词或词例 |
| --- | --- |
| english-pep-senior-register-school-basic.wav | Your library number is one four eight. Which address should we use for due date notices? ／ Please send them to my school email. My name is Nia Chen. |
| english-pep-senior-register-school-transfer.wav | I've written K A R A next to member number three one zero. ／ Please change the second letter to E. The number is correct. Use the address on my school card. |
| english-pep-senior-vowel-letters-basic.wav | late. |
| english-pep-senior-vowel-letters-transfer.wav | The next team will ride through the gate. |
| english-pep-senior-learning-routine-basic.wav | I highlight every line, but I still miss the dates. This week I will write only the date and the next action. |
| english-pep-senior-learning-routine-transfer.wav | Rosa remembered both locations when she looked at her own notes. On a new message she missed the second location. ／ Try marking each change of place, and check how many locations you can recall from a new message tomorrow. |
| english-pep-senior-club-matching-basic.wav | I can stay after school on Thursday. Does the debate club meet then? ／ Debate is on Tuesday. Our school garden team meets on Thursday. You can try it without joining. |
| english-pep-senior-club-matching-transfer.wav | I already sent my form for the film club, but I am only free on Fridays now. ／ Friday sessions are full. I can put your name on the waiting list, or sign you up for the Saturday editing workshop. ／ Please keep me on the Friday list. I cannot come on Saturday. |
| english-pep-senior-vowel-groups-basic.wav | shade. rain. day. |
| english-pep-senior-vowel-groups-transfer.wav | The coat is hanging by the door. You can leave your bag underneath it. |
| english-pep-senior-camp-options-basic.wav | At the coast camp you will cook and study the shore in pairs. All groups leave by seven. ／ The town camp starts after ten. You can still choose a group project there. |
| english-pep-senior-camp-options-transfer.wav | The evening workshop is free and ends at half past eight, after the last school bus. ／ You may arrive by school bus. If you can arrange pickup, the evening session is possible. A shorter workshop starts at four. |
| english-pep-senior-travel-prep-basic.wav | We are taking the early ferry on Friday. Book a place by Wednesday. Tickets for the afternoon ferry can be bought at the gate. |
| english-pep-senior-travel-prep-transfer.wav | The museum offers a roof visit if it is dry. The roof tour is at eleven. Your ticket covers the main hall in all weather. ／ The forecast is wet. Where shall we meet if the roof closes? ／ Inside the main hall at eleven. |
| english-pep-senior-travel-consonants-basic.wav | Those bags are by the bench. |
| english-pep-senior-travel-consonants-transfer.wav | Please check the sheet before you choose a room. |
| english-pep-senior-reservation-refine-basic.wav | Two window seats are available for the ten o’clock train. The nine thirty train has room only in the standing area. ／ Please hold two window seats at ten. ／ Confirmed. Pay before Friday noon. |
| english-pep-senior-reservation-refine-transfer.wav | We've paid for a room from Friday to Sunday. Please add a quiet room option for Thursday. ／ I can put Thursday on request. Friday to Sunday is confirmed. There is no Thursday charge until we confirm it. |
| english-pep-senior-sports-invite-basic.wav | Would you like to watch the school final at four? ／ I'd love to, but my last lesson ends at four thirty. Does the second match start later? ／ Yes. The second match begins at five. |
| english-pep-senior-sports-invite-transfer.wav | The poster says four at the old gym. Is that where we meet? ／ That poster is out of date. We meet at the east gate at four and walk to the new gym together. ／ I'll text the others. |
| english-pep-senior-disaster-bulletin-basic.wav | This is the seven o’clock update. Floodwater reached the lower lane. Police closed the underpass at six thirty. The station remains open. |
| english-pep-senior-disaster-bulletin-transfer.wav | Our nine o’clock report said two footpaths were closed. This is the eleven o’clock update. ／ The riverside path reopened at ten forty. The low bridge remains closed. We have no new figures on property damage. |
| english-pep-senior-ed-ending-basic.wav | looked. played. needed. |
| english-pep-senior-ed-ending-transfer.wav | They locked the back door and cleared the steps before the hall opened. |
| english-pep-senior-risk-checklist-basic.wav | Before the drill, the class checks the east corridor. When the bell sounds, the teacher leads everyone to the marked yard. |
| english-pep-senior-risk-checklist-transfer.wav | The printed card still lists the west hall. Today the west hall is unavailable. For this drill, the school will use the gym. ／ Meet by the numbered sign in the gym. Check the new notice before next week’s drill. |
| english-pep-senior-languages-and-places-basic.wav | The map shows the main language of the public signs in each district. It does not count every language spoken at home. |
| english-pep-senior-languages-and-places-transfer.wav | Table A records the usual language of public service desks in three towns. Table B records languages requested by callers in one town. |
| english-pep-senior-variety-clarification-basic.wav | The floor plan says take the lift. Is that what I know as the elevator? ／ Exactly. Go from level one to level four. |
| english-pep-senior-variety-clarification-transfer.wav | The coach told us to bring extra pants for the outdoor session. ／ Do you mean long trousers, or something else listed on the kit sheet? ／ Long trousers, yes. The first group will spend time outside. |
| english-pep-senior-sports-audio-basic.wav | I let Rosa take the serve again. The ball crossed the court before she was ready. ／ I think play should stop when something crosses the court. It is fair to both sides. |
| english-pep-senior-sports-audio-transfer.wav | We could have played on, but our striker stopped when the visitor fell. ／ The match report says the referee later restarted play. It gives no details about the player's recovery. |
| english-pep-senior-voice-contrast-basic.wav | seal. zeal. |
| english-pep-senior-voice-contrast-transfer.wav | The tide reached the path. The sign was tied to the gate. |
| english-pep-senior-heritage-listen-basic.wav | Before repairs, we make a rubbing. That means putting paper on the surface and taking an impression for our records. ／ The original tile then stays in the store room. |
| english-pep-senior-heritage-listen-transfer.wav | We are putting digital copies of the panels online next month. By panels I mean the six carved sections above the door. ／ The photographs of the side walls belong to a separate collection. |
| english-pep-senior-clusters-basic.wav | spill. |
| english-pep-senior-clusters-transfer.wav | The screen froze before the clips played. |
| english-pep-senior-heritage-tour-basic.wav | This object is the original roof tile. The one by the entrance is a copy you can touch. ／ Where can I read how old it is? ／ Look at the label beside the original. |
| english-pep-senior-heritage-tour-transfer.wav | The inner court opens at two. Only the outer court has a level route. Our guide can give the same talk in the outer court at two fifteen if you book at the desk. |
| english-pep-senior-wildlife-preview-transfer.wav | The map marks two wetland corners. On the chart you can see counts for the north corner from last week. ／ Today we're checking if the lamps change the count. We will visit both corners at the same time on three evenings. |
| english-pep-senior-word-stress-basic.wav | important. |
| english-pep-senior-word-stress-transfer.wav | They photograph the nesting boxes weekly. Mira labelled each photograph. |
| english-pep-senior-bird-neighborhood-basic.wav | I am putting a field guide in my bag so I can check the names of the birds. I will use binoculars to watch from the path. |
| english-pep-senior-bird-neighborhood-transfer.wav | Our notes describe birds near the quiet gate before the bell. We have no record after the bell. ／ Let us return to the same point at both times tomorrow and keep the observation periods equal. |
| english-pep-senior-online-definitions-basic.wav | A review badge shows that a librarian checked a page. For example, you might see it beside a school reading list. ／ Pages without the badge may still be useful. |
| english-pep-senior-online-definitions-transfer.wav | An offline copy is a page saved on your device. You can read that saved page when you are disconnected. ／ Comments and changes to the original still need an internet connection. |
| english-pep-senior-media-focus-basic.wav | Only the club advisers can see the attendance list. Everyone can see the general notice. |
| english-pep-senior-media-focus-transfer.wav | I thought we were posting the whole checklist. What are we sharing with the visitors? ／ Just the dates. Keep the contact details in the team folder. |
| english-pep-senior-app-selection-basic.wav | I want to save words and practise them offline. The purple app has a flashcard mode, but that mode requires a connection. ／ The green app works offline after you download one word list. |
| english-pep-senior-app-selection-transfer.wav | The website can read example sentences aloud. I need to compare the entry for record as a noun and as a verb. ／ It has audio for the title of the page, but the examples are written only. The library dictionary lists both pronunciations. |
| english-pep-senior-idioms-listen-basic.wav | The group has never visited the archive. Our guide offered to break the ice by asking everyone about a favourite object. |
| english-pep-senior-idioms-listen-transfer.wav | We missed the last entry slot. That was a blessing in disguise. While we waited, the archivist showed us the letters behind the exhibit. |
| english-pep-senior-links-speech-basic.wav | Take it out. |
| english-pep-senior-links-speech-transfer.wav | Turn off the lamp, and pick up the card. |
| english-pep-senior-tour-reaction-basic.wav | I was looking forward to walking the wall, but rain shut it for the afternoon. ／ What a pity. At least the old gate museum is still open. |
| english-pep-senior-tour-reaction-transfer.wav | I expected only a few photographs, but the curator opened a drawer of letters. ／ It took me by surprise. We can only see more letters with a group booking. |
| english-pep-senior-music-preferences-basic.wav | Milo prefers the steady beat of the first recording. He says it helps him keep the same pace when he walks. ／ Rae likes the quieter sound of the second one when she is reading. |
| english-pep-senior-music-preferences-transfer.wav | During rehearsals I used a short drum track with a steady beat, and I entered at the right time on two runs. ／ The teacher says the other singers still need to try it. |
| english-pep-senior-stops-in-speech-basic.wav | Put the white board by the door. |
| english-pep-senior-stops-in-speech-transfer.wav | Pass me the locked box, please. The open tray stays here. |
| english-pep-senior-music-announcement-basic.wav | The music festival is confirmed for June sixth. We already have performers. Please sign up if you can show guests to their seats. |
| english-pep-senior-music-announcement-transfer.wav | Setup helpers should arrive at three. The sound check is at four and involves performers only. ／ Guests can enter at five unless the sign at the gate says the hall is full. |
| english-pep-senior-festival-roles-basic.wav | Welcome to the lantern walk. May I see your group card? ／ Here it is. Our guide told us to collect the map from you. |
| english-pep-senior-festival-roles-transfer.wav | Thanks for inviting me to the evening meal. Is it all right if I arrive before the doors open to visitors? ／ Come as my guest at six, Mina. Staff will open the public display at seven. |
| english-pep-senior-festival-accounts-basic.wav | I helped hang paper stars at our hall last year. My grandmother said she remembered doing the same when she moved here. |
| english-pep-senior-festival-accounts-transfer.wav | At one riverside event the runners carry lights to welcome neighbours. At the park event families make lights to remember a local flood. ／ Those explanations came from the people running each event this year. |
| english-pep-senior-kindness-dilemma-basic.wav | Mira promised to open our room before the meeting. She also found a visitor who could not read the room map. ／ She called the assistant to open the room and then walked with the visitor. |
| english-pep-senior-kindness-dilemma-transfer.wav | Rui must return the library key at noon. A classmate also asked him to show a guest around at noon. ／ The librarian can accept the key at the desk five minutes early. A guide is free at twelve fifteen. |
| english-pep-senior-kindness-broadcast-basic.wav | Someone carried my books when I broke my bag. At the next session I helped a new member put up a display, instead of paying the first person back directly. |
| english-pep-senior-kindness-broadcast-transfer.wav | Our literature club lent Mei a folder. Mei later helped Kai find the right reading shelf. ／ The interview gives just those two examples. Another group wants to choose a useful action of its own. |
| english-pep-senior-food-interview-basic.wav | Early menus from this town list the soup without beans. The recipe used by the market stall now has beans. ／ The menus do not tell us where the first version was made. |
| english-pep-senior-food-interview-transfer.wav | One cook said her relatives added herbs after moving here. Another cook found a printed menu with herbs dated earlier. ／ They refer to different kitchens, so the family story and menu can both be useful. |
| english-pep-senior-speech-pauses-basic.wav | After the first group leaves, ／ the visitors may enter the gallery. |
| english-pep-senior-speech-pauses-transfer.wav | When you reach the courtyard, ／ call the guide, ／ and wait by the door if it is locked. |
| english-pep-senior-local-culture-hear-basic.wav | Our weaving group meets near the station in winter. In summer the teachers demonstrate at the open square. ／ Most of what I know comes from visiting the square with a neighbour. |
| english-pep-senior-local-culture-hear-transfer.wav | One market organiser said the songs help visitors tell where different dance groups start. Another participant said their family sings the same tune at home. ／ The two accounts are from this year. |
| english-pep-senior-space-numbers-basic.wav | The training test has two stages. The first stage lasts fifty minutes. In the second stage each team completes fifteen checks. |
| english-pep-senior-space-numbers-transfer.wav | The pilot recorded sixteen images on each pass. We completed sixty passes in all last week. ／ Today only two passes are confirmed. The proposed third pass depends on cloud cover. |
| english-pep-senior-mission-home-basic.wav | In the simulator, the cups have lids. We fixed each cup to the tray before testing. ／ Two lids moved during the trial but no cup came off the tray. |
| english-pep-senior-mission-home-transfer.wav | The teams will use two containers with the same capacity. One has a loose lid and one has a clip. ／ We will count spills during three identical turns, then decide whether the clip helps. |
| english-pep-senior-money-actions-basic.wav | I found a wallet at the doorway. I did not see anyone drop it. ／ Please hand it to the desk. We can check the name and return it only once we know whose it is. |
| english-pep-senior-money-actions-transfer.wav | The clerk said that is no trouble and reached for the folder. When he read the customer’s name, he stopped and asked his colleague to take the case. ／ The customer heard the words but could not see the folder. |
| english-pep-senior-performance-tone-basic.wav | You found the ticket? ／ Yes, just now. |
| english-pep-senior-performance-tone-transfer.wav | You already paid? ／ I left the money at the desk. I have not seen a receipt yet. |

## 人教版高中英语选择性必修四册诊断录音

64 段录音使用 Knowhow 独立编写的台词和本页所列公有领域 LJSpeech 声线，以 Piper 1.8.0 离线合成。话轮之间留有停顿，文件为单声道、22,050 Hz、16 位 PCM WAV。[人教版高中英语选择性必修四册逐页对照](../textbooks/english-senior-pep-selective.md)

| 录音文件 | 自编台词 |
| --- | --- |
| english-pep-selective-greatness-hear-basic.wav | The first plan reached only one street. Lian asked residents about the missed houses. Her partner mapped the second route. |
| english-pep-selective-greatness-hear-transfer.wav | Our first summary said one volunteer found the problem and fixed it. The updated record says Mei noticed the missing dates, and Aman retrieved the dated files. ／ Both were needed before the report could be corrected. |
| english-pep-selective-greatness-interview-basic.wav | I remember that the new reading room opened in September, but I joined the team in November. ／ The librarian kept the first visitor log. |
| english-pep-selective-greatness-interview-transfer.wav | The architect described the display as ready. The volunteer told us the labels were completed but the public opening was still being scheduled. ／ One dated notice is missing from the folder. |
| english-pep-selective-future-forecast-basic.wav | At present the lift works on a fixed schedule. The controller team predicts shorter waits if it receives updated floor requests every ten seconds. ／ The live test starts next week. |
| english-pep-selective-future-forecast-transfer.wav | A test room kept the temperature stable with fewer adjustments. The team predicts lower use across the building if many rooms behave the same way. ／ They will compare meter readings for the whole building over a full week. |
| english-pep-selective-park-directions-basic.wav | The west gate is next to the bus stop. Take the path straight to the bridge. Today the path beyond the bridge is closed, but the café on this side remains open. |
| english-pep-selective-park-directions-transfer.wav | The museum path goes from the south gate to the square and east to the museum. At two the square path closes. ／ After two, visitors from the south gate should use the signed riverside path, which also reaches the museum. |
| english-pep-selective-park-listening-update-basic.wav | Our route enters Pine Park at the northern entrance and leaves by the same gate. The path to the south exit is closed in wet weather. |
| english-pep-selective-park-listening-update-transfer.wav | Please ignore the first map for Saturday. The path by the west lake takes forty minutes. This weekend the shorter path past the tower is open only after three. ／ Our next group starts at two. |
| english-pep-selective-body-clarify-basic.wav | I thought the visitor was refusing the map because she shook her head. ／ She said she could not read that copy. She then took the large-print map. |
| english-pep-selective-body-clarify-transfer.wav | Ali kept looking toward the door while I explained the form. I assumed he wanted to leave. ／ He told me his guide was still outside and he wanted the guide to hear the instructions too. |
| english-pep-selective-spoken-groups-basic.wav | After you finish the first form, ／ wait by the window if the clerk is busy. |
| english-pep-selective-spoken-groups-transfer.wav | You may ask about the opening time, ／ or if you already have the time, ／ ask the guide to repeat the meeting place. |
| english-pep-selective-farm-discussion-basic.wav | Plot A produced nine tonnes from three hectares. Plot B produced eight tonnes from two hectares. Both were harvested in the same week. |
| english-pep-selective-farm-discussion-transfer.wav | Farm A kept its current planting plan. Farm B changed the planting dates and also used a different field. ／ Their harvest reports use the same area unit but describe different growing seasons. |
| english-pep-selective-science-visit-basic.wav | The guide changed the weight on the two model carts, but kept the slope the same. The display asks which cart arrives first. |
| english-pep-selective-science-visit-transfer.wav | One group says its model turned because the surface changed. Another says it turned because its wheels were placed unevenly. ／ The guide proposes testing both sets of wheels on the same surface first. |
| english-pep-selective-exchange-interview-basic.wav | I attend lessons in two languages. The programme says one language workshop is compulsory each week. Our group sometimes chooses an extra workshop. |
| english-pep-selective-exchange-interview-transfer.wav | Our host group meets on Thursdays. I found that speaking in pairs helped on that course. ／ The exchange handbook has a weekly discussion, but different classes choose their own day and group size. |
| english-pep-selective-dialogue-weak-forms-basic.wav | I sent it to the guide. |
| english-pep-selective-dialogue-weak-forms-transfer.wav | We can meet at three, but we can’t enter the lab until half past three. |
| english-pep-selective-dining-clarify-basic.wav | Today the dumplings have mushrooms and leeks. The vegetable buns on the printed menu are not available. ／ Then could we order two servings of the mushroom dumplings to share? |
| english-pep-selective-dining-clarify-transfer.wav | The set menu includes tea. You can choose a small fruit plate instead of the cake, but it costs four yuan more. ／ We will keep the cake and ask for two cups of tea. |
| english-pep-selective-journey-interview-basic.wav | Our train left Cedar Town at eight, local time. We reached Pine Bay at ten, Pine Bay time. Pine Bay is one hour ahead of Cedar Town. |
| english-pep-selective-journey-interview-transfer.wav | Friday groups change trains at Hill Station. The Saturday group changes at Lake Station because the hill line is closed. ／ The departure time and the two time zones stay the same. |
| english-pep-selective-shared-emergency-record-basic.wav | At ten twenty I saw a pupil sitting on the floor by the east stairs. I told the supervisor at ten twenty five. ／ I do not know what caused it. |
| english-pep-selective-shared-emergency-record-transfer.wav | I am at the sports hall, west entrance. A staff member is already speaking to the response team. ／ Have they been told about the blocked north path? ／ I do not know. I will verify the access route with the desk now. |
| english-pep-selective-reported-steps-basic.wav | Please report the location first. If the name has not been confirmed, say it is unknown. ／ The supervisor will fill in the follow-up box. |
| english-pep-selective-reported-steps-transfer.wav | Yesterday the desk said we should keep the new entry clear at today’s practice. It also asked us to call back when that entry had been checked. |
| english-pep-selective-art-signposts-basic.wav | First, look at the empty space around the boat. For instance, the empty lower corner makes the boat easier to pick out. Now I will turn to the colour of the sky. |
| english-pep-selective-art-signposts-transfer.wav | I have been talking about how the image leads the eye. To illustrate my point, notice the dark pathway between the two brighter walls. ／ That is about the layout. For the next part I will discuss when the picture was painted. |
| english-pep-selective-art-interview-basic.wav | The curator wanted visitors to notice the changes from sketch to finished work. The installation puts the sketch beside a later print so visitors can compare them. |
| english-pep-selective-art-interview-transfer.wav | People stop at the large photograph first. The archivist says the date on its frame is the date of printing. ／ The original drawing has its own date on the smaller label. |
| english-pep-selective-habit-conversation-basic.wav | I tried putting my phone away during one study period. I wrote more notes than on Monday, but the two texts were different. |
| english-pep-selective-habit-conversation-transfer.wav | I can take a short break after lunch, but I do club work in the evening. ／ Try a ten-minute walk after lunch on Tuesday and Thursday. Note how you feel and keep the same starting time. |
| english-pep-selective-air-interview-basic.wav | Our chart covers the east gate between seven and nine. The west gate record uses the whole school day. ／ We will compare the same two hours at both gates next week. |
| english-pep-selective-air-interview-transfer.wav | The expert observed lower readings after the traffic diversion, but there was strong wind during the later measurement. ／ The next measurements will record traffic and wind together. |
| english-pep-selective-expedition-listening-basic.wav | At first the group waited at the larger camp. A report said the footbridge was closed. They then reassigned two members to check the eastern path. |
| english-pep-selective-expedition-listening-transfer.wav | The first account calls the new route a success because all the equipment reached camp. The second says the walkers arrived late and had to delay the survey. |
| english-pep-selective-poetry-sound-basic.wav | Rain drifts past the station gate. ／ We wait for a train running late. |
| english-pep-selective-poetry-sound-transfer.wav | Keep the note by the door. ／ Keep the cup on the floor. ／ Keep the light till the sea is clear. |
| english-pep-selective-poetry-contest-basic.wav | Contest readers may choose any topic. Each person can submit one poem. The voice recording must be under sixty seconds. |
| english-pep-selective-poetry-contest-transfer.wav | The organiser received Kai’s poem, but the reading file did not open. He may replace the audio before Friday. ／ The written entry does not need to be sent again. |
| english-pep-selective-poetry-peer-feedback-basic.wav | I can picture the empty platform clearly. I am less sure who is waiting there. ／ I can add one clue about the speaker in the final line. |
| english-pep-selective-poetry-peer-feedback-transfer.wav | Your final pause helped me notice the repeated word. I thought it meant that someone had returned. ／ I meant that the speaker was still waiting. Can you show where you heard a return? |
| english-pep-selective-fiction-audio-basic.wav | In this fictional library a door records spoken names, but it cannot see who says them. ／ A visitor borrowed the name of a character who was already upstairs. |
| english-pep-selective-fiction-audio-transfer.wav | The invented public notice shows a message only until the hall clock strikes five. It keeps no copy. ／ Rin arrives after five and asks a friend who was there earlier. |
| english-pep-selective-robots-topic-basic.wav | So far we have discussed how the robot counts boxes. Before we change topics, can you say whether the count includes the empty ones? ／ It does. Now we can move to where the count is stored. |
| english-pep-selective-robots-topic-transfer.wav | Can we return to the access question? We agreed to show the total on the board. ／ Yes, but the names stay in the team file. We can discuss how to update the public total next. |
| english-pep-selective-place-evidence-basic.wav | The old station survives in the photograph taken in nineteen thirty. We also have visitor figures for the current museum. ／ The visitors’ log tells us how often the site is used now. |
| english-pep-selective-place-evidence-transfer.wav | The guide proposes the lake because it is popular in summer. The science teacher suggests the old bridge because students can see three stages of restoration there. ／ The group’s brief asks for a place that shows dated changes. |
| english-pep-selective-sea-recordings-basic.wav | The log starts at North Point on Monday. Surveying began at the second site on Tuesday. The chart uses the same name for an older landing place farther east. |
| english-pep-selective-sea-recordings-transfer.wav | The speaker sorts sightings by what was actually observed. One boat recorded only surface activity. The second boat recorded sound at three stations after midnight. |
| english-pep-selective-sea-media-claims-basic.wav | First, here is what our boat recorded at one site. We will then compare another quarter of the bay. ／ Comments about the whole coast are for a later report. |
| english-pep-selective-sea-media-claims-transfer.wav | A recent shoreline report confirmed more litter on one beach after the fair. A reader claimed every beach was affected. The next survey will use matched sampling periods across three beaches. |
| english-pep-selective-volunteers-match-basic.wav | The centre needs two ushers on Saturday mornings. New volunteers can learn the ticket system, but every usher must attend a briefing at eight. |
| english-pep-selective-volunteers-match-transfer.wav | The neighbourhood asked for a print guide in two languages. We can produce fifty copies on Friday. The second language still needs a checker. ／ The community centre can provide a reviewer on Thursday. |
| english-pep-selective-career-audio-basic.wav | The course includes work with local groups. An interview is required. Previous design work is welcome, and the first software module is for beginners. |
| english-pep-selective-career-audio-transfer.wav | I have helped at a library for six months. This course values checking records and communication; its Monday placement is compulsory. ／ I am free on Mondays, but I have not used their recording system. |
| english-pep-selective-work-stress-basic.wav | The briefing is on Wednesday, not Monday. The room stays the same. |
| english-pep-selective-work-stress-transfer.wav | We need the application form by noon. The reference can arrive on Friday as planned. |
| english-pep-selective-career-references-basic.wav | The careers leaflet says a short interview is required. My friend says her interview was online. ／ I have not yet asked whether mine will be online too. |
| english-pep-selective-career-references-transfer.wav | The tutor told us the workshop was likely to move. The programme page still lists room twelve on Friday. ／ I would like to take the course if the day stays the same. |

## 译林版初中英语七年级诊断录音

以下 78 段为 Knowhow 独立撰写的听辨脚本。使用 Piper 1.8.0 和英语 LJSpeech medium 合成，输出单声道、22,050 Hz、16 位 PCM。全角斜线标出额外停顿。[音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 台词 |
| --- | --- |
| english-yilin7-animals-audio-basic.wav | A cat's whiskers help it sense nearby objects in low light. Its ears help it locate small sounds. |
| english-yilin7-animals-audio-transfer.wav | Some bats make calls when they fly. The returning sound helps them find where nearby objects are. |
| english-yilin7-camp-audio-basic.wav | If you see a nest, stay behind the bird screen. Take notes there. Do not walk up to the tree. |
| english-yilin7-camp-audio-transfer.wav | If you find a young bird on the ground, step back. Tell a member of staff where you saw it. Please do not touch it or give it food. |
| english-yilin7-clothes-audio-basic.wav | The white shirt is thin and lets air through. The green jacket can keep off light rain. |
| english-yilin7-clothes-audio-transfer.wav | Both scarves look blue. The one for cold days is made of wool. On warmer days, visitors can try the lighter cotton scarf. |
| english-yilin7-club-audio-basic.wav | The instrument club was on Tuesday at four. This week it moves to Thursday. The time is still four. |
| english-yilin7-club-audio-transfer.wav | Photography starts at half past three on Monday. Badminton starts at three on Wednesday. The art room opens at half past four on Wednesday. |
| english-yilin7-clusters-basic.wav | Plate. Plate. Plate. |
| english-yilin7-clusters-transfer.wav | Seat. Sweet. Street. |
| english-yilin7-diary-audio-basic.wav | A tree had fallen across the old path, so we took the path by the stream instead. |
| english-yilin7-diary-audio-transfer.wav | After the talk we first walked to the old railway station. We tried the local food later, after lunch. |
| english-yilin7-diphthongs-basic.wav | Pie. Sigh. Sow the seeds. Say. |
| english-yilin7-diphthongs-transfer.wav | High, weigh. ／ Day, shy, toe. |
| english-yilin7-ed-ending-basic.wav | Helped. Called. Wanted. |
| english-yilin7-ed-ending-transfer.wav | Group one: washed, laughed. ／ Group two: moved, played. |
| english-yilin7-fable-audio-basic.wav | One bird found a place under the roof. She called the second bird over, and they both stayed dry. |
| english-yilin7-fable-audio-transfer.wav | Two mice shared a small cake. Each went home with some. ／ Two mice fought over a biscuit beside a ditch. It fell in before either could eat. |
| english-yilin7-fantasy-audio-basic.wav | In the story, the wooden door can open once after the bell rings. A child waits near the door and starts counting the sounds. |
| english-yilin7-fantasy-audio-transfer.wav | The little boat can point the way home. ／ Its arrow only lights up when someone stands on the boat. A strong wind can put the light out. |
| english-yilin7-fest-audio-basic.wav | Before our spring dinner, my aunt and I bake bread together. ／ In our home, we make dumplings together for the Spring Festival. |
| english-yilin7-fest-audio-transfer.wav | At our family meal, Grandpa tells a story about his childhood. ／ At our festival meal, each person reads a short story from a small book. |
| english-yilin7-folk-audio-basic.wav | This kite has a bamboo frame covered with paper. Silk thread holds the pieces together. |
| english-yilin7-folk-audio-transfer.wav | The thick card is for a greeting. The window design uses thin paper, so some light can go through it. |
| english-yilin7-food-choice-audio-basic.wav | I like snacks that are soft and not very sweet. ／ I prefer sweet and crisp snacks. |
| english-yilin7-food-choice-audio-transfer.wav | I was going to take some fruit, but I feel cold now. Could I have something warm and smooth? |
| english-yilin7-fricatives-basic.wav | Group one: thank, thin. ／ Group two: then, those. ／ Group three: sink, sail. |
| english-yilin7-fricatives-transfer.wav | Sack, shack, sock. |
| english-yilin7-groups-basic.wav | When the moon rises, ／ the door opens. |
| english-yilin7-groups-transfer.wav | If the lamp is on, ／ use the small door. ／ If it is off, ／ wait outside. |
| english-yilin7-habit-audio-basic.wav | On school days, I ride my bike when it is dry. If it rains, I take the bus. I usually walk on Saturday. |
| english-yilin7-habit-audio-transfer.wav | May here. I went for a walk after dinner last night. ／ Ben speaking. I usually go with May, but last night I stayed upstairs to finish my homework. |
| english-yilin7-help-audio-basic.wav | I have the tools I need, but I cannot carry the table upstairs by myself. |
| english-yilin7-help-audio-transfer.wav | I will bring the snacks. ／ We have the plates as well. We just need someone to set out the chairs before ten. |
| english-yilin7-home-audio-basic.wav | Our home is on a hill. We share a kitchen with my aunt. ／ Our flat is beside a small canal, and we have a small kitchen of our own. |
| english-yilin7-home-audio-transfer.wav | The bakery faces the main road. Walk past it. Our flat has an entrance behind the bakery, next to the courtyard. |
| english-yilin7-intonation-basic.wav | The hill bus may run on Friday, but I am not sure. ／ On Friday? |
| english-yilin7-intonation-transfer.wav | What time do we leave? ／ We leave at six. |
| english-yilin7-lamp-audio-basic.wav | Today's lantern-making activity will take place in the hall inside the library. There is nothing on the outside steps in this weather. |
| english-yilin7-lamp-audio-transfer.wav | The garden story talk has moved indoors. The lake walk is cancelled. The lantern display stays on the covered walkway. |
| english-yilin7-land-audio-basic.wav | The forest edge walk begins at nine and stays on dry paths. The stream valley trail at two may be slippery after the rain. |
| english-yilin7-land-audio-transfer.wav | On the east shore our morning guide will show a map of the lake edge. On the west shore we will listen for night sounds without a map. |
| english-yilin7-letter-groups-basic.wav | Hood. Pool. Moon. |
| english-yilin7-letter-groups-transfer.wav | Food. ／ Group one: stood, took. ／ Group two: spoon, broom. |
| english-yilin7-library-audio-basic.wav | The reading room needs to stay quiet. Today, Grade Seven can discuss its project quietly in the meeting room. |
| english-yilin7-library-audio-transfer.wav | The printer upstairs is being fixed today. Please use the printer next to the main desk on the first floor. |
| english-yilin7-linking-basic.wav | Pick it up and put your pen back. |
| english-yilin7-linking-transfer.wav | Move it near the door. |
| english-yilin7-long-vowels-basic.wav | Group one: cave, wave. ／ Group two: hope, rope. |
| english-yilin7-long-vowels-transfer.wav | Dive, drive. ／ Bride, bread, broad. |
| english-yilin7-meet-audio-basic.wav | I am Ivy. I like running, and I want to learn to draw. ／ I am Eli. I can draw maps, and I want to join the running club. |
| english-yilin7-meet-audio-transfer.wav | Niko can edit short videos and wants to learn to record sound. Faye can record sound and wants to learn to edit videos. |
| english-yilin7-money-audio-basic.wav | We received six yuan today. The other ten yuan is due tomorrow. |
| english-yilin7-money-audio-transfer.wav | I have twenty yuan now. I promised to pay back twelve yuan on Friday. I may get five more yuan at the weekend. |
| english-yilin7-neighbour-audio-basic.wav | My neighbour lives in Room Four, on the eleventh floor. |
| english-yilin7-neighbour-audio-transfer.wav | Please go to the annex, not the main building. We are in Room Three on the thirteenth floor. |
| english-yilin7-rhyme-basic.wav | Sleep. House. Deep. Head. |
| english-yilin7-rhyme-transfer.wav | My small dog waits beside the gate. ／ Late. Last. Gone. |
| english-yilin7-river-audio-basic.wav | Our observation point is on the east bank of the river. We are not near its source or the sea here. |
| english-yilin7-river-audio-transfer.wav | The smaller river runs from west to east. It joins the main river just south of the village. |
| english-yilin7-sentence-stress-basic.wav | I thought Jin was bringing the red kite at noon. ／ The blue kite, please. Jin is bringing the blue one at noon. |
| english-yilin7-sentence-stress-transfer.wav | Is the paper horse going on table three? ／ Table two. The paper horse goes on table two. |
| english-yilin7-shop-audio-basic.wav | You can try the small grey raincoat or the larger blue one. ／ I will take the larger blue raincoat, please. |
| english-yilin7-shop-audio-transfer.wav | I thought you wanted a scarf today. ／ Not now. I will take the waterproof shoes for the muddy path. |
| english-yilin7-short-vowels-basic.wav | Lip, tip. |
| english-yilin7-short-vowels-transfer.wav | Group one: hop, hot. ／ Group two: hut, hum. |
| english-yilin7-stops-basic.wav | Bay, pay, bake. |
| english-yilin7-stops-transfer.wav | Map, man, mat. |
| english-yilin7-syllables-basic.wav | Garden. Garden. |
| english-yilin7-syllables-transfer.wav | Small. Neighbourhood. Brown. |
| english-yilin7-tour-audio-basic.wav | The main courtyard covers one thousand three hundred and five square metres. |
| english-yilin7-tour-audio-transfer.wav | The tower is eighteen metres tall. The yard around it covers one thousand and eighty square metres. |
| english-yilin7-trip-audio-basic.wav | We still leave at eight. Meet inside the school gate this time. Do not wait at the bus stop. |
| english-yilin7-trip-audio-transfer.wav | The park is too wet. Group A will draw a map before lunch. After lunch, the group will interview a gardener at the glasshouse. |
| english-yilin7-w-v-basic.wav | West. Vest. Wet. |
| english-yilin7-w-v-transfer.wav | Wet vest. ／ White vest. ／ Warm jacket. |
| english-yilin7-word-stress-basic.wav | Cinema. Cinema. |
| english-yilin7-word-stress-transfer.wav | Family. Engineer. Animal. |

## 译林版初中英语八年级诊断录音

以下 46 段录音取自 Knowhow 原创脚本，使用 Piper 1.8.0 与 LJSpeech medium 音色合成。音频为单声道、22,050 Hz、16 位 PCM。全角斜线标注额外的停顿。两段 read 听辨专门核对了原形 /riːd/ 和过去式、过去分词 /red/ 的语音，脚本保留单词的正确拼写。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 台词 |
| --- | --- |
| english-yilin8-alert-audio-basic.wav | The meeting in the east hall moves to the west hall. This change does not affect other school events. |
| english-yilin8-alert-audio-transfer.wav | At one, the hall entrance and the east passage were closed. ／ Update at two: the hall entrance is open again, but the east passage stays closed. We will update you at three. |
| english-yilin8-animal-audio-basic.wav | Watch the water bird. It uses its long bill to probe for food in shallow water. |
| english-yilin8-animal-audio-transfer.wav | The birds look for food among the plants along the bank. We have not measured how many of them visit each day. |
| english-yilin8-biography-audio-basic.wav | Five years ago, Ari tested radio messages with a school model club. Last year, Ari joined a simulated mission. |
| english-yilin8-biography-audio-transfer.wav | Lee kept the timetable. Sol checked the audio. The team carried out these jobs in a training-room simulation. |
| english-yilin8-change-audio-basic.wav | The notice puts the opening of the new ferry stop in twenty fifteen. Our guest says the first cycle path opened in twenty twenty. |
| english-yilin8-change-audio-transfer.wav | The shopkeeper says she now sees more shops along her street. ／ The transport card gives June as the date the bus service began. It does not say what caused the other changes. |
| english-yilin8-charity-audio-basic.wav | We have enough books for this Saturday. We still need one person at the entrance to explain how to borrow and return them. |
| english-yilin8-charity-audio-transfer.wav | Our first group packed twenty kits. We have not asked the families for feedback. At nine we need one volunteer to check the labels. |
| english-yilin8-diy-audio-basic.wav | First flatten the paper. Then mark the middle with a pencil. Add colour last. |
| english-yilin8-diy-audio-transfer.wav | The mark spread on the wet sheet. Replace it with a dry sheet before you try the stamp again. |
| english-yilin8-donation-audio-basic.wav | First label the boxes. Then use the list and take them to the hall for checking. |
| english-yilin8-donation-audio-transfer.wav | We drafted the notice, but wait until the receiving group confirms the date. After that we'll send it to the school office. |
| english-yilin8-ecosystem-audio-basic.wav | In this wetland, water plants make sheltered spaces. Small fish often move between their stems to hide. |
| english-yilin8-ecosystem-audio-transfer.wav | We saw fish using spaces among plants at two places along the edge. The survey did not visit the middle of the wetland. |
| english-yilin8-farewell-audio-basic.wav | The farewell party moves from Friday to Thursday. Band practice next Friday stays the same. |
| english-yilin8-farewell-audio-transfer.wav | We're meeting in the hall at five. Mei will bring the snacks. ／ We've changed the room to the reading room. The time and Mei's jobs stay the same. |
| english-yilin8-flood-audio-basic.wav | Buses are not stopping at the riverside stop today. They are still serving the west station. |
| english-yilin8-flood-audio-transfer.wav | The west station is open this afternoon. We will confirm tomorrow morning when the riverside stop can reopen. |
| english-yilin8-friends-audio-basic.wav | Shall we practise in this noisy room now? ／ I can't hear you well here. I would like to practise tomorrow if we can use the quiet room. |
| english-yilin8-friends-audio-transfer.wav | I worry that I don't know the rules. ／ You can watch one round, and I'll explain what we do. ／ All right. I'll watch first. |
| english-yilin8-green-audio-basic.wav | Two shops on East Street started testing a new return box. Other shops have not joined the trial. |
| english-yilin8-green-audio-transfer.wav | The volunteers recorded the number of containers returned. They still need the earlier figures before they can report a change in plastic use. |
| english-yilin8-learner-audio-basic.wav | I understand most of the advice in our class. When I read new sentences aloud, I often miss the final sound of a word. |
| english-yilin8-learner-audio-transfer.wav | My partner followed the written map easily. But when I gave directions aloud, he couldn't tell where to turn. |
| english-yilin8-manners-audio-basic.wav | We're having dinner on Saturday. I'm glad you can come. Ask me when you get here whether we are ready to start eating. |
| english-yilin8-manners-audio-transfer.wav | In our home we leave our shoes at the door. ／ At my uncle's house, visitors can keep their shoes on. You can check with your host. |
| english-yilin8-noise-audio-basic.wav | Our team kept noise records in one school hall. We measured before class and at lunchtime. We'll compare those two times. |
| english-yilin8-noise-audio-transfer.wav | These readings come from one corridor. We need to measure there at a similar time again before reporting a change near the sign. |
| english-yilin8-online-audio-basic.wav | The museum opened in two thousand and eight. The first online tour appeared in twenty twenty-four. |
| english-yilin8-online-audio-transfer.wav | The online tour covers the permanent collection. For the special exhibition this week, check the museum's latest event page. |
| english-yilin8-read-verb-audio-basic.wav | Could you read the note now? ／ I read the note yesterday. |
| english-yilin8-read-verb-audio-transfer.wav | I read the first page last night. ／ I can read the second one today. ／ I've read the ending already. |
| english-yilin8-readers-audio-basic.wav | Maps for Walkers has step-by-step drawings that show how to sketch a short route. A Door at Night is a story about two friends who find a hidden courtyard. |
| english-yilin8-readers-audio-transfer.wav | This guide is thirty pages long. It explains how to identify trees. If you want a story with fewer than twenty pages, choose the other book. |
| english-yilin8-school-audio-basic.wav | Welcome to our school. I'm your host teacher today. I'll take you to lunch and then show you the rooms for your activities. |
| english-yilin8-school-audio-transfer.wav | Yun here. I usually get a hot meal at the school canteen. ／ Taylor speaking. I bring my own lunch and eat near the playground. |
| english-yilin8-travel-audio-basic.wav | I can only travel in the morning and I need a route without stairs. ／ The garden tour is in the morning and has a level path. The tower tour is also in the morning but has stairs. The riverside tour leaves in the afternoon. |
| english-yilin8-travel-audio-transfer.wav | We still plan to take the boat in the morning. If the service stops because of rain, we'll visit the indoor exhibition then instead. |
| english-yilin8-volunteer-audio-basic.wav | I prepared eight route cards. Two visitors told me they were easier to follow than the old ones. |
| english-yilin8-volunteer-audio-transfer.wav | Our group finished ten copies. We haven't interviewed the visitors who used the other group's materials yet. |
| english-yilin8-weather-audio-basic.wav | The coast should stay dry on Friday. Hilltown may get rain late in the day. |
| english-yilin8-weather-audio-transfer.wav | There may be fog by the river on Sunday morning. The forecast does not confirm conditions at the other venues yet. |
| english-yilin8-world-record-audio-basic.wav | The top of this mountain is fourteen hundred metres above sea level. It is only four hundred metres above the bottom of the valley. |
| english-yilin8-world-record-audio-transfer.wav | The display gives the elevation of both peaks above sea level. It also says how high the second peak is above a nearby lake. |

## 译林版初中英语九年级上册诊断音频

以下 28 段为 Knowhow 原创听辨材料。语音由 Piper 1.8.0 和 LJSpeech medium 合成。音型由本项目以四个固定音高独立生成，70 与 126 BPM 两个版本仅改变节拍间隔，使用相同音高顺序。音频为单声道、22,050 Hz、16 位 PCM。表中斜线标出额外停顿。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 台词与独立音型 |
| --- | --- |
| english-yilin9-upper-art-audio-basic.wav | The label says a local workshop made the frame in nineteen ninety-two. I think the waves in the picture look cold. I like the left side best. |
| english-yilin9-upper-art-audio-transfer.wav | Two blue lines cross the lower part of the picture. One visitor suggested that the lines might show a river. The guide did not give a statement from the artist. |
| english-yilin9-upper-brush-tools-audio-basic.wav | The inkstick makes ink when rubbed with water on the inkstone. The paper is where we write. |
| english-yilin9-upper-brush-tools-audio-transfer.wav | The dark stick provides the ink. We dip the end of the brush in that ink before making a mark on the paper. |
| english-yilin9-upper-concert-audio-basic.wav | The string performance starts at four. I said West Hall earlier. Sorry, it is in the East Hall. The time stays at four. |
| english-yilin9-upper-concert-audio-transfer.wav | The choir will perform as planned. ／ A correction about the quiet seats. They are now by the entrance instead of in the back row. |
| english-yilin9-upper-film-audio-basic.wav | Please sign up by Thursday. Sorry, I mean Friday. The sign-up desk closes at five then. |
| english-yilin9-upper-film-audio-transfer.wav | The screening is at two on Tuesday in the gym. ／ Let me correct the room. The small cinema, please. The day and time have stayed the same. |
| english-yilin9-upper-film-genre-audio-basic.wav | Our first film uses interviews and actual footage to explain a real neighbourhood. It is a documentary. The other is an animated story about an invented city. |
| english-yilin9-upper-film-genre-audio-transfer.wav | The first is a comedy, with imaginary characters and a light story. The second uses wildlife footage to explain how animals move in winter. |
| english-yilin9-upper-genre-audio-basic.wav | Item one is a diary: a student dated what happened each day. Item two has dialogue and instructions for actors on the stage. It is a short play. Item three is a wordlist. |
| english-yilin9-upper-genre-audio-transfer.wav | This short story follows two friends who find a missing map. The reference list only gives publication dates. The report at the end gives school marks. |
| english-yilin9-upper-instrument-audio-basic.wav | You pluck the strings of this instrument with your fingers. On the other instrument, you blow into a tube to make a sound. |
| english-yilin9-upper-instrument-audio-transfer.wav | We strike this one gently with a small mallet. The next instrument is different. We press its keys to play a note. |
| english-yilin9-upper-literature-audio-basic.wav | Jo needs the note in the old display cabinet. It is locked. Her friend has just found one small key in an envelope marked cabinet. |
| english-yilin9-upper-literature-audio-transfer.wav | There are two cabinets now. The key in the envelope belongs to the old one. The cabinet beside the bookshelf arrived only last week. |
| english-yilin9-upper-meaning-audio-basic.wav | I think a small useful action can matter over time. Each week our team checks the sign by the window so neighbours can find the library return box. |
| english-yilin9-upper-meaning-audio-transfer.wav | I wasn't sure the new sign would help. Today several visitors followed it without asking. That's one useful check. Let's see what happens on other days. |
| english-yilin9-upper-motif-audio-basic.wav | Version A. ／ 〈70 BPM 原创音型〉 ／ Version B. ／ 〈126 BPM 原创音型〉 |
| english-yilin9-upper-motif-audio-transfer.wav | Version A. ／ 〈126 BPM 原创音型〉 ／ Version B. ／ 〈70 BPM 原创音型〉 |
| english-yilin9-upper-person-audio-basic.wav | I enjoy making maps. I haven't led a visit yet. I could draw the route card. Would you lead the group this time? |
| english-yilin9-upper-person-audio-transfer.wav | I can finish the route map by Wednesday. ／ I might answer visitors' questions, but I haven't checked whether I'm free on Thursday. |
| english-yilin9-upper-plant-audio-basic.wav | The small animals find shelter beside the hedge. The branches give them cover when the open ground is windy. |
| english-yilin9-upper-plant-audio-transfer.wav | The teacher called the plant hardy. It stayed alive in the cold corner where several other plants in the test did not survive. |
| english-yilin9-upper-role-audio-basic.wav | The model fell because a support rod cracked. Her partner offered a stronger rod and the team signed up for a second test tomorrow. |
| english-yilin9-upper-role-audio-transfer.wav | Two judges noticed that one result appeared twice. The head judge told both teams to wait while she checks the original score sheet before deciding whether to repeat the event. |
| english-yilin9-upper-teen-audio-basic.wav | I have practice and three assignments on the same evening. ／ Would you show your actual timetable to your tutor? Start by checking which tasks are really due tomorrow. |
| english-yilin9-upper-teen-audio-transfer.wav | Please write down what happened today. ／ Would it help to move our meeting? ／ Maybe. I'll check with the teacher before we tell the rest of the group. |

## 外研版初中英语七年级上册诊断录音

听力材料由 Knowhow 独立编写，通过 Piper 1.8.0 合成。六个单元的情境听力使用 LJSpeech medium，元音对照使用 Piper 的 Cori medium 英式音色。Cori 音色基于 Cori Samuel 的 LibriVox 录音和 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0），作者为 E. Bakhturina、V. Lavrukhin、B. Ginsburg、Y. Zhang。输出均为单声道、22,050 Hz、16 位 PCM。 [LJSpeech 音色](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD) · [Cori 音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 音频 | 原创台词 |
| --- | --- |
| english-fltrp7-hear-a-school-problem-and-a-matching-plan-basic.wav | My timetable is on the wall at home, so I forget which books to bring. Tonight I will put a copy inside my school bag. |
| english-fltrp7-hear-a-school-problem-and-a-matching-plan-transfer.wav | I wanted to ask about homework at lunch, but my teacher is away then. I'll write down my question and ask after the last lesson. |
| english-fltrp7-hear-amount-and-permission-in-a-plant-task-basic.wav | Could we take five pots for our group? You may take three pots. The other two belong to the next class. |
| english-fltrp7-hear-amount-and-permission-in-a-plant-task-transfer.wav | There are twelve open flowers, but only four pots have a green label. May we move them to the window? Yes, but move only the four labelled pots. |
| english-fltrp7-hear-cause-and-effect-in-a-hobby-story-basic.wav | Mia moved to another table because the lamp above her seat was broken. At the new table she could see the marks on her clay bowl. |
| english-fltrp7-hear-cause-and-effect-in-a-hobby-story-transfer.wav | Our outdoor practice had to stop when it started to rain. The library lent us its meeting room, so we could finish the new song indoors. |
| english-fltrp7-hear-diphthong-slides-in-short-words-basic.wav | We marked the soil, the tray and the light. |
| english-fltrp7-hear-diphthong-slides-in-short-words-transfer.wav | Please bring a tray for the seed pots. |
| english-fltrp7-hear-examples-and-a-softened-family-request-basic.wav | We can all make evenings quieter. For example, could you close the kitchen door when I'm on my music call? |
| english-fltrp7-hear-examples-and-a-softened-family-request-transfer.wav | I have a class at five, so I may miss the start of dinner. Would it be all right to start a little later this Thursday? |
| english-fltrp7-hear-fact-and-opinion-in-a-festival-plan-basic.wav | The fair opens at ten. I think the paper stars are the prettiest part. Shall we reuse them next year? |
| english-fltrp7-hear-fact-and-opinion-in-a-festival-plan-transfer.wav | Last year we bought forty paper cups. I think using our own cups would be better. What do you think? |
| english-fltrp7-hear-long-short-and-unstressed-high-front-vowels-basic.wav | Put it in the green bin. |
| english-fltrp7-hear-long-short-and-unstressed-high-front-vowels-transfer.wav | The new label says Tilly. |
| english-fltrp7-hear-start-back-and-bed-vowels-basic.wav | Pack lunch. Check in. Park here. |
| english-fltrp7-hear-start-back-and-bed-vowels-transfer.wav | Take the red card, please. |
| english-fltrp7-hear-stressed-nurse-and-unstressed-schwa-basic.wav | Bird. About. Turn. |
| english-fltrp7-hear-stressed-nurse-and-unstressed-schwa-transfer.wav | The nurse moved closer to the injured bird's box. Listen again: nurse, closer, box. |
| english-fltrp7-hear-the-thought-and-lot-vowels-basic.wav | Ball. Box. Pot. |
| english-fltrp7-hear-the-thought-and-lot-vowels-transfer.wav | The clock is broken. Please bring a spare one before the show. |
| english-fltrp7-hear-vowels-in-pool-pull-and-pup-basic.wav | Can you bring me a cup? |
| english-fltrp7-hear-vowels-in-pool-pull-and-pup-transfer.wav | Put your token on the word with the same vowel as push. The words are boot, wood and luck. |
| english-fltrp7-prepare-and-hear-an-animal-worker-sequence-basic.wav | At the bell the dog searches the field. When it finds a hidden glove, it barks once. Then a trainer comes over and picks up the glove. |
| english-fltrp7-prepare-and-hear-an-animal-worker-sequence-transfer.wav | The guide dog team has a route and two volunteers. We don't know if the north gate will be open tomorrow. Can someone check with the visitor centre? |

## 外研版初中英语七年级下册诊断录音

脚本由 Knowhow 独立编写。听力用 Piper 1.8.0 和 LJSpeech medium 美式音色合成，音标对照用 Cori medium 英式音色。第二单元的 near、pure 采用教材对照音标，用发音合成参数明确区分。Cori 训练数据包括 Cori Samuel 的 LibriVox 录音及 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0，E. Bakhturina、V. Lavrukhin、B. Ginsburg、Y. Zhang）。录音格式为单声道、22,050 Hz、16 位 PCM。 [LJSpeech 音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD) · [Cori 音色及数据集](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/)

| 音频 | 原创脚本 |
| --- | --- |
| english-fltrp7-lower-hear-a-correction-and-update-a-meal-plan-basic.wav | We planned to bring cakes and one box of apples. I don't think two cakes are needed. Let's bring one cake and keep the box of apples on the list. |
| english-fltrp7-lower-hear-a-correction-and-update-a-meal-plan-transfer.wav | The note says all drinks come with added sugar. That's not right. The orange drink does, but the water is plain. Keep the same price line for both. |
| english-fltrp7-lower-hear-a-hobby-to-work-path-and-check-a-detail-basic.wav | I started by drawing signs for my family. Then I joined an evening design group and learnt to make clear labels. Last month the community centre asked me to make a poster. |
| english-fltrp7-lower-hear-a-hobby-to-work-path-and-check-a-detail-transfer.wav | I'm a trainee cook. I started from baking bread at home. Every week I practise one new recipe at the centre, but I haven't told you when I go there. |
| english-fltrp7-lower-hear-a-nature-description-and-interrupt-for-clarification-basic.wav | The North Pond is deeper. At noon the South Pond is warmer because it is in direct sun. That doesn't mean it is deeper. |
| english-fltrp7-lower-hear-a-nature-description-and-interrupt-for-clarification-transfer.wav | Today this waterfall looks higher than the small one in the forest. The two photos were taken on different days, and I'm not sure where the cameras stood. |
| english-fltrp7-lower-hear-a-reasoned-way-to-respond-to-a-setback-basic.wav | We were upset when the playground show was cancelled. The notice says strong wind made the outdoor stands unsafe. The reading room is free, so we can show our work there. |
| english-fltrp7-lower-hear-a-reasoned-way-to-respond-to-a-setback-transfer.wav | I thought nobody saw my club poster. Then I checked the form. Some pupils wanted to join but couldn't come on Tuesday. I'll ask if Thursday is better before I print a new poster. |
| english-fltrp7-lower-hear-a-sports-goal-and-a-supportive-reply-basic.wav | I can swim one length on my own, but I can't keep my breathing regular. I'll practise breathing with the coach before I try a second length. |
| english-fltrp7-lower-hear-a-sports-goal-and-a-supportive-reply-transfer.wav | I want to play in the small match, but I still get confused when I have to pass quickly. Could we practise short passes together before the match? |
| english-fltrp7-lower-hear-a-vlog-detail-and-distinguish-it-from-a-plan-basic.wav | I took the morning bus to the old bridge and walked across it. I haven't been to the hilltop yet. I may go there tomorrow if the path reopens. |
| english-fltrp7-lower-hear-a-vlog-detail-and-distinguish-it-from-a-plan-transfer.wav | The town museum opened as planned. To my surprise, it also has a map of the island. I still don't know whether the Sunday ferry will run, so I'll check the timetable. |
| english-fltrp7-lower-hear-goat-and-mouth-diphthongs-basic.wav | Coat. Cloud. Town. |
| english-fltrp7-lower-hear-goat-and-mouth-diphthongs-transfer.wav | Follow the brown sign to the quiet room. |
| english-fltrp7-lower-hear-k-g-and-f-v-in-short-words-basic.wav | Bring your coat to the yard. |
| english-fltrp7-lower-hear-k-g-and-f-v-in-short-words-transfer.wav | Bring a leaf for the display, but leave the branch outdoors. |
| english-fltrp7-lower-hear-near-square-and-cure-vowels-basic.wav | Near. Chair. Pure. |
| english-fltrp7-lower-hear-near-square-and-cure-vowels-transfer.wav | Take the spare card from the top shelf. |
| english-fltrp7-lower-hear-p-b-and-t-d-in-short-words-basic.wav | Take the blue cup. |
| english-fltrp7-lower-hear-p-b-and-t-d-in-short-words-transfer.wav | Tie the label to the bag. Keep its original colour. |
| english-fltrp7-lower-hear-s-z-and-th-contrasts-basic.wav | Sick. Thick. This. |
| english-fltrp7-lower-hear-s-z-and-th-contrasts-transfer.wav | The park closes at six. |
| english-fltrp7-lower-hear-sh-zh-and-ch-j-contrasts-basic.wav | Mission. Vision. Kitchen. |
| english-fltrp7-lower-hear-sh-zh-and-ch-j-contrasts-transfer.wav | Choose the jar next to the two chairs. |

## 外研版初中英语八年级上册诊断录音

Knowhow 独立编写下列 24 段脚本，使用 Piper 1.8.0 和 LJSpeech medium 美式音色合成。输出为单声道、22,050 Hz、16 位 PCM WAV。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音原文 |
| --- | --- |
| `english-fltrp8-upper-book-basic.wav` | Today on the library show we have The Bridge at Dawn, an adventure novel. Leon is the main character. His aunt shows him a map, but Leon must decide how to get the lost bicycle home. |
| `english-fltrp8-upper-book-transfer.wav` | In my view Nora shows real courage. I don't mean that she is never afraid. At the station, she admitted that she'd sent the team to the wrong gate. Then the others could help her find a better route. |
| `english-fltrp8-upper-support-basic.wav` | Noah, could you read the guide to the class? Well... I know it, but the room gets so loud. I'm worried they won't hear me clearly. |
| `english-fltrp8-upper-support-transfer.wav` | You look a little worried about the rehearsal. Yes... Here I can't hear myself when everyone is singing. It's easier in a quieter place. I just don't want to go there on my own. |
| `english-fltrp8-upper-invento-basic.wav` | Have you ever put a cup down on a wet counter and watched it slide? Today I'll show what made the first pad slippery, and how a new design helped it stay in place. |
| `english-fltrp8-upper-invento-transfer.wav` | Our first cart rolled down the ramp when we let go. We kept the same ramp for the next test and added a friction pad. This time, the cart stopped before the chalk line. |
| `english-fltrp8-upper-attitude-basic.wav` | I used to think my tablet was useful all day. Then I found myself checking every new message while reading. Now I turn the screen off for half an hour to get through my book. |
| `english-fltrp8-upper-attitude-transfer.wav` | At first, I thought we ought to put the tablets away all afternoon. After the map activity I changed my mind. I'll support using them for maps, if everyone turns reminders off when the group reads. |
| `english-fltrp8-upper-rulesound-basic.wav` | Welcome to Today's Question. The path behind the theatre is normally closed. What about an emergency? Should an authorised helper ever use it? Our guests are a theatre manager and the person who writes the safety plan. |
| `english-fltrp8-upper-rulesound-transfer.wav` | The regular rule should stay, says Rani. A visitor in a hurry still has to take the usual route. In an emergency, staff named in the safety plan can take the planned alternative route. |
| `english-fltrp8-upper-hazard-basic.wav` | Welcome to the river centre. The first display is a river-level graph with times marked on it. Nearby, photographs show where the water reached. The last room explains how the town shared information with families. |
| `english-fltrp8-upper-hazard-transfer.wav` | This chart comes from the big storm three years ago. It tells you what happened then. For which routes are available now, please check today's official notice at the information desk. |
| `english-fltrp8-upper-phon1-basic.wav` | Team. Teen. Ting. |
| `english-fltrp8-upper-phon1-transfer.wav` | Team. Tin. Ring. |
| `english-fltrp8-upper-phon2-basic.wav` | Old. Hold. Owed. |
| `english-fltrp8-upper-phon2-transfer.wav` | The door marked hall is closed. |
| `english-fltrp8-upper-phon3-basic.wav` | Load. Road. |
| `english-fltrp8-upper-phon3-transfer.wav` | Lift the lid, then read the label. |
| `english-fltrp8-upper-phon4-basic.wav` | Wet. Yet. |
| `english-fltrp8-upper-phon4-transfer.wav` | Put the yellow tag on the west door. |
| `english-fltrp8-upper-phon5-basic.wav` | Black. Plant. Clean. |
| `english-fltrp8-upper-phon5-transfer.wav` | Check the flag, the glass, and the slide. |
| `english-fltrp8-upper-phon6-basic.wav` | Brush. Fresh. |
| `english-fltrp8-upper-phon6-transfer.wav` | Bring the card to the front desk. |

## 外研版初中英语八年级下册诊断录音

以下录音为 Knowhow 独立编写的脚本，使用 Piper 1.8.0 与 LJSpeech medium 音色生成。文件为单声道 22,050 Hz、16 位 PCM WAV。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音原文 |
| --- | --- |
| `english-fltrp8-lower-preview-basic.wav` | Who keeps the library van on time? Next week we'll meet the people who study maps and coordinate its stops. We'll hear what they do before the van sets off and what happens when a route changes. |
| `english-fltrp8-lower-preview-transfer.wav` | Who looks after the night buses while most people sleep? On Thursday you'll hear from two mechanics. They explain the checks they finish before the first morning bus leaves the yard. |
| `english-fltrp8-lower-interview-basic.wav` | I take care of the information signs around the market. When a sign breaks, I have to check whether the labels are still easy to read. This week there were five signs on my list. |
| `english-fltrp8-lower-interview-transfer.wav` | Most readers ordered a book on their phones and picked it up near home. That system went well for many of them. We still have some readers who cannot come to the collection point, especially when a book is too bulky for them to carry. |
| `english-fltrp8-lower-phon1-basic.wav` | Skip. Smile. |
| `english-fltrp8-lower-phon1-transfer.wav` | Spell the word, then stand near the board. |
| `english-fltrp8-lower-peer-basic.wav` | Vik said, I already promised to go to art club today. The group wants me to edit until closing time. I want to say I can't, but I'm worried they won't think I'm part of the team anymore. |
| `english-fltrp8-lower-peer-transfer.wav` | I have to leave at five, even though my friends want me to stay late and do the labels. I could come in tomorrow morning to work on the files instead. What should I say to them? |
| `english-fltrp8-lower-phon2-basic.wav` | Street. Spring. Screen. |
| `english-fltrp8-lower-phon2-transfer.wav` | Go straight to the table. Spread the paper. Reuse the scrap. |
| `english-fltrp8-lower-camp-notes-basic.wav` | Our camping team found one lamp missing. We have checked the packing list, but the spare supplies haven't arrived at the tent. The team leader will ask the guide if the spare lamp has arrived at the office. |
| `english-fltrp8-lower-camp-notes-transfer.wav` | The guide says there are two rain covers available for our group. If we need more, we should ask the office before we borrow any covers from the nearby group. |
| `english-fltrp8-lower-phon3-basic.wav` | Quite. Kite. Kit. |
| `english-fltrp8-lower-phon3-transfer.wav` | It's a quiet crossing about a quarter of a mile from here. |
| `english-fltrp8-lower-animal-news-basic.wav` | The animal centre needs help at its welcome desk this Saturday. Volunteers can sort adoption forms by type. Staff members will care for the animals and confirm adoptions. |
| `english-fltrp8-lower-animal-news-transfer.wav` | Can I help at the centre this weekend? Please send us the times you are free. When we confirm a time, you can help at the welcome table. Staff will take care of the animal rooms. |
| `english-fltrp8-lower-phon4-basic.wav` | Red bag. |
| `english-fltrp8-lower-phon4-transfer.wav` | Please bring me a black coat. |
| `english-fltrp8-lower-nature-listen-basic.wav` | At half past ten, our thermometer showed eighteen degrees in the surface water. I think this is my favourite place in the whole valley. |
| `english-fltrp8-lower-nature-listen-transfer.wav` | That morning our notebook shows that the west pool was warmer than the east pool. Our guide thinks the west pool is the most interesting in the area. |
| `english-fltrp8-lower-phon5-basic.wav` | Here is a record of our visit. We record the sound of the wind here every morning. |
| `english-fltrp8-lower-phon5-transfer.wav` | You need a permit to enter this room. They permit visitors from nine o’clock. |
| `english-fltrp8-lower-power-question-basic.wav` | Why does the same panel sometimes give less power? Watch what happens when a cloud moves over the sun. The meter goes down. It rises when the sunlight returns. |
| `english-fltrp8-lower-power-question-transfer.wav` | What has the team tested with this small solar panel? In bright sunlight, it ran a small light. Next time, the team wants to test whether the light could stay on after sunset with another device. |
| `english-fltrp8-lower-phon6-basic.wav` | Greenhouse. Countryside. |
| `english-fltrp8-lower-phon6-transfer.wav` | The seedlings grow in a greenhouse. The keeper lives in the green house next to it. |

## 外研版初中英语九年级上册诊断录音

脚本为 Knowhow 独立编写。通过 Piper 1.8.0 和 LJSpeech medium 音色合成，输出为单声道 22,050 Hz、16 位 PCM WAV。语音训练的音标按题中要求设置连读、弱读和对比位置。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音原文 |
| --- | --- |
| `english-fltrp9-upper-news-invent-basic.wav` | Why did the entrance get wet whenever it rained? Students followed the trail of water to dripping umbrellas. Their test strip caught drops and sent them into a tray. |
| `english-fltrp9-upper-news-invent-transfer.wav` | The hall has four boxes for different materials. Relying on colour alone caused mistakes in the evening. The team added raised shapes to the labels so people could feel which box they needed. |
| `english-fltrp9-upper-trial-listen-basic.wav` | One umbrella worked in today's trial. We haven't yet tried three at the same time. Tomorrow we'll check that the tray stays in place with all three. |
| `english-fltrp9-upper-trial-listen-transfer.wav` | Hi, this is the label team. Our new label worked at lunch. We still need to try it when the room is darker. Please keep the same boxes for the second test. |
| `english-fltrp9-upper-phon1-basic.wav` | Mira fixed the gate at lunchtime. The next group tested it after school. |
| `english-fltrp9-upper-phon1-transfer.wav` | Nora tested the signs at the hall. She left the notes by the door. |
| `english-fltrp9-upper-money-call-basic.wav` | Last year we bought books for the school. This time we are planning a reading relay. Come and register for the relay at the front desk. |
| `english-fltrp9-upper-money-call-transfer.wav` | Our book repair event goes ahead this weekend. Before we begin, we need a signed pledge from each team. Team leaders, please turn in your forms by Thursday. |
| `english-fltrp9-upper-money-details-basic.wav` | You can include minutes you read outside school. There's no fee for taking part. Send us one report per group by Friday. |
| `english-fltrp9-upper-money-details-transfer.wav` | The final count is for books you actually repaired. Please include anything you fixed at home. Don't list books that you only planned to repair. |
| `english-fltrp9-upper-phon2-basic.wav` | Will the class visit on Thursday? The class visit is on Friday, not Thursday. |
| `english-fltrp9-upper-phon2-transfer.wav` | I heard Tom saved ten yuan. Nina saved ten yuan, not Tom. |
| `english-fltrp9-upper-moai-listen-basic.wav` | We're looking towards a platform with a row of stone statues. The island has more than one such site. How people moved each statue is still discussed. |
| `english-fltrp9-upper-moai-listen-transfer.wav` | Here is the stone beside a drawing made during the survey. Both show two shallow grooves. They cannot tell us the exact date when someone moved it. |
| `english-fltrp9-upper-moai-doubt-basic.wav` | A rope might have helped. Our small model did move with a rope, but that result alone cannot settle what happened on the island long ago. |
| `english-fltrp9-upper-moai-doubt-transfer.wav` | Keep the model's result in the display. It did move on the short path. Please mention that we still need evidence from real paths and the original objects. |
| `english-fltrp9-upper-phon3-basic.wav` | Please pick up the envelope on your way out. |
| `english-fltrp9-upper-phon3-transfer.wav` | Keep it open while the next group enters. |
| `english-fltrp9-upper-hero-attitude-basic.wav` | I admire the driver's care. She checked that everyone was clear of the bus before moving it. The age of the bus is not the point. |
| `english-fltrp9-upper-hero-attitude-transfer.wav` | Her calm response impressed me. But I'd like to see the written records before I say exactly when each part happened. |
| `english-fltrp9-upper-pilot-compare-basic.wav` | In the first report the bus stopped near a field. In the second it stopped at a station yard. All passengers left safely after each bus came to a stop. |
| `english-fltrp9-upper-pilot-compare-transfer.wav` | At eight ten, the team reported a strange noise. At eight twenty-two the service stopped. Inspectors have not yet found the cause. |
| `english-fltrp9-upper-phon4-basic.wav` | We can go on with the plan when you're ready. |
| `english-fltrp9-upper-phon4-transfer.wav` | You'll see it on the noticeboard as soon as you come through the door. |
| `english-fltrp9-upper-forest-reasons-basic.wav` | We compared covered and open ground after the same shower. The ground stayed moist longer under the trees in that check. We did not test the growth of every plant. |
| `english-fltrp9-upper-forest-reasons-transfer.wav` | The second path stayed firmer after rain. Roots may have helped, but we don't yet know. Let's record another wet week before choosing one cause. |
| `english-fltrp9-upper-forest-process-basic.wav` | We mark possible changes on a map. A field team visits those places to check what actually changed. The marks are a starting point for their work. |
| `english-fltrp9-upper-forest-process-transfer.wav` | When someone uploads a new image, compare its date with the field notes. Only after that check do we update the report. |
| `english-fltrp9-upper-phon5-basic.wav` | They used a map from the library. |
| `english-fltrp9-upper-phon5-transfer.wav` | We need a box to keep the cards dry. |
| `english-fltrp9-upper-upcycle-definition-basic.wav` | Upcycling means using something old for a new purpose. For example, you can cut old cardboard to make dividers for a drawer. |
| `english-fltrp9-upper-upcycle-definition-transfer.wav` | On Friday we will turn old things into useful objects. Bring a stiff folder you no longer use. We can fold it to make a stand for a book. |
| `english-fltrp9-upper-upcycle-compare-basic.wav` | We already have a paper box, and it's easier to cut. Let's start with that. We might still use the glass jar for a different project. |
| `english-fltrp9-upper-upcycle-compare-transfer.wav` | The old box has a weak base. If we get a stronger one, try it with a small stack before we choose it for all the books. |
| `english-fltrp9-upper-phon6-basic.wav` | Did you say beside the table? Under the table. Put the bag under, not beside it. |
| `english-fltrp9-upper-phon6-transfer.wav` | Leave the clean lids beside the box? In the box, please. Put the clean lids in the box. |


## 外研版五四学制九年级英语全一册录音

以下 12 段英文脚本由 Knowhow 独立编写。使用 Piper 1.8.0 与公有领域 LJSpeech medium 音色离线合成，输出单声道、22,050 Hz、16 位 PCM WAV。语调、重音、节奏及连读题复用已核对的录音。 [LJSpeech 音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 台词 |
| --- | --- |
| `english-fltrp54-g9-invent-basic.wav` | Our test on a smooth desk was simple. The holder kept eight of ten cards in place. We haven't used it outdoors yet. |
| `english-fltrp54-g9-invent-transfer.wav` | The second holder kept all ten cards in place on a dry shelf. We need a holder for an outdoor notice. We haven't used this one in the rain. |
| `english-fltrp54-g9-objects-basic.wav` | Here are the clues for our mystery tool. It records a voice message, but it must be plugged into a socket. |
| `english-fltrp54-g9-objects-transfer.wav` | This is a manual writing tool. First, turn the small wheel to roll in the paper. Then press the keys to put words on the page. |
| `english-fltrp54-g9-stress-basic.wav` | I've got three tasks, and two are due this afternoon. One of those two will take only five minutes. I don't know where to begin. |
| `english-fltrp54-g9-stress-transfer.wav` | My book review is due today. I also wanted to practise my talk. I have half an hour before my ride arrives. |
| `english-fltrp54-g9-surfer-basic.wav` | Mae wanted to improve her balance. This week, she completed two balance drills without stepping down. She hasn't entered a race yet. |
| `english-fltrp54-g9-surfer-transfer.wav` | One group practised for twenty minutes. The other group trained for forty minutes. We counted falls at the end of each session. |
| `english-fltrp54-g9-trip-basic.wav` | We can take a coach straight to the lake, or go by train and change twice. This time we need to avoid changes with the heavy bags. |
| `english-fltrp54-g9-trip-transfer.wav` | The new bus should get in at four. Please call the host when you arrive at the station, before walking to the house. |
| `english-fltrp54-g9-virtual-basic.wav` | The virtual tour shows a model with two gates. I think it's the most beautiful part of the town. |
| `english-fltrp54-g9-virtual-transfer.wav` | The viewing bridge is twelve metres long. In my opinion, it is much more exciting than the visitor centre. |

## 外研版五四学制六年级英语下册诊断音频

以下 26 段录音取自 Knowhow 原创脚本，使用 Piper 1.8.0 和 LJSpeech medium 合成，格式为单声道、22,050 Hz、16 位 PCM。两段 can 用词音控制呈现问句的弱读、肯定短答的重读。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创台词 |
| --- | --- |
| `english-fltrp54-g6-lower-fashion-interview-basic.wav` | I usually wear trainers. Today I'm in boots because it rained. |
| `english-fltrp54-g6-lower-fashion-interview-transfer.wav` | We're trying on hats now. Tomorrow we'll take photos outside. |
| `english-fltrp54-g6-lower-th-basic.wav` | Thick. This. Tick. |
| `english-fltrp54-g6-lower-th-transfer.wav` | Those. Thought. Them. Theme. |
| `english-fltrp54-g6-lower-sport-listen-basic.wav` | She had never finished a race before. Last Saturday she finished her first race without stopping. |
| `english-fltrp54-g6-lower-sport-listen-transfer.wav` | He made four of six passes in the first trial and five of six in the second. |
| `english-fltrp54-g6-lower-e-a-basic.wav` | Bed. Bad. Bat. |
| `english-fltrp54-g6-lower-e-a-transfer.wav` | Put a red mat beside the door. |
| `english-fltrp54-g6-lower-animal-listen-basic.wav` | On Monday the keeper whistled, and this parrot moved to the blue perch. This was the first observation. |
| `english-fltrp54-g6-lower-animal-listen-transfer.wav` | We rang the new bell five times. This bird moved in two of the five trials. |
| `english-fltrp54-g6-lower-ed-basic.wav` | Visited. Walked. Opened. |
| `english-fltrp54-g6-lower-ed-transfer.wav` | Helped. Asked. Moved. Cleaned. Needed. Landed. |
| `english-fltrp54-g6-lower-past-day-listen-basic.wav` | We visited the sports hall in the morning. In the afternoon we went to the lake. |
| `english-fltrp54-g6-lower-past-day-listen-transfer.wav` | The club left in the morning. They arrived at the station at four. |
| `english-fltrp54-g6-lower-discovery-basic.wav` | I opened the little box and found a ticket with a date on it. |
| `english-fltrp54-g6-lower-discovery-transfer.wav` | I remember finding an old photograph in that hall. I can't remember exactly which day it was. |
| `english-fltrp54-g6-lower-can-basic.wav` | Can you bring a map? Yes, I can. |
| `english-fltrp54-g6-lower-can-transfer.wav` | Can you bring the map? Yes, I can. I can bring it after class. |
| `english-fltrp54-g6-lower-holiday-listen-basic.wav` | We have booked the morning train for Saturday. |
| `english-fltrp54-g6-lower-holiday-listen-transfer.wav` | The museum show is full in the afternoon. We've decided to take the afternoon river walk instead. |
| `english-fltrp54-g6-lower-contraction-basic.wav` | We're ready to go. We are leaving at ten. |
| `english-fltrp54-g6-lower-contraction-transfer.wav` | They're going to meet us at the gate. |
| `english-fltrp54-g6-lower-event-basic.wav` | I'm free Thursday and Friday at four. Sam can't come on Thursday. He's free at four on Friday. |
| `english-fltrp54-g6-lower-event-transfer.wav` | The room is free at five. We need half an hour and we must finish before six. |
| `english-fltrp54-g6-lower-review-listen-basic.wav` | In the morning we went to the river and took photos of birds. After lunch we played a ball game near the station. |
| `english-fltrp54-g6-lower-review-listen-transfer.wav` | We planned to visit the beach that morning, but it was very windy. We stayed at the guesthouse and went to the market after lunch. |

## 外研版五四学制六年级英语上册诊断音频

以下 30 段录音由 Knowhow 独立编写，使用 Piper 1.8.0 和 LJSpeech medium 合成。输出为单声道、22,050 Hz、16 位 PCM。字母 A–Z 听辨复用已有配音。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创台词 |
| --- | --- |
| `english-fltrp54-g6-upper-school-talk-basic.wav` | Is this the music block? I have a music lesson, but I can't find the room. The music room is next to the library. |
| `english-fltrp54-g6-upper-school-talk-transfer.wav` | Please give the form to Ms Lee at the school office before lunch. Room four is closed all morning. |
| `english-fltrp54-g6-upper-first-chat-basic.wav` | Hello, I'm Joseph. Please call me Jo. Jo? Yes, that's right. |
| `english-fltrp54-g6-upper-first-chat-transfer.wav` | Hello, I'm Cai. Please call me Kai. |
| `english-fltrp54-g6-upper-twins-basic.wav` | The twins both have dark hair. I wear green glasses, but my brother doesn't wear glasses. |
| `english-fltrp54-g6-upper-twins-transfer.wav` | Ivy uses glasses for reading. Noor never wears glasses when she reads. |
| `english-fltrp54-g6-upper-h-sound-basic.wav` | Hand. And. Eight. |
| `english-fltrp54-g6-upper-h-sound-transfer.wav` | Home. Hour. Hill. Ill. |
| `english-fltrp54-g6-upper-family-story-basic.wav` | I couldn't find my paintbrush. My brothers helped me check the art box, and we found it there. |
| `english-fltrp54-g6-upper-family-story-transfer.wav` | Mia looked under the shelf. Her aunt held the light for her, and Mia found the missing pencil. |
| `english-fltrp54-g6-upper-routine-listen-basic.wav` | On Wednesdays I go to the drawing club. I go running on Tuesdays. I only play tennis at weekends. |
| `english-fltrp54-g6-upper-routine-listen-transfer.wav` | I'm busy until half past four on Thursday. After that, you can come and ask me about the survey. |
| `english-fltrp54-g6-upper-s-sound-basic.wav` | Cups. Pens. Boxes. |
| `english-fltrp54-g6-upper-s-sound-transfer.wav` | Looks. Stops. Plays. Reads. Washes. Teaches. |
| `english-fltrp54-g6-upper-interview-basic.wav` | How do you travel to school every day? I usually cycle there with my brother. |
| `english-fltrp54-g6-upper-interview-transfer.wav` | I cycle to school, and my brother usually leaves at the same time as me. |
| `english-fltrp54-g6-upper-book-radio-basic.wav` | The book club meets on Tuesday this month. We start at four ten in the library. |
| `english-fltrp54-g6-upper-book-radio-transfer.wav` | There is a change for the book club today. Room six is busy. Please use the library. We still start at four o'clock. |
| `english-fltrp54-g6-upper-ee-i-basic.wav` | Peel. Pill. Pole. |
| `english-fltrp54-g6-upper-ee-i-transfer.wav` | First, please sit here. The lost umbrella is under the seat. |
| `english-fltrp54-g6-upper-help-basic.wav` | I need to take this box to the art room, but I can't carry it and hold the door at the same time. |
| `english-fltrp54-g6-upper-help-transfer.wav` | I can see the hall, but I can't read the number of the door from here. I think our class has to use door three. |
| `english-fltrp54-g6-upper-food-quiz-basic.wav` | The blue packet lists oats and raisins. The green packet lists rice and salt, and it does not list oats. |
| `english-fltrp54-g6-upper-food-quiz-transfer.wav` | The milk drink contains milk and cocoa. The lemon drink lists water and lemon. The label says it contains no milk. |
| `english-fltrp54-g6-upper-stress-basic.wav` | Lemon. |
| `english-fltrp54-g6-upper-stress-transfer.wav` | Melon. Today. |
| `english-fltrp54-g6-upper-order-basic.wav` | Can I have a large mango juice? Sorry, we haven't got mango today. Then a small apple juice, please. |
| `english-fltrp54-g6-upper-order-transfer.wav` | I'd like two sandwiches and a grape juice. Sorry, all the grape juice is gone. I'll still have the two sandwiches, and one bottle of water, please. |
| `english-fltrp54-g6-upper-review-schedule-basic.wav` | I can come at four or five on Friday. Wei can't come at four. Let's meet on Friday at five, then. |
| `english-fltrp54-g6-upper-review-schedule-transfer.wav` | The art group usually meets on Wednesday. This week it will meet on Thursday in room seven instead. |

## 外研版五四学制七年级英语上册诊断音频

以下录音为 Knowhow 独立编写的练习，使用 Piper 1.8.0 与 LJSpeech medium 合成，格式为单声道、22,050 Hz、16 位 PCM。have to 的 /f/ 用音素参数控制。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创台词 |
| --- | --- |
| `english-fltrp54-g7-upper-chores-basic.wav` | On Fridays I clear the table after dinner. My brother washes the dishes. |
| `english-fltrp54-g7-upper-chores-transfer.wav` | Lin usually does the laundry on Sunday. I'm Pat. I'll do the laundry this weekend, and Lin will vacuum on Saturday. |
| `english-fltrp54-g7-upper-contract-basic.wav` | I'll bring the tickets. |
| `english-fltrp54-g7-upper-contract-transfer.wav` | She'll open the side door. We will wait in the hall. |
| `english-fltrp54-g7-upper-diph-basic.wav` | Mine. Main. Kind. |
| `english-fltrp54-g7-upper-diph-transfer.wav` | Our group missed the first cue because we arrived late. |
| `english-fltrp54-g7-upper-have-basic.wav` | We have to leave soon. We have a spare key. |
| `english-fltrp54-g7-upper-have-transfer.wav` | You have to take a coat. That's fine. I have got a coat in my bag. |
| `english-fltrp54-g7-upper-interview-basic.wav` | I first visited the old tram stop. Later, at the town museum, I saw a tram ticket that someone bought a hundred years ago. |
| `english-fltrp54-g7-upper-interview-transfer.wav` | At the bridge, we saw a date cut into the stone. In the visitor centre, we read a letter about the bridge, but the letter on display was only a copy. |
| `english-fltrp54-g7-upper-jobs-basic.wav` | I repair bikes at a small workshop. The best part is seeing someone ride to work again after I fix a problem. |
| `english-fltrp54-g7-upper-jobs-transfer.wav` | I am Joy. The market pays me to weigh vegetables on Saturdays. I am Max. I do not have a paid job right now. I sort donated books at the community centre. |
| `english-fltrp54-g7-upper-pasttalk-basic.wav` | When I was nineteen, I cycled to the factory every day. |
| `english-fltrp54-g7-upper-pasttalk-transfer.wav` | I walked to school in forty minutes as a child. These days my grandson takes the bus to the same school. |
| `english-fltrp54-g7-upper-radio-basic.wav` | Next on Radio Cedar, we talk to two street musicians about where they practise. Listen on Thursday at seven thirty in the evening. |
| `english-fltrp54-g7-upper-radio-transfer.wav` | A quick change to our listings. The puppet-making programme was due on Monday. It will be on Tuesday at six fifteen instead. We're still meeting the same puppet maker. |
| `english-fltrp54-g7-upper-schwa-basic.wav` | Sofa. So far. |
| `english-fltrp54-g7-upper-schwa-transfer.wav` | I saw a panda. I went to the park. |
| `english-fltrp54-g7-upper-storylisten-basic.wav` | A gust took the paper lantern from Nia's hand. It fell below the steps. Nia ran down to fetch it. |
| `english-fltrp54-g7-upper-storylisten-transfer.wav` | Omar lost his key on the way home. Then he noticed a flash near the flower bed. A crow picked it up, but it was only a bottle cap. |

## 外研版五四学制七年级英语下册诊断音频

这 22 段练习由 Knowhow 独立编写，使用 Piper 1.8.0 与 LJSpeech medium 合成。录音均为单声道 22,050 Hz、16 位 PCM。词音对照按实际合成的音素核对。 两段 used to／use to 采用音素控制示范自然连读。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创台词 |
| --- | --- |
| `english-fltrp54-g7-lower-ch-basic.wav` | Chair. Chorus. Machine. |
| `english-fltrp54-g7-lower-ch-transfer.wav` | Choose. Chef. School. |
| `english-fltrp54-g7-lower-letter-i-basic.wav` | Kit. Kite. Bit. |
| `english-fltrp54-g7-lower-letter-i-transfer.wav` | Lift. Time. Sit. |
| `english-fltrp54-g7-lower-listen-note-basic.wav` | Sam noticed two new pupils looking for the library. She drew them a simple map. She doesn't know whether other pupils saw it. |
| `english-fltrp54-g7-lower-listen-note-transfer.wav` | We put out new English shelf cards every week. Two readers later told us it was easier to find a book. We didn't ask everyone. |
| `english-fltrp54-g7-lower-restaurant-audio-basic.wav` | Our trial breakfast menu is available on Saturday only. I think the apple porridge sounds nicer, but I haven't tasted it. |
| `english-fltrp54-g7-lower-restaurant-audio-transfer.wav` | We have now installed two seats with step-free access. We may need more, but we will count how often these two are used first. |
| `english-fltrp54-g7-lower-review-listen-basic.wav` | Jia timed two routes from the bus stop. Omar brought a map. The group will compare the results on Friday. |
| `english-fltrp54-g7-lower-review-listen-transfer.wav` | Mei used to walk to school. She began taking the bus to arrive on time after rehearsals moved earlier. |
| `english-fltrp54-g7-lower-safety-interview-basic.wav` | Tell me when it started, Robin. My ankle started to hurt after practice this afternoon. I haven't had it checked yet. |
| `english-fltrp54-g7-lower-safety-interview-transfer.wav` | Dara said she felt dizzy during the game. The coach asked everyone to pause. Later he said he had spoken to the event first aider. We do not know the cause yet. |
| `english-fltrp54-g7-lower-school-call-basic.wav` | Hello, this is Lin. Could we meet our new classmate on Tuesday morning? I have a lesson then. Let’s make it just after lunch on Tuesday, at the library door. All right. |
| `english-fltrp54-g7-lower-school-call-transfer.wav` | Lee, the tour has moved from Wednesday to Thursday, still at four. You don’t need to find a map. Amy has one and will bring it. Can you tell the new student? |
| `english-fltrp54-g7-lower-sh-basic.wav` | Ship. Sip. Chip. |
| `english-fltrp54-g7-lower-sh-transfer.wav` | Wash. Watch. Dish. |
| `english-fltrp54-g7-lower-transport-opinion-basic.wav` | The trial bus travelled two kilometres on Saturday. In my view, a smaller bus would be better for quiet streets. |
| `english-fltrp54-g7-lower-transport-opinion-transfer.wav` | There have been two cycle trials this month. I think we should mark the narrow lanes before the next one. We haven't done that yet. |
| `english-fltrp54-g7-lower-u-vowels-basic.wav` | Pull. Pool. |
| `english-fltrp54-g7-lower-u-vowels-transfer.wav` | Put. Cut. Foot. |
| `english-fltrp54-g7-lower-used-to-sound-basic.wav` | I used to read by the window. Now I read in the study. |
| `english-fltrp54-g7-lower-used-to-sound-transfer.wav` | Did you use to ride a bike to school? |

## 外研版五四学制八年级英语上册诊断音频

以下台词由 Knowhow 独立编写，使用 Piper 1.8.0 与 LJSpeech medium 生成单声道 22,050 Hz、16 位 PCM。have 的强弱读用音素参数控制。列举及选择题用 Praat 调整几个关键词的音高，并对合成波形逐项复测升降方向。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创台词 |
| --- | --- |
| `english-fltrp54-g8-upper-audition-basic.wav` | At first I thought my lines were too hard. Ms Lee asked me to slow down and try again. This time the words sounded clearer to me. I haven't heard who got a part yet. |
| `english-fltrp54-g8-upper-audition-transfer.wav` | I planned to speak from the back, says Jo. Let's have you stand at the front so the audience can hear. Okay. Have we chosen a music cue yet? No, we need to check it tomorrow. |
| `english-fltrp54-g8-upper-cluster-basic.wav` | Still. Spill. Street. |
| `english-fltrp54-g8-upper-cluster-transfer.wav` | Step. Stripe. Space. |
| `english-fltrp54-g8-upper-ea-basic.wav` | Head. Break. Seat. |
| `english-fltrp54-g8-upper-ea-transfer.wav` | Clean. Steak. Heavy. |
| `english-fltrp54-g8-upper-food-radio-basic.wav` | Our technician is in the studio. What did the trial show? We made six portions from one model, but we haven't tried a larger batch. |
| `english-fltrp54-g8-upper-food-radio-transfer.wav` | I think we'll see more versions soon, says the host. Our engineer joins us now. So far we've tested one model and kept three samples. We haven't tried another model. |
| `english-fltrp54-g8-upper-have-sound-basic.wav` | Have you arrived yet? Yes, I have. |
| `english-fltrp54-g8-upper-have-sound-transfer.wav` | Have you read the note? Yes, we have. |
| `english-fltrp54-g8-upper-health-interview-basic.wav` | I walked to school on Monday and Wednesday. I took the bus on the other days. I might try cycling next week. |
| `english-fltrp54-g8-upper-health-interview-transfer.wav` | I joined the lunch walk twice last week. I keep missing the start time on days when our class finishes late. Next week I plan to write down when the walk starts. |
| `english-fltrp54-g8-upper-intonation-basic.wav` | Tea or juice? |
| `english-fltrp54-g8-upper-intonation-transfer.wav` | Card, glue, and tape. |
| `english-fltrp54-g8-upper-polyglot-basic.wav` | Mina has been helping at the weekend market. She greets visitors in Italian there. She thought about trying it at a concert, but that event hasn't happened yet. |
| `english-fltrp54-g8-upper-polyglot-transfer.wav` | Lee has made two short recordings of his new language at home. Next he hopes to give a live talk. He doesn't know the date yet. |
| `english-fltrp54-g8-upper-predict-basic.wav` | We're planning the winter music afternoon. We know where it will be: the community centre. We haven't agreed on a date yet, and we'll tell you later whether booking is needed. |
| `english-fltrp54-g8-upper-predict-transfer.wav` | The opening has moved from the old hall to the library. Please book for the workshop only. We don't know the ticket price yet. |
| `english-fltrp54-g8-upper-review-listen-basic.wav` | Our little theatre opened again on Saturday after repairs. The town held a celebration to mark its reopening. I had used the theatre for years before it closed. |
| `english-fltrp54-g8-upper-review-listen-transfer.wav` | I've lived near the square for ten years, but I never joined the local celebration before. This year my sister explained that it thanks the people who look after the old garden. So I decided to go. |
| `english-fltrp54-g8-upper-u-basic.wav` | Sun. Push. Unit. |
| `english-fltrp54-g8-upper-u-transfer.wav` | Use. Luck. Full. |

## 沪教版五四学制英语八年级下册诊断音频

以下 14 段录音为 Knowhow 独立编写的脚本，使用 Piper 1.9.0 和 LJSpeech medium 音色离线合成，输出单声道、22,050 Hz、16 位 PCM WAV。 [音色来源](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 完整录音脚本 |
| --- | --- |
| `english-shanghai54-g8-lower-art-views-basic.wav` | Ira's comment: I chose the prints. The repeated lines looked slightly different each time. Tess's comment: I stayed for the dance. Small changes in the dancers' steps caught my eye. |
| `english-shanghai54-g8-lower-art-views-transfer.wav` | Nora's comment: The lights helped me see the tiny marks on the models. I still had trouble reading the notice by the door. Omar's comment: I missed the opening because my bus was late. |
| `english-shanghai54-g8-lower-shop-hear-basic.wav` | You're asking about the window seats for tonight's talk. Regular tickets are twelve yuan each. If you show a student card, your ticket is eight yuan. |
| `english-shanghai54-g8-lower-shop-hear-transfer.wav` | The clerk said, your folder is in today's sale. The canvas bag isn't part of it, so that still costs the marked price. |
| `english-shanghai54-g8-lower-hazard-hear-basic.wav` | The museum photo shows the old station after a flood in nineteen eighty. This afternoon's notice is different. The east path is closed today. The next notice will be at three o'clock. |
| `english-shanghai54-g8-lower-hazard-hear-transfer.wav` | At one p.m., the local notice closed the north door. Another check is due at two. The south hall can still be reached from the courtyard; it remains open. |
| `english-shanghai54-g8-lower-friend-support-basic.wav` | I don't mind speaking if someone can steady my board. It's big, and when it slips, I forget the first line. |
| `english-shanghai54-g8-lower-friend-support-transfer.wav` | I had a disagreement at lunch. I don't want to discuss it in the group. I just need to settle down before deciding whether to talk. |
| `english-shanghai54-g8-lower-invent-hear-basic.wav` | Our posters got wet when water splashed onto the display. We added a clear cover. The posters stayed dry when we tested it this morning. |
| `english-shanghai54-g8-lower-invent-hear-transfer.wav` | The old handle felt too thin when I carried the box. I tried a wider handle along a flat path. The box was easier to carry there. I haven't tried the new handle on the stairs. |
| `english-shanghai54-g8-lower-fashion-hear-basic.wav` | Look at the coat in this case. It has two deep pockets. A family member remembers tools in those pockets. The display doesn't say who designed the coat. |
| `english-shanghai54-g8-lower-fashion-hear-transfer.wav` | The nineteen sixties photo shows the grounds staff wearing tall boots. It was taken outside after heavy rain. Our records do not say what the pupils wore that day. |
| `english-shanghai54-g8-lower-sound-same-basic.wav` | We left the new paint by the door. |
| `english-shanghai54-g8-lower-sound-same-transfer.wav` | Their coats are there, near the blue sign. |

### 八年级下册语音附录

6 段新录音以 Knowhow 独立编写的脚本通过 Piper 1.9.0 和 Cori medium 英式音色合成，为 22,050 Hz、16 位单声道 PCM WAV。核实语调的两遍使用同一段发音，调整最后有声段的音高并逐段核对升降。意群题在两个完整语块之间保留停顿。同音词题由上下文确定词义和拼写。Cori 音色源自 Cori Samuel 的 LibriVox 录音，属于 Bakhturina、Lavrukhin、Ginsburg 和 Zhang 的 NVIDIA Hi-Fi TTS 数据集。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 配音文本 |
| --- | --- |
| `english-shanghai54-g8-lower-appendix-sound-s-check-basic.wav` | You're ready. ／ You're ready? |
| `english-shanghai54-g8-lower-appendix-sound-s-check-transfer.wav` | The key is here? ／ The key is here. |
| `english-shanghai54-g8-lower-appendix-sound-s-pause-basic.wav` | After the noon rehearsal ／ leave the folder with Nina. |
| `english-shanghai54-g8-lower-appendix-sound-s-pause-transfer.wav` | If the side gate is closed ／ use the main path. |
| `english-shanghai54-g8-lower-appendix-sound-s-homophones-basic.wav` | I need to buy some flour to make bread. |
| `english-shanghai54-g8-lower-appendix-sound-s-homophones-transfer.wav` | Make a round hole in the board for the rope. |

## 沪教版五四学制英语九年级上册诊断音频

以下 16 段录音采用 Knowhow 独立编写的脚本，使用 Piper 1.9.0 与 LJSpeech medium 音色离线合成，输出为单声道、22,050 Hz、16 位 PCM WAV。重音、弱读、同化和失去爆破的听辨题沿用已核验录音。 [音色来源](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 完整录音脚本 |
| --- | --- |
| `english-shanghai54-g9-upper-teen-hear-basic.wav` | In our writing class last month, some students said a short planner made it easier to start a task. We didn't compare grades, and we didn't include other classes. |
| `english-shanghai54-g9-upper-teen-hear-transfer.wav` | Our club heard from twelve pupils. A few preferred shorter planning meetings. I suggest we test the timing with other groups before proposing a school-wide change. |
| `english-shanghai54-g9-upper-teen-appoint-basic.wav` | The adviser asked, Can you meet on Tuesday after school? Imani replied, Thanks for offering. I'm rehearsing until five on Tuesday. Would another day work? |
| `english-shanghai54-g9-upper-teen-appoint-transfer.wav` | The tutor said, I can definitely see you on Friday at four. The pupil replied, That works for me. Could you let me know which room? The tutor said, I'll check the room number tomorrow. |
| `english-shanghai54-g9-upper-teen-support-basic.wav` | I can read the introduction when I'm alone. When several people listen, I get nervous and lose my place. |
| `english-shanghai54-g9-upper-teen-support-transfer.wav` | I would like someone to check the display with me. I'm not ready to explain it in front of all the visitors. |
| `english-shanghai54-g9-upper-job-hear-basic.wav` | I repair display cases at a museum. I enjoy finding practical solutions with different people. The hours change from week to week. |
| `english-shanghai54-g9-upper-job-hear-transfer.wav` | Speaker one: I work in a library, and I like explaining how to find information. Speaker two: I work in a different library. The part I value most is caring for older documents. |
| `english-shanghai54-g9-upper-travel-pack-basic.wav` | We have packed the water bottles and the notebook. We still need a paper map because the phone signal may be weak on the hill. |
| `english-shanghai54-g9-upper-travel-pack-transfer.wav` | We'll use the lockers at the station if they are open. If they are closed, ask our guide where we can store the bags. Keep the train booking as it is. |
| `english-shanghai54-g9-upper-folk-hear-basic.wav` | Welcome to our crafts afternoon. The displays are open to everyone. If you'd like to try weaving, please put your name down at the desk before the next session. |
| `english-shanghai54-g9-upper-folk-hear-transfer.wav` | Anyone can watch the dance from the courtyard. The short lesson has only ten places. Please sign up in the hall if you want to take part in that lesson. |
| `english-shanghai54-g9-upper-build-hear-basic.wav` | The guide points out the original brick arch, still visible from the steps. The room now holds a workshop. One visitor said the arch was her favourite sight. |
| `english-shanghai54-g9-upper-build-hear-transfer.wav` | The current map marks a reading room. An old photo shows a shopfront in the same place. We haven't found a record of the date when the first shop opened. |
| `english-shanghai54-g9-upper-pollution-hear-basic.wav` | This week's school bulletin describes air quality near the east gate. Please come to the community meeting on Thursday to see the traffic observations and ask questions. |
| `english-shanghai54-g9-upper-pollution-hear-transfer.wav` | Last year's city map is on the website. It gives background only. Your school team should note traffic noise at the west gate after three this afternoon and submit the record. |

### 九年级上册语音附录

14 段录音用 Knowhow 独立编写的脚本和 Piper 1.9.0、Cori medium 英式音色合成，输出为单声道、22,050 Hz、16 位 PCM WAV。强弱读、同化和同形词练习按设计显式指定了音素和重读位置，并核对录音的顺序。Cori 音色基于 Cori Samuel 的 LibriVox 录音及 Bakhturina、Lavrukhin、Ginsburg 和 Zhang 的 NVIDIA Hi-Fi TTS 数据集。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 配音文本 |
| --- | --- |
| `english-shanghai54-g9-upper-appendix-sound-s-at-basic.wav` | Meet me at nine. ／ Which desk are you at? |
| `english-shanghai54-g9-upper-appendix-sound-s-at-transfer.wav` | What are you looking at? ／ Look at this mark. |
| `english-shanghai54-g9-upper-appendix-sound-s-to-basic.wav` | I asked her to wait. ／ I didn't want to. |
| `english-shanghai54-g9-upper-appendix-sound-s-to-transfer.wav` | We came to help. ／ They told us to. |
| `english-shanghai54-g9-upper-appendix-sound-s-can-basic.wav` | You can close the case. ／ Yes, we can. |
| `english-shanghai54-g9-upper-appendix-sound-s-can-transfer.wav` | I know we can. ／ We can check the case. |
| `english-shanghai54-g9-upper-appendix-sound-s-fixed-basic.wav` | help ／ helpful |
| `english-shanghai54-g9-upper-appendix-sound-s-fixed-transfer.wav` | draw ／ drawing ／ agree ／ agreement |
| `english-shanghai54-g9-upper-appendix-sound-s-shifts-basic.wav` | employ ／ employee |
| `english-shanghai54-g9-upper-appendix-sound-s-shifts-transfer.wav` | atom ／ atomic |
| `english-shanghai54-g9-upper-appendix-sound-s-assimilation-basic.wav` | Did you see Kai? |
| `english-shanghai54-g9-upper-appendix-sound-s-assimilation-transfer.wav` | Won't you wait a moment? |
| `english-shanghai54-g9-upper-appendix-sound-s-pairs-basic.wav` | a record ／ record a message |
| `english-shanghai54-g9-upper-appendix-sound-s-pairs-transfer.wav` | a present ／ present the results |

## 沪教版五四学制英语八年级上册诊断音频

以下 12 段为 Knowhow 独立编写的新录音，用 Piper 1.9.0 与公有领域 LJSpeech medium 音色合成。输出为单声道、22,050 Hz、16 位 PCM WAV。语音训练复用现有的词重音、连读、不完全爆破和句重音范读。 [音色来源](https://brycebeattie.com/files/tts/)

| 文件 | 完整录音脚本 |
| --- | --- |
| `english-shanghai54-g8-upper-water-audio-basic.wav` | Our chart shows that twenty three per cent of the water we measured this week was used on the playing field. The chart only covers our school. |
| `english-shanghai54-g8-upper-water-audio-transfer.wav` | The garden used forty per cent of one hundred litres on Monday. On Tuesday it used thirty per cent of two hundred litres. Those totals are for the school garden project only. |
| `english-shanghai54-g8-upper-digital-audio-basic.wav` | The small recorder stores sound even when there is no internet. It can only send a copy after it connects to the school network. |
| `english-shanghai54-g8-upper-digital-audio-transfer.wav` | The Blue model can store thirty minutes of audio offline. The Green model needs a connection to record, but can save a much longer session. Our interview will be twenty minutes outside with no connection. |
| `english-shanghai54-g8-upper-curious-audio-basic.wav` | I think a question can help a group notice small changes. Yesterday one pupil asked why the corner was wet. The group looked again and found a drip under the shelf. |
| `english-shanghai54-g8-upper-curious-audio-transfer.wav` | Two groups had the same set of objects. One group wrote questions first and listed more possible uses in this trial. We don't know whether that would happen in every class. |
| `english-shanghai54-g8-upper-past-audio-basic.wav` | In our nineteen eighty photo, the road beside the river was narrow. The twenty twenty three view shows a bus lane in the same stretch. Houses beyond the bridge are outside both pictures. |
| `english-shanghai54-g8-upper-past-audio-transfer.wav` | One visitor remembered shops on the west bank in the nineteen nineties. The archive photo shows the east bank in nineteen ninety five. We'll look for a dated view of the west bank next. |
| `english-shanghai54-g8-upper-team-audio-basic.wav` | We tried the song once as a full group. The drums hid the opening words, so we'll practise the opening without them first. Then the drummer will join in quietly. |
| `english-shanghai54-g8-upper-team-audio-transfer.wav` | Nadia will bring the spare music stand. Before we start, Ben needs to check whether it can hold the large score. If it is too narrow, we will use the table by the piano. |
| `english-shanghai54-g8-upper-future-audio-basic.wav` | The interviewer asks if every home will have an interactive screen. The designer says, I doubt that. Some families may share one at a community centre instead. |
| `english-shanghai54-g8-upper-future-audio-transfer.wav` | I'm interested in the new stage, but only a small group has tried it. If more visitors can use it comfortably, we might add another show. We haven't booked it yet. |

### 八年级上册语音附录

18 段新录音由 Knowhow 独立选词和编写脚本，以 Piper 1.9.0 和 Cori medium 英式音色合成。输出为单声道、22,050 Hz、16 位 PCM WAV。数词、词尾 r 连读及逐字母缩写用显式音素固定目标读法，两个词卡之间留有停顿。Cori 音色基于 Cori Samuel 的 LibriVox 录音及 Bakhturina、Lavrukhin、Ginsburg 和 Zhang 的 NVIDIA Hi-Fi TTS 数据集。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 配音文本 |
| --- | --- |
| `english-shanghai54-g8-upper-appendix-sound-one-basic.wav` | leaf ／ late |
| `english-shanghai54-g8-upper-appendix-sound-one-transfer.wav` | about ／ bright |
| `english-shanghai54-g8-upper-appendix-sound-two-basic.wav` | dinner ／ arrive |
| `english-shanghai54-g8-upper-appendix-sound-two-transfer.wav` | begin ／ letter |
| `english-shanghai54-g8-upper-appendix-sound-three-basic.wav` | holiday ／ tomorrow |
| `english-shanghai54-g8-upper-appendix-sound-three-transfer.wav` | animal ／ computer |
| `english-shanghai54-g8-upper-appendix-sound-numbers-basic.wav` | sixteen ／ sixty |
| `english-shanghai54-g8-upper-appendix-sound-numbers-transfer.wav` | forty ／ fourteen |
| `english-shanghai54-g8-upper-appendix-sound-ese-basic.wav` | Vietnamese ／ Portuguese |
| `english-shanghai54-g8-upper-appendix-sound-ese-transfer.wav` | Japanese ／ Portuguese |
| `english-shanghai54-g8-upper-appendix-sound-tion-basic.wav` | decision ／ solution |
| `english-shanghai54-g8-upper-appendix-sound-tion-transfer.wav` | invitation ／ admission |
| `english-shanghai54-g8-upper-appendix-sound-link-r-basic.wav` | far away ／ far north |
| `english-shanghai54-g8-upper-appendix-sound-link-r-transfer.wav` | more pears ／ more apples |
| `english-shanghai54-g8-upper-appendix-sound-abbrev-basic.wav` | USB ／ RAM |
| `english-shanghai54-g8-upper-appendix-sound-abbrev-transfer.wav` | NASA ／ PDF |
| `english-shanghai54-g8-upper-appendix-sound-contract-basic.wav` | We'll check the door at noon. |
| `english-shanghai54-g8-upper-appendix-sound-contract-transfer.wav` | She'd already sent the forms. |

## 沪教版五四学制英语七年级上册诊断音频

新增脚本由 Knowhow 独立编写，使用 Piper 1.9.0 和 LJSpeech medium 音色合成，格式为单声道、22,050 Hz、16 位 PCM WAV。部分语音栏目沿用已核对的范读。 [音色模型](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 配音文本 |
| --- | --- |
| `english-shanghai54-g7-upper-try-hear-basic.wav` | Ben thought about joining the swimming team, but it meets during his music lesson. He signed up for a street dance trial on Friday instead. |
| `english-shanghai54-g7-upper-try-hear-transfer.wav` | I first chose the photography group, but it asks for a sample before you join. I don't have one yet. The model-making club has a trial for beginners. That's the one I'll try. |
| `english-shanghai54-g7-upper-mind-hear-basic.wav` | Mara missed the same notes each time she played at full speed. She kept the same piece, but started practising only the first two bars at a slower pace. |
| `english-shanghai54-g7-upper-mind-hear-transfer.wav` | Omar tried tracing with a large template, but it kept sliding. He switched to a short ruler so he could mark the first two corners in place before drawing the rest. |
| `english-shanghai54-g7-upper-jobs-hear-basic.wav` | Before the library opens, I walk between the shelves to see if the aisles are clear. Later I put returned books back and check the list of new arrivals. |
| `english-shanghai54-g7-upper-jobs-hear-transfer.wav` | First I recorded the crate number from one label. Another label was partly hidden by tape, so I checked it carefully and recorded the number again. The crate has not left the store. |
| `english-shanghai54-g7-upper-home-hear-basic.wav` | The model lamp lights when a person comes near and the room is dark. It stays off in a bright room, even when someone walks past. |
| `english-shanghai54-g7-upper-home-hear-transfer.wav` | In the demonstration, I moved the card away from the sensor. A small light came on. The window did not open. We still had to open it by hand. |
| `english-shanghai54-g7-upper-film-hear-basic.wav` | Saturday's film, A Letter from the Coast, was listed for room one. The screening is now in room three. It begins at the original time, five past two. |
| `english-shanghai54-g7-upper-film-hear-transfer.wav` | The film Bridge Lights is still showing in the small hall. One correction for the poster. It starts at four twenty, not three forty. Tickets and the film title are unchanged. |
| `english-shanghai54-g7-upper-river-hear-basic.wav` | Two streams meet near the old bridge. East Brook is eighteen kilometres long. West Brook is twelve kilometres long. Both distances were measured from source to mouth. |
| `english-shanghai54-g7-upper-river-hear-transfer.wav` | The lookout is four hundred and eighty metres above sea level. The final part of the footpath climbs ninety metres from the last gate, so the two figures describe different things. |
| `english-shanghai54-g7-upper-river-phon-basic.wav` | Fine. Vine. Fan. |
| `english-shanghai54-g7-upper-river-phon-transfer.wav` | Seal the box. Zip the bag. |

## 沪教版五四学制英语七年级下册诊断音频

以下为 Knowhow 独立编写的练习脚本，通过 Piper 1.9.0 和 LJSpeech medium 音色合成，输出单声道、22,050 Hz、16 位 PCM WAV。音乐导入的两个音例以程序合成原创音列，部分语音题复用已核对的范读。 [音色模型](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 配音文本 |
| --- | --- |
| `english-shanghai54-g7-lower-music-hear-basic.wav` | The school programme begins with a tune called Morning Path. There are two recordings on the card. First you will hear the one played by a single pianist. The choir’s version comes after the news. |
| `english-shanghai54-g7-lower-music-hear-transfer.wav` | Both recordings on our list are called Home Again. One has singers and guitar. The other is played on guitar alone. For the reading break, use the second recording, without the voices. |
| `english-shanghai54-g7-lower-message-hear-basic.wav` | I thought the meeting was outside the east entrance. I said, So we meet by the east door? My partner corrected me. She meant the west door beside the bus stop. I repeated the place and she confirmed it. |
| `english-shanghai54-g7-lower-message-hear-transfer.wav` | I had written that the demonstration finished at two. When I read the schedule back, Alex said that two was the start time. I repeated both times: start at two, finish at half past two. Alex said that was right. |
| `english-shanghai54-g7-lower-help-hear-basic.wav` | A visitor was waiting by the old entrance. Mina told him that the door was closed for painting. She pointed to the reception desk through the open entrance. She did not change the opening hours or sell him a ticket. |
| `english-shanghai54-g7-lower-help-hear-transfer.wav` | A pupil was unsure where to meet her parent after the class visit. I found the teacher at the information desk. The teacher said she would check the arrangement with the parent herself. |
| `english-shanghai54-g7-lower-honesty-hear-basic.wav` | I found two different numbers for our group. I first wanted to replace them with the number I remembered. Instead, I asked the judge if we could compare our sheet with the original record. |
| `english-shanghai54-g7-lower-honesty-hear-transfer.wav` | Ms Lin looked at the original sheet. She confirmed that only the blue team’s entry had been copied incorrectly. I still need to change that entry, then show her the corrected line for another check. |
| `english-shanghai54-g7-lower-wild-hear-basic.wav` | My first view of this animal was from the path by the stream. It was standing between the stones beside the water. I could not see whether it crossed the path after I left. |
| `english-shanghai54-g7-lower-wild-hear-transfer.wav` | At sunrise Lee noted tracks on the wet ground near the northern boundary. He thought an animal had passed during the night. He did not see the animal itself, and no one described it moving in a group. |
| `english-shanghai54-g7-lower-tree-hear-basic.wav` | The park is much bigger than the area in this report. Our survey covered about twenty hectares near the entrance. It was only one part of the park. |
| `english-shanghai54-g7-lower-tree-hear-transfer.wav` | We walked the same hundred metre section beside the trail on Tuesday and Thursday. On Tuesday we marked ten leaves. On Thursday we checked that same section again. The numbers are for that part of the trail only. |
| `english-shanghai54-g7-lower-message-phon-ts-basic.wav` | Coats. Codes. |
| `english-shanghai54-g7-lower-message-phon-ts-transfer.wav` | Count the old seats. Count the new seeds. |
| `english-shanghai54-g7-lower-message-phon-tr-basic.wav` | Train station. Drain cover. |
| `english-shanghai54-g7-lower-message-phon-tr-transfer.wav` | Draw a map. Trace the route. |
| `english-shanghai54-g7-lower-honesty-phon-basic.wav` | Street. Spring. School. |
| `english-shanghai54-g7-lower-honesty-phon-transfer.wav` | Sketch the sign. Strike out the extra word. |
| `english-shanghai54-g7-lower-music-opening-basic.wav` | 两段使用相同音列的原创器乐音例，第二段相邻音的间隔较短。 |
| `english-shanghai54-g7-lower-music-opening-transfer.wav` | 原创音例。第一段是有明显停顿的三个音，第二段各音连续进入。 |

## 沪教版五四学制英语六年级上册诊断音频

以下台词及词音组合为 Knowhow 独立编写。使用 Piper 1.9.0 与 LJSpeech medium 合成，输出单声道、22,050 Hz、16 位 PCM WAV。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频文件 | 录音脚本 |
| --- | --- |
| `english-shanghai54-g6-upper-schoolbag-basic.wav` | My maths notebook is not in my bag. Look down. It is under the bag. |
| `english-shanghai54-g6-upper-schoolbag-transfer.wav` | The key isn't in the drawer. It is by the window, under the chair. That's where I put it. |
| `english-shanghai54-g6-upper-class-hear-basic.wav` | First, circle the library on the map. Then write its number in your notebook. Leave the notebook open. |
| `english-shanghai54-g6-upper-class-hear-transfer.wav` | Group One, don't start yet. Group Two, read the first card now. Group One can start when you hear the bell. |
| `english-shanghai54-g6-upper-family-hear-basic.wav` | Is that your brother holding the album? No, it's my uncle. My brother is standing next to Grandma. |
| `english-shanghai54-g6-upper-family-hear-transfer.wav` | Does your aunt live upstairs, Nora? No, my grandmother lives upstairs. My aunt comes to visit on Saturdays. |
| `english-shanghai54-g6-upper-food-hear-basic.wav` | On this chart, the orange was just an example. Put an apple in the fruit group. Keep the carrot in the vegetable group. |
| `english-shanghai54-g6-upper-food-hear-transfer.wav` | For the new chart, replace the apple with a pear. We are using rice instead of bread in the grain group. |
| `english-shanghai54-g6-upper-sport-hear-basic.wav` | There's a space for new players in the gym, on court A. Court B is for today's match. Don't go to the outside court. |
| `english-shanghai54-g6-upper-sport-hear-transfer.wav` | The relay has moved from nine to ten. It is still by the west gate. Remember to bring your class card today. |
| `english-shanghai54-g6-upper-farm-hear-basic.wav` | Does the calf walk with every visitor? We only know that this calf often follows the keeper in the blue coat. We didn't check other calves. |
| `english-shanghai54-g6-upper-farm-hear-transfer.wav` | What did you see when the bell rang? One hen moved towards the gate. I didn't see what the other hens did. |
| `english-shanghai54-g6-upper-trip-hear-basic.wav` | Shall we go to the park first? It won't open until eleven. How about the museum first, then? Yes, let's meet outside the museum. |
| `english-shanghai54-g6-upper-trip-hear-transfer.wav` | Let's meet at the west gate at nine and take a bus to the lake. Wait, the west gate will be closed and the bus is full. Let's meet at the east gate at nine and take the train instead. Great, see you then. |
| `english-shanghai54-g6-upper-sound-i-basic.wav` | Time. Line. Fish. Sit. |
| `english-shanghai54-g6-upper-sound-i-transfer.wav` | Ride. Fin. Five. |
| `english-shanghai54-g6-upper-sound-a-e-basic.wav` | Hat. Cat. Cake. Bed. |
| `english-shanghai54-g6-upper-sound-a-e-transfer.wav` | Pen. Red. Me. Ten. |
| `english-shanghai54-g6-upper-sound-o-u-basic.wav` | Hot. Pot. Hope. Cut. |
| `english-shanghai54-g6-upper-sound-o-u-transfer.wav` | Cup. Cut. Cute. Bus. |
| `english-shanghai54-g6-upper-sound-ei-ea-basic.wav` | Weight. Eight. Bread. Feet. |
| `english-shanghai54-g6-upper-sound-ei-ea-transfer.wav` | Bread. Team. Feet. |
| `english-shanghai54-g6-upper-sound-r-basic.wav` | Bear. Care. Near. Farm. |
| `english-shanghai54-g6-upper-sound-r-transfer.wav` | Share. Barn. Bear. |
| `english-shanghai54-g6-upper-sound-oa-ou-basic.wav` | Boat. Road. House. Soup. |
| `english-shanghai54-g6-upper-sound-oa-ou-transfer.wav` | House. Loud. Soup. |

### 沪教版五四学制六上 Sound file 听辨

66 段词音录音为 Knowhow 独立选词和编排，采用 Piper 1.9.0 与 Cori medium 英式音色（`en-gb-x-rp`）。Cori 音色基于 Cori Samuel 的 LibriVox 录音及 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0，E. Bakhturina、V. Lavrukhin、B. Ginsburg、Y. Zhang）。音频为单声道、22,050 Hz、16 位 PCM WAV。迁移题在参照词后加长停顿。oy 迁移录音调整词间相对响度，保留原有元音。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集及署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 音频 | 录音词序 |
| --- | --- |
| `english-shanghai54-g6-upper-sound-file-a-basic.wav` | tape / bag / flask / away / want |
| `english-shanghai54-g6-upper-sound-file-a-transfer.wav` | away / cap / ago / mask |
| `english-shanghai54-g6-upper-sound-file-e-basic.wav` | we / peg / problem |
| `english-shanghai54-g6-upper-sound-file-e-transfer.wav` | problem / she / red / garden |
| `english-shanghai54-g6-upper-sound-file-i-basic.wav` | hide / hill |
| `english-shanghai54-g6-upper-sound-file-i-transfer.wav` | kit / ship / shine / bite |
| `english-shanghai54-g6-upper-sound-file-o-basic.wav` | rope / fox / today |
| `english-shanghai54-g6-upper-sound-file-o-transfer.wav` | police / collect / bone / mop |
| `english-shanghai54-g6-upper-sound-file-u-basic.wav` | music / put / bus |
| `english-shanghai54-g6-upper-sound-file-u-transfer.wav` | pull / cube / duck / push |
| `english-shanghai54-g6-upper-sound-file-ai-basic.wav` | paint / sail |
| `english-shanghai54-g6-upper-sound-file-ai-transfer.wav` | trail / chain / pin / pen |
| `english-shanghai54-g6-upper-sound-file-air-basic.wav` | pair / fair |
| `english-shanghai54-g6-upper-sound-file-air-transfer.wav` | stair / repair / fear / star |
| `english-shanghai54-g6-upper-sound-file-al-basic.wav` | chalk / oval / palm |
| `english-shanghai54-g6-upper-sound-file-al-transfer.wav` | walk / sauce / calm / local |
| `english-shanghai54-g6-upper-sound-file-ar-basic.wav` | park / farm |
| `english-shanghai54-g6-upper-sound-file-ar-transfer.wav` | sharp / garden / carry / warm |
| `english-shanghai54-g6-upper-sound-file-are-basic.wav` | bare / share |
| `english-shanghai54-g6-upper-sound-file-are-transfer.wav` | spare / stare / steer / star |
| `english-shanghai54-g6-upper-sound-file-au-basic.wav` | cause / laughter |
| `english-shanghai54-g6-upper-sound-file-au-transfer.wav` | launch / cot / pause / aunt |
| `english-shanghai54-g6-upper-sound-file-aw-basic.wav` | jaw / straw |
| `english-shanghai54-g6-upper-sound-file-aw-transfer.wav` | law / laze / paw / low |
| `english-shanghai54-g6-upper-sound-file-ay-basic.wav` | stay / clay |
| `english-shanghai54-g6-upper-sound-file-ay-transfer.wav` | tray / try / spray / tree |
| `english-shanghai54-g6-upper-sound-file-ea-basic.wav` | steak / thread / beam |
| `english-shanghai54-g6-upper-sound-file-ea-transfer.wav` | clean / seal / head / great |
| `english-shanghai54-g6-upper-sound-file-ear-basic.wav` | dear / pear / earth |
| `english-shanghai54-g6-upper-sound-file-ear-transfer.wav` | fear / clear / wear / search |
| `english-shanghai54-g6-upper-sound-file-ee-basic.wav` | green / sheep |
| `english-shanghai54-g6-upper-sound-file-ee-transfer.wav` | feet / wet / week / fit |
| `english-shanghai54-g6-upper-sound-file-ei-basic.wav` | vein / ceiling / sleight |
| `english-shanghai54-g6-upper-sound-file-ei-transfer.wav` | freight / height / weigh / receive |
| `english-shanghai54-g6-upper-sound-file-er-basic.wav` | fern / baker |
| `english-shanghai54-g6-upper-sound-file-er-transfer.wav` | germ / verse / steer / river |
| `english-shanghai54-g6-upper-sound-file-ere-basic.wav` | mere / severe |
| `english-shanghai54-g6-upper-sound-file-ere-transfer.wav` | here / sincere / her / hair |
| `english-shanghai54-g6-upper-sound-file-ew-basic.wav` | dew / renew |
| `english-shanghai54-g6-upper-sound-file-ew-transfer.wav` | few / for / foe / nephew |
| `english-shanghai54-g6-upper-sound-file-ie-basic.wav` | tie / chief / diet |
| `english-shanghai54-g6-upper-sound-file-ie-transfer.wav` | lie / light / niece / client |
| `english-shanghai54-g6-upper-sound-file-ir-basic.wav` | shirt / skirt |
| `english-shanghai54-g6-upper-sound-file-ir-transfer.wav` | dirt / dart / dear / third |
| `english-shanghai54-g6-upper-sound-file-ire-basic.wav` | wire / hire |
| `english-shanghai54-g6-upper-sound-file-ire-transfer.wav` | fire / fir / tyre / fair |
| `english-shanghai54-g6-upper-sound-file-oa-basic.wav` | goat / coast |
| `english-shanghai54-g6-upper-sound-file-oa-transfer.wav` | toast / tooth / float / toss |
| `english-shanghai54-g6-upper-sound-file-oi-basic.wav` | coin / boil |
| `english-shanghai54-g6-upper-sound-file-oi-transfer.wav` | soil / seal / voice / sole |
| `english-shanghai54-g6-upper-sound-file-or-basic.wav` | worm / fork / sailor |
| `english-shanghai54-g6-upper-sound-file-or-transfer.wav` | storm / worse / sort / visitor |
| `english-shanghai54-g6-upper-sound-file-ore-basic.wav` | store / shore |
| `english-shanghai54-g6-upper-sound-file-ore-transfer.wav` | score / care / core / car |
| `english-shanghai54-g6-upper-sound-file-ou-basic.wav` | cloud / youth / touch |
| `english-shanghai54-g6-upper-sound-file-ou-transfer.wav` | proud / round / soup / young |
| `english-shanghai54-g6-upper-sound-file-our-basic.wav` | flour / hour |
| `english-shanghai54-g6-upper-sound-file-our-transfer.wav` | sour / power / pair / poor |
| `english-shanghai54-g6-upper-sound-file-ow-basic.wav` | snow / town |
| `english-shanghai54-g6-upper-sound-file-ow-transfer.wav` | grow / show / towel / crowd |
| `english-shanghai54-g6-upper-sound-file-oy-basic.wav` | joy / boy |
| `english-shanghai54-g6-upper-sound-file-oy-transfer.wav` | toy / tie / point / toe |
| `english-shanghai54-g6-upper-sound-file-ur-basic.wav` | burn / curl |
| `english-shanghai54-g6-upper-sound-file-ur-transfer.wav` | hurt / burst / heart / hot |
| `english-shanghai54-g6-upper-sound-file-ure-basic.wav` | capture / picture |
| `english-shanghai54-g6-upper-sound-file-ure-transfer.wav` | culture / pure / mixture / cure |

## 沪教版五四学制英语六年级下册诊断音频

28 段听辨录音使用 Knowhow 独立编写的脚本，采用 Piper 1.9.0 与 Cori medium 英式音色（`en-gb-x-rp`），输出单声道 22,050 Hz、16 位 PCM WAV。Cori 音色使用 Cori Samuel 的 LibriVox 录音，来自 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0）。六组正文拼读范读与文学角押韵中的目标语音已核对合成音素。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集及署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 音频 | 原创台词 |
| --- | --- |
| `english-shanghai54-g6-lower-u1-listen-poem-basic.wav` | Rae draws a river, curving through the town. Chen drums a rhythm, and we write it down. |
| `english-shanghai54-g6-lower-u1-listen-poem-transfer.wav` | Mia folds the paper stars. Noor stirs paint of blue. Tom hangs the signs across the hall. There is space for all to do. |
| `english-shanghai54-g6-lower-u1-sound-f-basic.wav` | Fan. Photo. Cough. |
| `english-shanghai54-g6-lower-u1-sound-f-transfer.wav` | Graph. Though. Cliff. |
| `english-shanghai54-g6-lower-u2-listen-rail-basic.wav` | Please stand behind the line while the train arrives. Passengers with bicycles must use the last carriage. |
| `english-shanghai54-g6-lower-u2-listen-rail-transfer.wav` | The lift is closed today. Use the stairs beside the blue sign. At the platform, let people leave the train before you get on. |
| `english-shanghai54-g6-lower-u2-sound-ng-basic.wav` | Sang. Tank. Hang. |
| `english-shanghai54-g6-lower-u2-sound-ng-transfer.wav` | Ring. Rink. Wing. |
| `english-shanghai54-g6-lower-u3-podcast-purpose-basic.wav` | Tonight, we hear what two families eat at their year-end meal. First, one family makes rice cakes. The other shares a bowl of long noodles. |
| `english-shanghai54-g6-lower-u3-podcast-purpose-transfer.wav` | At Mina's house, guests have soup before sunset. At Jun's house, they share sweet rice cakes after dinner. I prefer the cakes, but the two meals follow different traditions. |
| `english-shanghai54-g6-lower-u3-sound-w-y-basic.wav` | Wet. Yet. West. |
| `english-shanghai54-g6-lower-u3-sound-w-y-transfer.wav` | Week. Yellow. Youth. |
| `english-shanghai54-g6-lower-u4-sound-th-basic.wav` | Thin. Then. Thank. |
| `english-shanghai54-g6-lower-u4-sound-th-transfer.wav` | Bath. Bathe. Both. |
| `english-shanghai54-g6-lower-u4-listen-weather-basic.wav` | At seven this morning, it is minus two degrees Celsius on the west bank. It is six degrees by the station across the river. |
| `english-shanghai54-g6-lower-u4-listen-weather-transfer.wav` | Fog may form near the lake late this afternoon. The hill is clear for now. Check the local update before your six o'clock practice. |
| `english-shanghai54-g6-lower-u5-song-listening-basic.wav` | Take less paper. Use the jar to hold your pens. Send the cans to the recycling point. |
| `english-shanghai54-g6-lower-u5-song-listening-transfer.wav` | Take fewer bags when you shop. Use the boxes again to hold your games. Sort the metal for recycling. Each of the three actions is different. |
| `english-shanghai54-g6-lower-u5-sound-affricates-basic.wav` | Badge. Bench. Catch. |
| `english-shanghai54-g6-lower-u5-sound-affricates-transfer.wav` | Page. Edge. Watch. Lunch. |
| `english-shanghai54-g6-lower-u6-inventor-listen-basic.wav` | Alma Reed was born in eighteen eighty. She drew a plan for a new lamp in nineteen ten. The first public test took place in nineteen twelve. |
| `english-shanghai54-g6-lower-u6-inventor-listen-transfer.wav` | In nineteen oh one, Jo Vale made the first sketch. In nineteen oh four, she abandoned the wheel design. In nineteen oh eight, her team tested a new model. |
| `english-shanghai54-g6-lower-u6-years-and-dates-basic.wav` | The year was nineteen oh four, and the group included nineteen pupils. |
| `english-shanghai54-g6-lower-u6-years-and-dates-transfer.wav` | The show opened on the twenty-first of May, two thousand and eight. It displayed twenty-eight drawings. |
| `english-shanghai54-g6-lower-u6-sound-tr-dr-basic.wav` | Train. Drain. Tree. |
| `english-shanghai54-g6-lower-u6-sound-tr-dr-transfer.wav` | Trap. Drum. Drop. |
| `english-shanghai54-g6-lower-extra-poem-rhyme-basic.wav` | Light. Night. Net. |
| `english-shanghai54-g6-lower-extra-poem-rhyme-transfer.wav` | Near. Clear. Care. Car. |

## 沪教版五四学制英语六下附录听辨

108 段录音以 Knowhow 独立编写的脚本，通过 Piper 1.9.0 和 Cori medium 英式音色（`en-gb-x-rp`）离线合成。Cori 音色使用 Cori Samuel 的 LibriVox 录音，来自 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0）。输出均为单声道、22,050 Hz、16 位 PCM WAV。长斜线标出参照词后的较长停顿。happy、city 的末音用合成音素明确设为 /i/，以便和词中的 /ɪ/ 区分。 [Cori 音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集及署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 听辨词例顺序 |
| --- | --- |
| `english-shanghai54-g6-lower-grammar-g3-sound-ed-basic.wav` | jumped、turned、needed |
| `english-shanghai54-g6-lower-grammar-g3-sound-ed-transfer.wav` | packed、filled、painted |
| `english-shanghai54-g6-lower-sound-b-basic.wav` | goat、boat、coat |
| `english-shanghai54-g6-lower-sound-b-transfer.wav` | rib ／ cap、cat、cab |
| `english-shanghai54-g6-lower-sound-d-basic.wav` | dip、tip、zip |
| `english-shanghai54-g6-lower-sound-d-transfer.wav` | seed ／ seat、need、neat |
| `english-shanghai54-g6-lower-sound-f-basic.wav` | vine、pine、fine |
| `english-shanghai54-g6-lower-sound-f-transfer.wav` | leaf ／ leave、roof、rope |
| `english-shanghai54-g6-lower-sound-h-basic.wav` | heat、seat、beat |
| `english-shanghai54-g6-lower-sound-h-transfer.wav` | hill ／ ill、hit、kit |
| `english-shanghai54-g6-lower-sound-j-basic.wav` | match、chair、jar |
| `english-shanghai54-g6-lower-sound-j-transfer.wav` | jet ／ chair、joke、goat |
| `english-shanghai54-g6-lower-sound-k-basic.wav` | gap、cap、lap |
| `english-shanghai54-g6-lower-sound-k-transfer.wav` | seek ／ seed、seam、peak |
| `english-shanghai54-g6-lower-sound-l-basic.wav` | rain、lane、main |
| `english-shanghai54-g6-lower-sound-l-transfer.wav` | bell ／ bet、sell、bed |
| `english-shanghai54-g6-lower-sound-m-basic.wav` | moon、noon、soon |
| `english-shanghai54-g6-lower-sound-m-transfer.wav` | jam ／ jab、pan、ham |
| `english-shanghai54-g6-lower-sound-n-basic.wav` | map、nap、lap |
| `english-shanghai54-g6-lower-sound-n-transfer.wav` | bean ／ beam、wing、moon |
| `english-shanghai54-g6-lower-sound-p-basic.wav` | bat、pat、mat |
| `english-shanghai54-g6-lower-sound-p-transfer.wav` | tap ／ cap、cat、cab |
| `english-shanghai54-g6-lower-sound-r-basic.wav` | rock、lock、knock |
| `english-shanghai54-g6-lower-sound-r-transfer.wav` | rail ／ late、rate、wait |
| `english-shanghai54-g6-lower-sound-t-basic.wav` | dame、tame、name |
| `english-shanghai54-g6-lower-sound-t-transfer.wav` | coat ／ code、goal、boat |
| `english-shanghai54-g6-lower-sound-v-basic.wav` | fan、van、pan |
| `english-shanghai54-g6-lower-sound-v-transfer.wav` | dove ／ rough、love、dug |
| `english-shanghai54-g6-lower-sound-w-basic.wav` | west、vest、best |
| `english-shanghai54-g6-lower-sound-w-transfer.wav` | wet ／ yet、vet、went |
| `english-shanghai54-g6-lower-sound-x-basic.wav` | bats、fox、bags |
| `english-shanghai54-g6-lower-sound-x-transfer.wav` | mix ／ pigs、box、boss |
| `english-shanghai54-g6-lower-sound-z-basic.wav` | sink、think、zinc |
| `english-shanghai54-g6-lower-sound-z-transfer.wav` | buzz ／ bus、brush、fizz |
| `english-shanghai54-g6-lower-sound-sh-basic.wav` | sip、ship、chip |
| `english-shanghai54-g6-lower-sound-sh-transfer.wav` | brush ／ rush、rough、rub |
| `english-shanghai54-g6-lower-sound-tch-basic.wav` | batch、badge、bash |
| `english-shanghai54-g6-lower-sound-tch-transfer.wav` | fetch ／ hedge、hush、witch |
| `english-shanghai54-g6-lower-sound-wr-basic.wav` | wring、link、sing |
| `english-shanghai54-g6-lower-sound-wr-transfer.wav` | wrap ／ lap、rap、tap |
| `english-shanghai54-g6-lower-sound-ph-basic.wav` | phase、vase、maze |
| `english-shanghai54-g6-lower-sound-ph-transfer.wav` | phrase ／ brave、fresh、grave |
| `english-shanghai54-g6-lower-sound-gh-basic.wav` | cough、cow、comb |
| `english-shanghai54-g6-lower-sound-gh-transfer.wav` | tough ／ glove、cliff、clip |
| `english-shanghai54-g6-lower-sound-bl-basic.wav` | bloom、boom、room |
| `english-shanghai54-g6-lower-sound-bl-transfer.wav` | blade ／ played、laid、blame |
| `english-shanghai54-g6-lower-sound-cl-basic.wav` | lock、clock、cock |
| `english-shanghai54-g6-lower-sound-cl-transfer.wav` | clap ／ cap、clear、glare |
| `english-shanghai54-g6-lower-sound-fl-basic.wav` | fame、frame、flame |
| `english-shanghai54-g6-lower-sound-fl-transfer.wav` | flop ／ frog、floor、four |
| `english-shanghai54-g6-lower-sound-gl-basic.wav` | glow、low、go |
| `english-shanghai54-g6-lower-sound-gl-transfer.wav` | glad ／ glass、grass、gasp |
| `english-shanghai54-g6-lower-sound-pl-basic.wav` | pin、plane、crane |
| `english-shanghai54-g6-lower-sound-pl-transfer.wav` | plot ／ pot、proud、plate |
| `english-shanghai54-g6-lower-sound-sl-basic.wav` | sip、slip、ship |
| `english-shanghai54-g6-lower-sound-sl-transfer.wav` | slow ／ snow、seal、slice |
| `english-shanghai54-g6-lower-sound-br-basic.wav` | bride、bide、ride |
| `english-shanghai54-g6-lower-sound-br-transfer.wav` | brick ／ lick、break、bike |
| `english-shanghai54-g6-lower-sound-cr-basic.wav` | crab、cab、grab |
| `english-shanghai54-g6-lower-sound-cr-transfer.wav` | crown ／ knock、clown、crow |
| `english-shanghai54-g6-lower-sound-dr-basic.wav` | dear、draw、door |
| `english-shanghai54-g6-lower-sound-dr-transfer.wav` | drum ／ dune、drop、tram |
| `english-shanghai54-g6-lower-sound-fr-basic.wav` | fee、flea、free |
| `english-shanghai54-g6-lower-sound-fr-transfer.wav` | frill ／ fly、froth、four |
| `english-shanghai54-g6-lower-sound-gr-basic.wav` | gaze、glaze、graze |
| `english-shanghai54-g6-lower-sound-gr-transfer.wav` | grain ／ grade、glade、gain |
| `english-shanghai54-g6-lower-sound-pr-basic.wav` | press、place、pace |
| `english-shanghai54-g6-lower-sound-pr-transfer.wav` | pride ／ pear、plum、prune |
| `english-shanghai54-g6-lower-sound-tr-basic.wav` | tree、three、tea |
| `english-shanghai54-g6-lower-sound-tr-transfer.wav` | train ／ drain、trail、plain |
| `english-shanghai54-g6-lower-sound-ge-basic.wav` | page、pace、pay |
| `english-shanghai54-g6-lower-sound-ge-transfer.wav` | age ／ cash、stage、steak |
| `english-shanghai54-g6-lower-sound-dge-basic.wav` | latch、lamb、ledge |
| `english-shanghai54-g6-lower-sound-dge-transfer.wav` | ridge ／ rich、witch、badge |
| `english-shanghai54-g6-lower-sound-qu-basic.wav` | quick、kick、tick |
| `english-shanghai54-g6-lower-sound-qu-transfer.wav` | quilt ／ king、queen、keen |
| `english-shanghai54-g6-lower-sound-nk-basic.wav` | sang、sand、sank |
| `english-shanghai54-g6-lower-sound-nk-transfer.wav` | link ／ rank、ran、rang |
| `english-shanghai54-g6-lower-sound-kn-basic.wav` | kite、knock、lock |
| `english-shanghai54-g6-lower-sound-kn-transfer.wav` | knot ／ net、kit、let |
| `english-shanghai54-g6-lower-sound-gn-basic.wav` | assign、aside、asleep |
| `english-shanghai54-g6-lower-sound-gn-transfer.wav` | design ／ rim、reign、ring |
| `english-shanghai54-g6-lower-sound-ck-basic.wav` | back、bag、bad |
| `english-shanghai54-g6-lower-sound-ck-transfer.wav` | neck ／ net、deck、dead |
| `english-shanghai54-g6-lower-sound-sk-basic.wav` | scale、sale、stale |
| `english-shanghai54-g6-lower-sound-sk-transfer.wav` | disk ／ best、task、bass |
| `english-shanghai54-g6-lower-sound-spr-basic.wav` | sport、spray、stay |
| `english-shanghai54-g6-lower-sound-spr-transfer.wav` | sprout ／ spoke、sprint、spit |
| `english-shanghai54-g6-lower-sound-str-basic.wav` | steam、stream、seam |
| `english-shanghai54-g6-lower-sound-str-transfer.wav` | string ／ strong、sting、swing |
| `english-shanghai54-g6-lower-sound-c-basic.wav` | coin、cider、special |
| `english-shanghai54-g6-lower-sound-c-transfer.wav` | cab、centre、musician |
| `english-shanghai54-g6-lower-sound-g-basic.wav` | goat、gem |
| `english-shanghai54-g6-lower-sound-g-transfer.wav` | golf、gentle |
| `english-shanghai54-g6-lower-sound-s-basic.wav` | seal、rose、surely |
| `english-shanghai54-g6-lower-sound-s-transfer.wav` | soup、cheese、insurance |
| `english-shanghai54-g6-lower-sound-y-basic.wav` | yell、happy、myth、dry |
| `english-shanghai54-g6-lower-sound-y-transfer.wav` | yet、city、symbol、shy |
| `english-shanghai54-g6-lower-sound-ch-basic.wav` | chin、chorus |
| `english-shanghai54-g6-lower-sound-ch-transfer.wav` | peach、chemist |
| `english-shanghai54-g6-lower-sound-th-basic.wav` | thumb、those |
| `english-shanghai54-g6-lower-sound-th-transfer.wav` | moth、smooth |
| `english-shanghai54-g6-lower-sound-wh-basic.wav` | whole、wheel |
| `english-shanghai54-g6-lower-sound-wh-transfer.wav` | whom、whale |
| `english-shanghai54-g6-lower-sound-ng-basic.wav` | ring、anger |
| `english-shanghai54-g6-lower-sound-ng-transfer.wav` | singer、hungry |
| `english-shanghai54-g6-lower-sound-sc-basic.wav` | scarf、scene |
| `english-shanghai54-g6-lower-sound-sc-transfer.wav` | scream、scent |

## 沪教版五四学制英语七上附录听辨

88 段原创新编听辨由 Piper 1.9.0 与 Cori medium 英式音色（`en-gb-x-rp`）离线合成。Cori 音色使用 Cori Samuel 的 LibriVox 录音，来自 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0）。输出为单声道、22,050 Hz、16 位 PCM WAV。长斜线表示参照词后的停顿；对传统英式元音合并可能影响判分的词例，使用明确的音素参数。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集及署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 听辨材料 |
| --- | --- |
| `english-shanghai54-g7-upper-appendix-sound-ee-basic.wav` | team、Tim、ten |
| `english-shanghai54-g7-upper-appendix-sound-ee-transfer.wav` | key ／ fell、field、fill |
| `english-shanghai54-g7-upper-appendix-sound-short-i-basic.wav` | cheap、chop、chip |
| `english-shanghai54-g7-upper-appendix-sound-short-i-transfer.wav` | grin ／ Peter、pet、pity |
| `english-shanghai54-g7-upper-appendix-sound-nurse-basic.wav` | fan、fern、fin |
| `english-shanghai54-g7-upper-appendix-sound-nurse-transfer.wav` | stir ／ nurse、nose、near |
| `english-shanghai54-g7-upper-appendix-sound-schwa-basic.wav` | about、rabbit、offer |
| `english-shanghai54-g7-upper-appendix-sound-schwa-transfer.wav` | again ／ iron、around、after |
| `english-shanghai54-g7-upper-appendix-sound-thought-basic.wav` | coat、cot、caught |
| `english-shanghai54-g7-upper-appendix-sound-thought-transfer.wav` | store ／ stone、stall、still |
| `english-shanghai54-g7-upper-appendix-sound-lot-basic.wav` | port、coat、cot |
| `english-shanghai54-g7-upper-appendix-sound-lot-transfer.wav` | top ／ shop、shape、sharp |
| `english-shanghai54-g7-upper-appendix-sound-goose-basic.wav` | goes、goose、gus |
| `english-shanghai54-g7-upper-appendix-sound-goose-transfer.wav` | boot ／ put、boat、brute |
| `english-shanghai54-g7-upper-appendix-sound-foot-basic.wav` | pout、put、pet |
| `english-shanghai54-g7-upper-appendix-sound-foot-transfer.wav` | book ／ coke、croak、cook |
| `english-shanghai54-g7-upper-appendix-sound-palm-basic.wav` | part、pot、put |
| `english-shanghai54-g7-upper-appendix-sound-palm-transfer.wav` | calm ／ plum、palm、plan |
| `english-shanghai54-g7-upper-appendix-sound-trap-basic.wav` | put、pet、pat |
| `english-shanghai54-g7-upper-appendix-sound-trap-transfer.wav` | flag ／ beg、bag、bog |
| `english-shanghai54-g7-upper-appendix-sound-dress-basic.wav` | bid、bed、bad |
| `english-shanghai54-g7-upper-appendix-sound-dress-transfer.wav` | step ／ bread、braid、breed |
| `english-shanghai54-g7-upper-appendix-sound-strut-basic.wav` | cup、cap、cope |
| `english-shanghai54-g7-upper-appendix-sound-strut-transfer.wav` | hut ／ heat、hurt、hunt |
| `english-shanghai54-g7-upper-appendix-sound-price-basic.wav` | tame、Tom、time |
| `english-shanghai54-g7-upper-appendix-sound-price-transfer.wav` | pie ／ mound、mind、mend |
| `english-shanghai54-g7-upper-appendix-sound-face-basic.wav` | late、let、light |
| `english-shanghai54-g7-upper-appendix-sound-face-transfer.wav` | clay ／ thread、trade、tread |
| `english-shanghai54-g7-upper-appendix-sound-choice-basic.wav` | tide、toyed、towed |
| `english-shanghai54-g7-upper-appendix-sound-choice-transfer.wav` | toy ／ joint、giant、jaunt |
| `english-shanghai54-g7-upper-appendix-sound-near-basic.wav` | pair、pale、peer |
| `english-shanghai54-g7-upper-appendix-sound-near-transfer.wav` | clear ／ dare、deer、door |
| `english-shanghai54-g7-upper-appendix-sound-square-basic.wav` | peer、pair、pale |
| `english-shanghai54-g7-upper-appendix-sound-square-transfer.wav` | rare ／ steer、star、stare |
| `english-shanghai54-g7-upper-appendix-sound-goat-basic.wav` | boat、bout、boot |
| `english-shanghai54-g7-upper-appendix-sound-goat-transfer.wav` | show ／ loan、lawn、learn |
| `english-shanghai54-g7-upper-appendix-sound-cure-basic.wav` | cur、cure、car |
| `english-shanghai54-g7-upper-appendix-sound-cure-transfer.wav` | pure ／ layer、lure、lower |
| `english-shanghai54-g7-upper-appendix-sound-mouth-basic.wav` | born、bound、boned |
| `english-shanghai54-g7-upper-appendix-sound-mouth-transfer.wav` | crowd ／ clown、clone、clean |
| `english-shanghai54-g7-upper-appendix-sound-p-basic.wav` | bay、pay、day |
| `english-shanghai54-g7-upper-appendix-sound-p-transfer.wav` | stop ／ claw、clod、clap |
| `english-shanghai54-g7-upper-appendix-sound-t-basic.wav` | coded、smiled、missed |
| `english-shanghai54-g7-upper-appendix-sound-t-transfer.wav` | late ／ hoped、agreed、added |
| `english-shanghai54-g7-upper-appendix-sound-k-basic.wav` | clay、gray、spray |
| `english-shanghai54-g7-upper-appendix-sound-k-transfer.wav` | brick ／ rag、rat、comic |
| `english-shanghai54-g7-upper-appendix-sound-f-basic.wav` | vase、phase、base |
| `english-shanghai54-g7-upper-appendix-sound-f-transfer.wav` | cliff ／ rough、robe、rove |
| `english-shanghai54-g7-upper-appendix-sound-s-basic.wav` | zest、shall、sell |
| `english-shanghai54-g7-upper-appendix-sound-s-transfer.wav` | class ／ piece、peas、peach |
| `english-shanghai54-g7-upper-appendix-sound-b-basic.wav` | pound、bound、round |
| `english-shanghai54-g7-upper-appendix-sound-b-transfer.wav` | rib ／ cab、cap、cat |
| `english-shanghai54-g7-upper-appendix-sound-d-basic.wav` | missed、turned、needed |
| `english-shanghai54-g7-upper-appendix-sound-d-transfer.wav` | bed ／ pushed、filled、rested |
| `english-shanghai54-g7-upper-appendix-sound-g-basic.wav` | guard、card、hard |
| `english-shanghai54-g7-upper-appendix-sound-g-transfer.wav` | bag ／ back、bat、tag |
| `english-shanghai54-g7-upper-appendix-sound-v-basic.wav` | ferry、very、berry |
| `english-shanghai54-g7-upper-appendix-sound-v-transfer.wav` | leave ／ leaf、of、off |
| `english-shanghai54-g7-upper-appendix-sound-z-basic.wav` | rice、rise、rich |
| `english-shanghai54-g7-upper-appendix-sound-z-transfer.wav` | bees ／ cups、plums、dishes |
| `english-shanghai54-g7-upper-appendix-sound-preview-th-basic.wav` | thick、this |
| `english-shanghai54-g7-upper-appendix-sound-preview-th-transfer.wav` | bath、breathe |
| `english-shanghai54-g7-upper-appendix-sound-preview-sh-basic.wav` | ship、measure |
| `english-shanghai54-g7-upper-appendix-sound-preview-sh-transfer.wav` | leash、beige |
| `english-shanghai54-g7-upper-appendix-sound-preview-affricates-basic.wav` | cheer、jeer |
| `english-shanghai54-g7-upper-appendix-sound-preview-affricates-transfer.wav` | batch、badge |
| `english-shanghai54-g7-upper-appendix-sound-preview-hr-basic.wav` | heat、read |
| `english-shanghai54-g7-upper-appendix-sound-preview-hr-transfer.wav` | hat、rat |
| `english-shanghai54-g7-upper-appendix-sound-preview-nasal-basic.wav` | sum、sun、sung |
| `english-shanghai54-g7-upper-appendix-sound-preview-nasal-transfer.wav` | ram、ran、rang |
| `english-shanghai54-g7-upper-appendix-sound-preview-lat-basic.wav` | lip、rip |
| `english-shanghai54-g7-upper-appendix-sound-preview-lat-transfer.wav` | fill、fit |
| `english-shanghai54-g7-upper-appendix-sound-preview-glide-basic.wav` | week、yes |
| `english-shanghai54-g7-upper-appendix-sound-preview-glide-transfer.wav` | wet、yet |
| `english-shanghai54-g7-upper-appendix-sound-letters-1-basic.wav` | B、C、D、A |
| `english-shanghai54-g7-upper-appendix-sound-letters-1-transfer.wav` | D、C、B、A |
| `english-shanghai54-g7-upper-appendix-sound-letters-2-basic.wav` | F、G、H、E |
| `english-shanghai54-g7-upper-appendix-sound-letters-2-transfer.wav` | H、G、F、E |
| `english-shanghai54-g7-upper-appendix-sound-letters-3-basic.wav` | J、K、L、I |
| `english-shanghai54-g7-upper-appendix-sound-letters-3-transfer.wav` | L、K、J、I |
| `english-shanghai54-g7-upper-appendix-sound-letters-4-basic.wav` | N、O、P、M |
| `english-shanghai54-g7-upper-appendix-sound-letters-4-transfer.wav` | P、O、N、M |
| `english-shanghai54-g7-upper-appendix-sound-letters-5-basic.wav` | R、S、T、Q |
| `english-shanghai54-g7-upper-appendix-sound-letters-5-transfer.wav` | T、S、R、Q |
| `english-shanghai54-g7-upper-appendix-sound-letters-6-basic.wav` | V、W、X、U |
| `english-shanghai54-g7-upper-appendix-sound-letters-6-transfer.wav` | X、W、V、U |
| `english-shanghai54-g7-upper-appendix-sound-letters-7-basic.wav` | Z、Y |
| `english-shanghai54-g7-upper-appendix-sound-letters-7-transfer.wav` | Y、Z（zee） |

## 沪教版五四学制英语七下附录听辨

72 段为 Knowhow 独立编写的听辨材料，用 Piper 1.9.0 与 Cori medium 英式音色（`en-gb-x-rp`）离线合成。Cori 音色使用 Cori Samuel 的 LibriVox 录音，来自 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集（CC BY 4.0）。文件为单声道、22,050 Hz、16 位 PCM WAV。用明确的音素参数控制部分辅音的位置，长斜线标出参照词后的停顿。 [Cori 音色说明](https://huggingface.co/rhasspy/piper-voices/blob/cf910fb/en/en_GB/cori/medium/MODEL_CARD) · [数据集及署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 文件 | 独立编排的词例 |
| --- | --- |
| `english-shanghai54-g7-lower-appendix-sound-ch-basic.wav` | chip、ship、jib |
| `english-shanghai54-g7-lower-appendix-sound-ch-transfer.wav` | peach ／ badge、batch、bash |
| `english-shanghai54-g7-lower-appendix-sound-sh-basic.wav` | sip、chip、ship |
| `english-shanghai54-g7-lower-appendix-sound-sh-transfer.wav` | cash ／ cat、rash、rat |
| `english-shanghai54-g7-lower-appendix-sound-theta-basic.wav` | thin、sin、tin |
| `english-shanghai54-g7-lower-appendix-sound-theta-transfer.wav` | moth ／ mat、mad、math |
| `english-shanghai54-g7-lower-appendix-sound-m-basic.wav` | tap、map、nap |
| `english-shanghai54-g7-lower-appendix-sound-m-transfer.wav` | drum ／ plum、plug、plus |
| `english-shanghai54-g7-lower-appendix-sound-ng-basic.wav` | sip、sin、sing |
| `english-shanghai54-g7-lower-appendix-sound-ng-transfer.wav` | long ／ gone、gong、got |
| `english-shanghai54-g7-lower-appendix-sound-h-basic.wav` | wheel、peel、heel |
| `english-shanghai54-g7-lower-appendix-sound-h-transfer.wav` | whom ／ whale、whole、wool |
| `english-shanghai54-g7-lower-appendix-sound-w-basic.wav` | west、vest、test |
| `english-shanghai54-g7-lower-appendix-sound-w-transfer.wav` | wheel ／ vat、hat、what |
| `english-shanghai54-g7-lower-appendix-sound-y-basic.wav` | bell、yell、well |
| `english-shanghai54-g7-lower-appendix-sound-y-transfer.wav` | yew ／ fuzz、goose、use |
| `english-shanghai54-g7-lower-appendix-sound-eth-basic.wav` | tend、ten、then |
| `english-shanghai54-g7-lower-appendix-sound-eth-transfer.wav` | smooth ／ soothe、tooth、roof |
| `english-shanghai54-g7-lower-appendix-sound-zh-basic.wav` | vision、mission、petition |
| `english-shanghai54-g7-lower-appendix-sound-zh-transfer.wav` | beige ／ roach、rouge、rose |
| `english-shanghai54-g7-lower-appendix-sound-j-basic.wav` | choke、joke、shook |
| `english-shanghai54-g7-lower-appendix-sound-j-transfer.wav` | edge ／ pace、paste、page |
| `english-shanghai54-g7-lower-appendix-sound-n-basic.wav` | reed、need、mead |
| `english-shanghai54-g7-lower-appendix-sound-n-transfer.wav` | knee ／ knot、got、lot |
| `english-shanghai54-g7-lower-appendix-sound-r-basic.wav` | race、lace、base |
| `english-shanghai54-g7-lower-appendix-sound-r-transfer.wav` | wring ／ lap、wrap、map |
| `english-shanghai54-g7-lower-appendix-sound-l-basic.wav` | right、night、light |
| `english-shanghai54-g7-lower-appendix-sound-l-transfer.wav` | bell ／ boot、book、pool |
| `english-shanghai54-g7-lower-appendix-sound-bl-basic.wav` | bland、band、land |
| `english-shanghai54-g7-lower-appendix-sound-bl-transfer.wav` | blue ／ flew、phew、blew |
| `english-shanghai54-g7-lower-appendix-sound-fl-basic.wav` | lake、flake、brake |
| `english-shanghai54-g7-lower-appendix-sound-fl-transfer.wav` | flute ／ flight、fright、white |
| `english-shanghai54-g7-lower-appendix-sound-gl-basic.wav` | crew、glue、grew |
| `english-shanghai54-g7-lower-appendix-sound-gl-transfer.wav` | globe ／ rove、grove、glove |
| `english-shanghai54-g7-lower-appendix-sound-cl-basic.wav` | clue、crew、cue |
| `english-shanghai54-g7-lower-appendix-sound-cl-transfer.wav` | clay ／ grief、cliff、leaf |
| `english-shanghai54-g7-lower-appendix-sound-pl-basic.wav` | plane、pain、rain |
| `english-shanghai54-g7-lower-appendix-sound-pl-transfer.wav` | plum ／ come、plate、prate |
| `english-shanghai54-g7-lower-appendix-sound-sl-basic.wav` | seep、sheep、sleep |
| `english-shanghai54-g7-lower-appendix-sound-sl-transfer.wav` | sled ／ shed、slice、cease |
| `english-shanghai54-g7-lower-appendix-sound-spr-basic.wav` | spare、spray、stay |
| `english-shanghai54-g7-lower-appendix-sound-spr-transfer.wav` | sprout ／ spit、split、sprint |
| `english-shanghai54-g7-lower-appendix-sound-str-basic.wav` | stiff、strict、stick |
| `english-shanghai54-g7-lower-appendix-sound-str-transfer.wav` | stripe ／ stride、stare、slide |
| `english-shanghai54-g7-lower-appendix-sound-tr-basic.wav` | drain、train、rain |
| `english-shanghai54-g7-lower-appendix-sound-tr-transfer.wav` | trust ／ duck、truck、drum |
| `english-shanghai54-g7-lower-appendix-sound-ts-basic.wav` | cats、cabs、cans |
| `english-shanghai54-g7-lower-appendix-sound-ts-transfer.wav` | hats ／ sacks、scars、seats |
| `english-shanghai54-g7-lower-appendix-sound-dr-basic.wav` | thread、dread、bread |
| `english-shanghai54-g7-lower-appendix-sound-dr-transfer.wav` | dress ／ top、drop、crop |
| `english-shanghai54-g7-lower-appendix-sound-dz-basic.wav` | seeds、seats、scenes |
| `english-shanghai54-g7-lower-appendix-sound-dz-transfer.wav` | beds ／ bells、bets、beads |
| `english-shanghai54-g7-lower-appendix-sound-sk-basic.wav` | sketch、scoop、scheme |
| `english-shanghai54-g7-lower-appendix-sound-sk-transfer.wav` | mask ／ disk、missed、mix |
| `english-shanghai54-g7-lower-appendix-sound-silent-d-basic.wav` | Wednesday、handful |
| `english-shanghai54-g7-lower-appendix-sound-silent-d-transfer.wav` | handsome、handbook |
| `english-shanghai54-g7-lower-appendix-sound-silent-h-basic.wav` | house、hour |
| `english-shanghai54-g7-lower-appendix-sound-silent-h-transfer.wav` | honour、honey |
| `english-shanghai54-g7-lower-appendix-sound-silent-l-basic.wav` | film、calm |
| `english-shanghai54-g7-lower-appendix-sound-silent-l-transfer.wav` | balm、helm |
| `english-shanghai54-g7-lower-appendix-sound-silent-s-basic.wav` | island、insist |
| `english-shanghai54-g7-lower-appendix-sound-silent-s-transfer.wav` | aisle、basic |
| `english-shanghai54-g7-lower-appendix-sound-silent-t-basic.wav` | fasten、faster |
| `english-shanghai54-g7-lower-appendix-sound-silent-t-transfer.wav` | soften、softer |
| `english-shanghai54-g7-lower-appendix-sound-silent-gh-basic.wav` | sigh、rough |
| `english-shanghai54-g7-lower-appendix-sound-silent-gh-transfer.wav` | high、enough |
| `english-shanghai54-g7-lower-appendix-sound-silent-mb-basic.wav` | comb、combine |
| `english-shanghai54-g7-lower-appendix-sound-silent-mb-transfer.wav` | climb、clamber |
| `english-shanghai54-g7-lower-appendix-sound-silent-mn-basic.wav` | hymn、hymnal |
| `english-shanghai54-g7-lower-appendix-sound-silent-mn-transfer.wav` | autumnal、autumn |
| `english-shanghai54-g7-lower-appendix-sound-silent-sc-basic.wav` | scar、scent |
| `english-shanghai54-g7-lower-appendix-sound-silent-sc-transfer.wav` | scissors、scout |

## 人教版 PEP 五年级下册附录诊断录音

以下录音使用 Knowhow 独立编写的脚本，以 Piper 1.8.0 与本页所列公有领域 LJSpeech 声线离线合成。文件为单声道、22,050 Hz、16 位 PCM WAV。斜线标明额外停顿。歌曲题的录音是用于迁移练习的生活对话或叙述。 [五年级下册教材定位](../textbooks/english-primary-pep-grade5-lower.md) · [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 录音文件 | 台词 |
| --- | --- |
| [english-pep5-lower-appendix-song-rules-transfer.wav](english-pep5-lower-appendix-song-rules-transfer.wav) | Please put your bags under your chairs. Keep the aisle clear so everyone can get through safely. |
| [english-pep5-lower-appendix-song-community-jobs-transfer.wav](english-pep5-lower-appendix-song-community-jobs-transfer.wav) | Mina works at the help desk. She helps people get back the things they lose. Sam fixes bikes at the south gate. |
| [english-pep5-lower-appendix-song-four-seasons-transfer.wav](english-pep5-lower-appendix-song-four-seasons-transfer.wav) | On our spring visit, we looked at new flowers after a shower. On our autumn visit, the wind was cooler and we picked apples. |
| [english-pep5-lower-appendix-song-famous-features-transfer.wav](english-pep5-lower-appendix-song-famous-features-transfer.wav) | Visitors come to Willow Town to see its old stone bridge. Brook Town is known for its gardens, and there are flowers near the river. |
| [english-pep5-lower-appendix-song-school-and-holiday-travel-transfer.wav](english-pep5-lower-appendix-song-school-and-holiday-travel-transfer.wav) | Take the underground to Elm Street station. From there, walk past the shops to the playing field. |
| [english-pep5-lower-appendix-song-proposals-and-agreement-transfer.wav](english-pep5-lower-appendix-song-proposals-and-agreement-transfer.wav) | Shall we take the boat in the morning? / No, let's not take the boat. What about meeting at the park gate at two? / Good idea. Let's all meet there at two. |
| [english-pep5-lower-appendix-story-phrasing-basic.wav](english-pep5-lower-appendix-story-phrasing-basic.wav) | After breakfast, / Ivor waited by the bus stop with a letter for Sal. |
| [english-pep5-lower-appendix-story-speaker-cues-basic.wav](english-pep5-lower-appendix-story-speaker-cues-basic.wav) | Lila called for Ben. / I'm here! / Ben was behind the tall display board. |

## 人教版 PEP 五年级上册附录诊断录音

下列听辨台词由 Knowhow 独立编写，以 Piper 1.8.0 和本页所列公有领域 LJSpeech 声线离线合成。文件为单声道、22,050 Hz、16 位 PCM WAV。歌曲题的配套录音是新的生活对话或叙述，用于迁移练习。 [五年级上册教材定位](../textbooks/english-primary-pep-grade5-upper.md) · [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 录音文件 | 台词 |
| --- | --- |
| [english-pep5-upper-appendix-festival-role-transfer.wav](english-pep5-upper-appendix-festival-role-transfer.wav) | I can design the programme for the show. I can't set up the lights. |
| [english-pep5-upper-appendix-ask-what-is-wrong-transfer.wav](english-pep5-upper-appendix-ask-what-is-wrong-transfer.wav) | I feel sad about our story. I can't find the last page. |
| [english-pep5-upper-appendix-subjects-on-a-weekday-transfer.wav](english-pep5-upper-appendix-subjects-on-a-weekday-transfer.wav) | On Tuesday we have English in the morning. The reading club is now in the afternoon. |
| [english-pep5-upper-appendix-order-food-politely-transfer.wav](english-pep5-upper-appendix-order-food-politely-transfer.wav) | I'd like beef and rice. Oh, can I have tofu instead of beef, please? Please keep the rice. |
| [english-pep5-upper-appendix-forecast-by-time-transfer.wav](english-pep5-upper-appendix-forecast-by-time-transfer.wav) | It's dry now. There will be heavy rain after lunch. We visit the museum at ten and paint in the park at two. |
| [english-pep5-upper-appendix-song-friends-and-actions-transfer.wav](english-pep5-upper-appendix-song-friends-and-actions-transfer.wav) | Lou plays a small drum at the club. Yan helps new pupils find their classrooms. |
| [english-pep5-upper-appendix-song-change-in-feelings-transfer.wav](english-pep5-upper-appendix-song-change-in-feelings-transfer.wav) | Nia was worried when the paper plane fell apart. She fixed its wing with tape. Then it flew across the hall, and she smiled. |
| [english-pep5-upper-appendix-song-learn-and-play-transfer.wav](english-pep5-upper-appendix-song-learn-and-play-transfer.wav) | On Wednesday morning we write our survey in class. After school, we practise running with our friends. |
| [english-pep5-upper-appendix-song-habit-record-and-advice-transfer.wav](english-pep5-upper-appendix-song-habit-record-and-advice-transfer.wav) | Over three evenings, Lou went to bed at her planned time every night. Yan forgot all three times. If you often forget, set one reminder for bedtime. |
| [english-pep5-upper-appendix-song-food-and-drinks-transfer.wav](english-pep5-upper-appendix-song-food-and-drinks-transfer.wav) | Please put the sandwiches on the snack tray. For drinks, we only need warm water this time. |
| [english-pep5-upper-appendix-song-landscape-and-location-transfer.wav](english-pep5-upper-appendix-song-landscape-and-location-transfer.wav) | There is a small pool by the wooden bridge. Below the hilltop, there is a place to stop and look at the valley. |

## 人教版 PEP 四年级下册附录诊断录音

台词由 Knowhow 独立编写，以 Piper 1.8.0 和本页所列公有领域 LJSpeech 音色合成，输出单声道、22,050 Hz、16 位 PCM WAV。歌曲入口使用同主题的新语段；语音题也复用先前已核对的重音、语调、意群与连读录音。斜线标出额外停顿。[各项原页](../textbooks/english-primary-pep-grade4-lower.md) · [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 录音文件 | 台词 |
| --- | --- |
| [english-pep4-lower-appendix-duty-and-help-transfer.wav](english-pep4-lower-appendix-duty-and-help-transfer.wav) | Jun is on duty today. He will wipe the tables. I am Mei. I can put the floor mats back. |
| [english-pep4-lower-appendix-ask-for-repetition-transfer.wav](english-pep4-lower-appendix-ask-for-repetition-transfer.wav) | Put the cloth by the window. Then leave the brush on the shelf by the door. |
| [english-pep4-lower-appendix-ask-for-clock-time-transfer.wav](english-pep4-lower-appendix-ask-for-clock-time-transfer.wav) | It's four o'clock now. We will tidy up at half past four. |
| [english-pep4-lower-appendix-offer-help-and-confirm-purchase-transfer.wav](english-pep4-lower-appendix-offer-help-and-confirm-purchase-transfer.wav) | Can I help you? / Yes. I like the blue shirt, not the yellow one. I'll take the blue shirt. |
| [english-pep4-lower-appendix-ask-what-animals-transfer.wav](english-pep4-lower-appendix-ask-what-animals-transfer.wav) | What animals do you have on the farm? / We have goats and ducks. |
| [english-pep4-lower-appendix-pass-the-right-item-transfer.wav](english-pep4-lower-appendix-pass-the-right-item-transfer.wav) | Could you pass me the spoon, please? The bowl is already here. |
| [english-pep4-lower-appendix-song-class-rules-transfer.wav](english-pep4-lower-appendix-song-class-rules-transfer.wav) | Put your cards on the desk first. Don't talk while another group is speaking. |
| [english-pep4-lower-appendix-song-family-rules-transfer.wav](english-pep4-lower-appendix-song-family-rules-transfer.wav) | Before dinner, put the magazines away. After dinner, help your family with the plates. |
| [english-pep4-lower-appendix-song-time-for-school-transfer.wav](english-pep4-lower-appendix-song-time-for-school-transfer.wav) | It's time to go to the reading room at eight. It's time for art at nine. |
| [english-pep4-lower-appendix-song-ask-price-and-try-on-transfer.wav](english-pep4-lower-appendix-song-ask-price-and-try-on-transfer.wav) | How much is this scarf? / It's ten yuan. / Thank you. Can I try on that hat? |
| [english-pep4-lower-appendix-song-farm-count-by-location-transfer.wav](english-pep4-lower-appendix-song-farm-count-by-location-transfer.wav) | We counted nine ducks by the pond and six ducks in the shed. Seven chickens were out in the yard. |
| [english-pep4-lower-appendix-song-farm-work-and-purpose-transfer.wav](english-pep4-lower-appendix-song-farm-work-and-purpose-transfer.wav) | Pour water onto the soil around the roots. Put the ripe plums into the basket. Later, feed the goats. |
| [english-pep4-lower-appendix-word-stress-basic.wav](english-pep4-lower-appendix-word-stress-basic.wav) | Market. / Today. |

## 人教版 PEP 四年级上册附录诊断录音

八段台词由 Knowhow 独立编写，以 Piper 1.8.0 和公有领域 LJSpeech 音色离线合成。文件为单声道、22,050 Hz、16 位 PCM WAV。歌曲入口的录音用于同主题的迁移练习。[教材与分项对照](../textbooks/english-primary-pep-grade4-upper.md) · [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音台词 |
| --- | --- |
| `english-pep4-upper-appendix-song-home.wav` | Lou and Bo put the cups away together. After that, Lou tidies her shelf, and Bo tidies his shelf. |
| `english-pep4-upper-appendix-song-friends.wav` | An likes drawing. Bo likes drawing and football. A new pupil is looking for a game to join. |
| `english-pep4-upper-appendix-song-community.wav` | There are many flowers in our community garden. The library is open for book loans. The bus stop is between them. |
| `english-pep4-upper-appendix-song-helping.wav` | At nine, the park team needs help sorting tools. At three, the team will water young trees. Ali is free only in the morning and is good at putting tools in order. |
| `english-pep4-upper-appendix-song-weather.wav` | It is raining this morning, and the field is wet. The reading room is open. The forecast says the rain may stop this afternoon. |
| `english-pep4-upper-appendix-song-wear.wav` | It's cold, and the rain will still be falling when we walk home. Choose two things from the shelf: a warm coat, a thin T-shirt, sunglasses and an umbrella. |
| `english-pep4-upper-appendix-expression-singing-now.wav` | Tao is in the hall with Class Two. They are singing together now. Class One will sing outside later. |
| `english-pep4-upper-appendix-expression-phone.wav` | Hello, Lin speaking. I'm in Harbin. It's snowing here. Hi, Lin. This is Min in Chengdu. It's cloudy here. |

## 人教版 PEP 三年级上册附录诊断录音

以下 39 段是 Knowhow 独立编写的同主题口语、选词听辨与逐字母短句。采用 Piper 1.8.0 与公有领域 LJSpeech 声线离线合成，输出单声道、22,050 Hz、16 位 PCM WAV。逐字母录音的 Z 读作 zed，原有歌谣练习中也保留了 zee 的读法。[教材与分项对照](../textbooks/english-primary-pep-grade3-upper.md) · [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音台词 |
| --- | --- |
| `english-pep3-upper-appendix-song-meet-transfer.wav` | Hello, I'm May. It's good to meet you. Shall we play this board game together? |
| `english-pep3-upper-appendix-song-family-transfer.wav` | My sister is in the kitchen. My dad is in the garden. My mum is near the door. |
| `english-pep3-upper-appendix-song-finger-family-transfer.wav` | Put Grandpa on the left, Grandma in the middle, and Dad on the right. |
| `english-pep3-upper-appendix-song-animal-transfer.wav` | A small animal is inside. It says meow. The dog is outside by the gate. |
| `english-pep3-upper-appendix-song-plants-transfer.wav` | We water the tree when the soil is dry. In summer, the tree gives us shade. We can sit under it. |
| `english-pep3-upper-appendix-song-signals-transfer.wav` | In our art game, a red card means change your brush. A green card means stop for a moment. You see the red card. |
| `english-pep3-upper-appendix-song-numbers-transfer.wav` | I'm seven years old. I have three pencils in my bag. |
| `english-pep3-upper-appendix-chant-position-2-basic.wav` | Egg. Red. |
| `english-pep3-upper-appendix-chant-position-2-transfer.wav` | Fan. Leaf. Gum. Dog. |
| `english-pep3-upper-appendix-chant-position-4-basic.wav` | Hop. Cup. Cat. |
| `english-pep3-upper-appendix-chant-position-4-transfer.wav` | Moon. Rain. Map. |
| `english-pep3-upper-appendix-chant-position-5-basic.wav` | Top. Pet. |
| `english-pep3-upper-appendix-chant-position-5-transfer.wav` | Sun. But. Bun. |
| `english-pep3-upper-appendix-alphabet-a-transfer.wav` | The label is A. |
| `english-pep3-upper-appendix-alphabet-b-transfer.wav` | The label is B. |
| `english-pep3-upper-appendix-alphabet-c-transfer.wav` | The label is C. |
| `english-pep3-upper-appendix-alphabet-d-transfer.wav` | The label is D. |
| `english-pep3-upper-appendix-alphabet-e-transfer.wav` | The label is E. |
| `english-pep3-upper-appendix-alphabet-f-transfer.wav` | The label is F. |
| `english-pep3-upper-appendix-alphabet-g-transfer.wav` | The label is G. |
| `english-pep3-upper-appendix-alphabet-h-transfer.wav` | The label is H. |
| `english-pep3-upper-appendix-alphabet-i-transfer.wav` | The label is I. |
| `english-pep3-upper-appendix-alphabet-j-transfer.wav` | The label is J. |
| `english-pep3-upper-appendix-alphabet-k-transfer.wav` | The label is K. |
| `english-pep3-upper-appendix-alphabet-l-transfer.wav` | The label is L. |
| `english-pep3-upper-appendix-alphabet-m-transfer.wav` | The label is M. |
| `english-pep3-upper-appendix-alphabet-n-transfer.wav` | The label is N. |
| `english-pep3-upper-appendix-alphabet-o-transfer.wav` | The label is O. |
| `english-pep3-upper-appendix-alphabet-p-transfer.wav` | The label is P. |
| `english-pep3-upper-appendix-alphabet-q-transfer.wav` | The label is Q. |
| `english-pep3-upper-appendix-alphabet-r-transfer.wav` | The label is R. |
| `english-pep3-upper-appendix-alphabet-s-transfer.wav` | The label is S. |
| `english-pep3-upper-appendix-alphabet-t-transfer.wav` | The label is T. |
| `english-pep3-upper-appendix-alphabet-u-transfer.wav` | The label is U. |
| `english-pep3-upper-appendix-alphabet-v-transfer.wav` | The label is V. |
| `english-pep3-upper-appendix-alphabet-w-transfer.wav` | The label is W. |
| `english-pep3-upper-appendix-alphabet-x-transfer.wav` | The label is X. |
| `english-pep3-upper-appendix-alphabet-y-transfer.wav` | The label is Y. |
| `english-pep3-upper-appendix-alphabet-z-transfer.wav` | The label is Z. |

## 人教版 PEP 三年级下册附录诊断录音

以下 12 段使用 Knowhow 独立编写的口语或听辨脚本，以 Piper 1.8.0 和公有领域 LJSpeech 音色离线合成。两组核实与确认录音分别由同一句合成语音生成，采用 Praat 调整末段音高并实际复测升降。格式为单声道、22,050 Hz、16 位 PCM WAV。[教材与分项对照](../textbooks/english-primary-pep-grade3-lower.md) · [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音台词 |
| --- | --- |
| `english-pep3-lower-appendix-song-introductions-transfer.wav` | Hi, I'm Lin. I'm from China. There are two seats here. Please sit down. Hello, I'm Bo. I'm from Canada. |
| `english-pep3-lower-appendix-song-show-feelings-transfer.wav` | Rui is happy and sings a short song. Min feels happy too. Min draws a picture to show it. |
| `english-pep3-lower-appendix-song-loan-transfer.wav` | Can I use your paper and your pencil, please? You can take some paper. I still need my pencil. |
| `english-pep3-lower-appendix-song-offering-transfer.wav` | Would you like rice and soup? Yes, please. Some juice too? No juice for now, thank you. |
| `english-pep3-lower-appendix-song-reuse-transfer.wav` | I can use this old box for my pencils. I will keep these books and read them again. |
| `english-pep3-lower-appendix-song-bus-transfer.wav` | Eighteen people are on the bus. Four get off at the park. At the next stop, two people get on. |
| `english-pep3-lower-appendix-expr-more-than-one-way-transfer.wav` | Li waves to a new friend. Nia writes a short hello card for her new partner. |
| `english-pep3-lower-appendix-expr-where-old-item-transfer.wav` | Is my ruler on the table? No, it isn't. I put it in the schoolbag with the pencils. |
| `english-pep3-lower-appendix-pron-stress-basic.wav` | Paper. Giraffe. Family. Banana. |
| `english-pep3-lower-appendix-pron-stress-transfer.wav` | Teacher. Away. Elephant. Computer. |
| `english-pep3-lower-appendix-pron-melody-basic.wav` | On the shelf. / On the shelf. 第一遍升、第二遍降。 |
| `english-pep3-lower-appendix-pron-melody-transfer.wav` | In the box. / In the box. 第一遍降、第二遍升。 |

## 人教版 PEP 六年级下册（2013 年审定）诊断录音

150 段独立编写的练习用 Piper 1.9.0 和 Cori medium 英式音色离线合成，输出单声道、22,050 Hz、16 位 PCM WAV。音色使用 Cori Samuel 的 LibriVox 朗读，来自 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集。词尾 -y 的目标音 /i/ 和词尾 er 的目标音 /ə/ 在相应范例中显式指定。课程中歌曲的素材仅用于选练主题定位，配音为另编的口语或听辨练习。 [教材对照](../textbooks/english-primary-pep-grade6-lower-2013.md) · [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 录音文件 | 原创录音脚本 |
| --- | --- |
| `english-pep6-lower-2013-facility-listen-basic.wav` | There was a small field before. Now we have a new gym. The dining hall is still old. |
| `english-pep6-lower-2013-facility-listen-transfer.wav` | There was grass here before. We now play badminton in a hall built on this site. |
| `english-pep6-lower-2013-farewell-chant-basic.wav` | Our last club day is Friday. I hope to see you there. Thank you for helping me this term. |
| `english-pep6-lower-2013-farewell-chant-transfer.wav` | We meet on Thursday. Could you bring the paper stars? Thank you, and good luck at your new school. |
| `english-pep6-lower-2013-listen-height-basic.wav` | Lina is one metre fifty. Eva is one metre forty-six. Lina is taller. |
| `english-pep6-lower-2013-listen-height-transfer.wav` | Jo wears size thirty-six. Mel wears size thirty-four. Jo's bag weighs three kilograms and Mel's bag weighs four. |
| `english-pep6-lower-2013-museum-listen-basic.wav` | The first model is a small bird. The second is a tall animal. The second model is taller than the first. |
| `english-pep6-lower-2013-museum-listen-transfer.wav` | The first animal eats fruit. It is taller than the second. The second animal eats leaves. |
| `english-pep6-lower-2013-past-listening-basic.wav` | On Saturday, we played a board game. On Sunday, we read a comic. |
| `english-pep6-lower-2013-past-listening-transfer.wav` | On Saturday morning I walked to the lake. On Sunday it rained, so I drew at home. |
| `english-pep6-lower-2013-person-change-basic.wav` | In this old class photo I was very quiet. Now I give the welcome talk every week. |
| `english-pep6-lower-2013-person-change-transfer.wav` | I couldn't skate when I was little. Now I practise every Saturday with my aunt. |
| `english-pep6-lower-2013-phone-accident-basic.wav` | I'm at home now. I fell on the way to the station, but my knee feels better. |
| `english-pep6-lower-2013-phone-accident-transfer.wav` | Hi. Jin is at home today. Jin hurt a foot yesterday, but says it is better now. |
| `english-pep6-lower-2013-race-listen-basic.wav` | Before the race, Rae drank some water. Then she ran to the corner. |
| `english-pep6-lower-2013-race-listen-transfer.wav` | They walked to the school gate. Then they ran around the field. They did not play football. |
| `english-pep6-lower-2013-school-visit-audio-basic.wav` | My old school had a playground and a gate, but there was no computer room. |
| `english-pep6-lower-2013-school-visit-audio-transfer.wav` | In two thousand and ten, there was no science room. Now there is one next to the library. |
| `english-pep6-lower-2013-song-holiday-basic.wav` | Where did you go on your break? I went to a lake. What did you do? I drew a picture. |
| `english-pep6-lower-2013-song-holiday-transfer.wav` | Where did you go? I went to the pier. What did you see? I saw fishing boats, but I did not see any buses. |
| `english-pep6-lower-2013-sound-a-e-basic.wav` | cake. make. muck. |
| `english-pep6-lower-2013-sound-a-e-transfer.wav` | cake. got. gate. |
| `english-pep6-lower-2013-sound-ai-basic.wav` | rain. mail. mill. |
| `english-pep6-lower-2013-sound-ai-transfer.wav` | rain. pin. pain. |
| `english-pep6-lower-2013-sound-al-basic.wav` | ball. wall. well. |
| `english-pep6-lower-2013-sound-al-transfer.wav` | ball. tell. tall. |
| `english-pep6-lower-2013-sound-ar-basic.wav` | car. card. cord. |
| `english-pep6-lower-2013-sound-ar-transfer.wav` | car. pork. park. |
| `english-pep6-lower-2013-sound-ay-basic.wav` | day. way. why. |
| `english-pep6-lower-2013-sound-ay-transfer.wav` | day. sigh. say. |
| `english-pep6-lower-2013-sound-b-basic.wav` | boat. belt. pear. |
| `english-pep6-lower-2013-sound-b-transfer.wav` | boat. kite. bike. |
| `english-pep6-lower-2013-sound-br-basic.wav` | bread. brush. blush. |
| `english-pep6-lower-2013-sound-br-transfer.wav` | bread. prick. brick. |
| `english-pep6-lower-2013-sound-c-basic.wav` | coat. cup. city. |
| `english-pep6-lower-2013-sound-c-transfer.wav` | coat. cent. corn. |
| `english-pep6-lower-2013-sound-ch-basic.wav` | chair. chip. ship. |
| `english-pep6-lower-2013-sound-ch-transfer.wav` | chair. hat. chat. |
| `english-pep6-lower-2013-sound-cl-basic.wav` | clock. clap. cap. |
| `english-pep6-lower-2013-sound-cl-transfer.wav` | clock. lay. clay. |
| `english-pep6-lower-2013-sound-d-basic.wav` | day. doll. tall. |
| `english-pep6-lower-2013-sound-d-transfer.wav` | day. keep. deep. |
| `english-pep6-lower-2013-sound-ea-basic.wav` | tea. seat. set. |
| `english-pep6-lower-2013-sound-ea-transfer.wav` | tea. loaf. leaf. |
| `english-pep6-lower-2013-sound-ee-basic.wav` | see. feet. fit. |
| `english-pep6-lower-2013-sound-ee-transfer.wav` | see. met. meet. |
| `english-pep6-lower-2013-sound-end-e-basic.wav` | me. he. met. |
| `english-pep6-lower-2013-sound-end-e-transfer.wav` | me. shell. she. |
| `english-pep6-lower-2013-sound-end-y-basic.wav` | happy. puppy. pup. |
| `english-pep6-lower-2013-sound-end-y-transfer.wav` | happy. sill. silly. |
| `english-pep6-lower-2013-sound-er-basic.wav` | teacher. sister. sisters. |
| `english-pep6-lower-2013-sound-er-transfer.wav` | teacher. farm. farmer. |
| `english-pep6-lower-2013-sound-f-basic.wav` | food. fan. van. |
| `english-pep6-lower-2013-sound-f-transfer.wav` | food. beet. feet. |
| `english-pep6-lower-2013-sound-g-basic.wav` | game. goat. gentle. |
| `english-pep6-lower-2013-sound-g-transfer.wav` | game. jet. gate. |
| `english-pep6-lower-2013-sound-gr-basic.wav` | green. grape. cape. |
| `english-pep6-lower-2013-sound-gr-transfer.wav` | green. glow. grow. |
| `english-pep6-lower-2013-sound-h-basic.wav` | home. heel. eel. |
| `english-pep6-lower-2013-sound-h-transfer.wav` | home. ill. hill. |
| `english-pep6-lower-2013-sound-i-e-basic.wav` | bike. kite. kit. |
| `english-pep6-lower-2013-sound-i-e-transfer.wav` | bike. red. ride. |
| `english-pep6-lower-2013-sound-ir-basic.wav` | bird. shirt. short. |
| `english-pep6-lower-2013-sound-ir-transfer.wav` | bird. dart. dirt. |
| `english-pep6-lower-2013-sound-j-basic.wav` | jam. join. coin. |
| `english-pep6-lower-2013-sound-j-transfer.wav` | jam. goose. juice. |
| `english-pep6-lower-2013-sound-k-basic.wav` | kite. key. tea. |
| `english-pep6-lower-2013-sound-k-transfer.wav` | kite. knit. kit. |
| `english-pep6-lower-2013-sound-l-basic.wav` | leaf. lane. rain. |
| `english-pep6-lower-2013-sound-l-transfer.wav` | leaf. night. light. |
| `english-pep6-lower-2013-sound-m-basic.wav` | map. moon. noon. |
| `english-pep6-lower-2013-sound-m-transfer.wav` | map. nail. mail. |
| `english-pep6-lower-2013-sound-n-basic.wav` | nose. net. met. |
| `english-pep6-lower-2013-sound-n-transfer.wav` | nose. light. night. |
| `english-pep6-lower-2013-sound-ng-basic.wav` | sing. ring. rinse. |
| `english-pep6-lower-2013-sound-ng-transfer.wav` | sing. lawn. long. |
| `english-pep6-lower-2013-sound-nk-basic.wav` | pink. think. thin. |
| `english-pep6-lower-2013-sound-nk-transfer.wav` | pink. bang. bank. |
| `english-pep6-lower-2013-sound-o-e-basic.wav` | home. note. not. |
| `english-pep6-lower-2013-sound-o-e-transfer.wav` | home. rise. rose. |
| `english-pep6-lower-2013-sound-oo-food-basic.wav` | food. room. roam. |
| `english-pep6-lower-2013-sound-oo-food-transfer.wav` | food. pull. pool. |
| `english-pep6-lower-2013-sound-oo-foot-basic.wav` | book. look. lock. |
| `english-pep6-lower-2013-sound-oo-foot-transfer.wav` | book. food. foot. |
| `english-pep6-lower-2013-sound-or-aw-basic.wav` | fork. horse. house. |
| `english-pep6-lower-2013-sound-or-aw-transfer.wav` | fork. farm. form. |
| `english-pep6-lower-2013-sound-or-er-basic.wav` | word. work. walk. |
| `english-pep6-lower-2013-sound-or-er-transfer.wav` | word. walled. world. |
| `english-pep6-lower-2013-sound-ou-basic.wav` | cloud. loud. load. |
| `english-pep6-lower-2013-sound-ou-transfer.wav` | cloud. moth. mouth. |
| `english-pep6-lower-2013-sound-ow-goat-basic.wav` | slow. grow. grew. |
| `english-pep6-lower-2013-sound-ow-goat-transfer.wav` | slow. shower. show. |
| `english-pep6-lower-2013-sound-ow-mouth-basic.wav` | cow. down. dawn. |
| `english-pep6-lower-2013-sound-ow-mouth-transfer.wav` | cow. born. brown. |
| `english-pep6-lower-2013-sound-p-basic.wav` | pear. pan. ban. |
| `english-pep6-lower-2013-sound-p-transfer.wav` | pear. bin. pin. |
| `english-pep6-lower-2013-sound-pl-basic.wav` | plant. plate. late. |
| `english-pep6-lower-2013-sound-pl-transfer.wav` | plant. peas. please. |
| `english-pep6-lower-2013-sound-qu-basic.wav` | quick. queen. keen. |
| `english-pep6-lower-2013-sound-qu-transfer.wav` | quick. kilt. quilt. |
| `english-pep6-lower-2013-sound-r-basic.wav` | room. red. led. |
| `english-pep6-lower-2013-sound-r-transfer.wav` | room. wide. ride. |
| `english-pep6-lower-2013-sound-s-basic.wav` | sun. sip. zip. |
| `english-pep6-lower-2013-sound-s-transfer.wav` | sun. zoo. soup. |
| `english-pep6-lower-2013-sound-sh-basic.wav` | shop. ship. chip. |
| `english-pep6-lower-2013-sound-sh-transfer.wav` | shop. sell. shell. |
| `english-pep6-lower-2013-sound-short-a-basic.wav` | bag. map. mop. |
| `english-pep6-lower-2013-sound-short-a-transfer.wav` | bag. cup. cap. |
| `english-pep6-lower-2013-sound-short-e-basic.wav` | bed. pen. pin. |
| `english-pep6-lower-2013-sound-short-e-transfer.wav` | bed. not. net. |
| `english-pep6-lower-2013-sound-short-i-basic.wav` | sit. lid. led. |
| `english-pep6-lower-2013-sound-short-i-transfer.wav` | sit. feet. fit. |
| `english-pep6-lower-2013-sound-short-o-basic.wav` | pot. hot. hat. |
| `english-pep6-lower-2013-sound-short-o-transfer.wav` | pot. luck. lock. |
| `english-pep6-lower-2013-sound-short-u-basic.wav` | bus. cup. cap. |
| `english-pep6-lower-2013-sound-short-u-transfer.wav` | bus. dock. duck. |
| `english-pep6-lower-2013-sound-t-basic.wav` | tea. ten. den. |
| `english-pep6-lower-2013-sound-t-transfer.wav` | tea. down. town. |
| `english-pep6-lower-2013-sound-th-voiced-basic.wav` | this. that. sat. |
| `english-pep6-lower-2013-sound-th-voiced-transfer.wav` | this. thick. those. |
| `english-pep6-lower-2013-sound-th-voiceless-basic.wav` | thin. think. sink. |
| `english-pep6-lower-2013-sound-th-voiceless-transfer.wav` | thin. this. thumb. |
| `english-pep6-lower-2013-sound-u-e-basic.wav` | cute. cube. cub. |
| `english-pep6-lower-2013-sound-u-e-transfer.wav` | cute. male. mule. |
| `english-pep6-lower-2013-sound-ur-basic.wav` | turn. hurt. heart. |
| `english-pep6-lower-2013-sound-ur-transfer.wav` | turn. call. curl. |
| `english-pep6-lower-2013-sound-v-basic.wav` | van. vet. fat. |
| `english-pep6-lower-2013-sound-v-transfer.wav` | van. fine. vine. |
| `english-pep6-lower-2013-sound-w-basic.wav` | wet. wall. ball. |
| `english-pep6-lower-2013-sound-w-transfer.wav` | wet. rake. wake. |
| `english-pep6-lower-2013-sound-wh-h-basic.wav` | who. whole. while. |
| `english-pep6-lower-2013-sound-wh-h-transfer.wav` | who. whale. whose. |
| `english-pep6-lower-2013-sound-wh-w-basic.wav` | when. white. who. |
| `english-pep6-lower-2013-sound-wh-w-transfer.wav` | when. whole. wheel. |
| `english-pep6-lower-2013-sound-x-basic.wav` | box. fox. rock. |
| `english-pep6-lower-2013-sound-x-transfer.wav` | box. sick. six. |
| `english-pep6-lower-2013-sound-y-basic.wav` | yard. yet. net. |
| `english-pep6-lower-2013-sound-y-transfer.wav` | yard. sung. young. |
| `english-pep6-lower-2013-sound-z-basic.wav` | zoo. zero. seal. |
| `english-pep6-lower-2013-sound-z-transfer.wav` | zoo. sip. zip. |
| `english-pep6-lower-2013-travel-check-basic.wav` | At the farm, Rae fed ducks from the marked area with the feed the guide gave her. She did not ride a horse. |
| `english-pep6-lower-2013-travel-check-transfer.wav` | Moss's group found the missing clue on Sunday. They finished the map together. That made the weekend great. |
| `english-pep6-lower-2013-travel-talk-basic.wav` | We went to the park by bus. My brother took a taxi to work. |
| `english-pep6-lower-2013-travel-talk-transfer.wav` | I went to the coast by train with Dad. I bought a card for my cousin and a map for myself. |
| `english-pep6-lower-2013-weekend-call-basic.wav` | It's Saturday. We can visit my brother tomorrow. I'll call my aunt now to check the time. |
| `english-pep6-lower-2013-weekend-call-transfer.wav` | It's Sunday. Is the match today? No, it's on Monday. I'll call Dan this afternoon to check the start time. |
| `english-pep6-lower-2013-weekend-choices-basic.wav` | Let’s go walking first. But I need socks. All right. We can buy socks first and walk later. |
| `english-pep6-lower-2013-weekend-choices-transfer.wav` | Shall we meet at the field? I need a water bottle from the shop. OK. Meet at the shop first. |
| `english-pep6-lower-2013-weekend-health-basic.wav` | Lee wanted to see the film. But Lee had a cold and slept at home instead. |
| `english-pep6-lower-2013-weekend-health-transfer.wav` | Kit had a sore throat last night. Kit stayed home and rested. The football match was just a plan. |

## 译林版初中英语九年级下册（2013 年审定）诊断录音

新增 10 段为独立编写的听说练习，用 Piper 1.9.0 和 Cori medium 英式音色离线合成，文件为单声道、22,050 Hz、16 位 PCM WAV。声音素材来自 Cori Samuel 的 LibriVox 朗读，属于 Bakhturina、Lavrukhin、Ginsburg 与 Zhang 的 NVIDIA Hi-Fi TTS 数据集。另一段 read 听辨沿用项目已核录音。 [教材对照](../textbooks/english-junior-yilin-grade9-lower-2013.md) · [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/cori/medium/MODEL_CARD) · [数据集与署名](https://www.openslr.org/109/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

| 录音文件 | 原创脚本 |
| --- | --- |
| `english-yilin9-lower-2013-call-summary-basic.wav` | Please hold. I'll put you through to the service desk. We haven't changed your show ticket. |
| `english-yilin9-lower-2013-call-summary-transfer.wav` | The service desk now has your fault report. We haven't set a callback time yet, and no repair has been made. |
| `english-yilin9-lower-2013-curie-cards-basic.wav` | The notes began in May. The team gave its first talk in June. The exhibition opened in July. |
| `english-yilin9-lower-2013-curie-cards-transfer.wav` | Chen recorded the tests. Yao checked the final figures. A later poster included the names of both. |
| `english-yilin9-lower-2013-japan-itinerary-basic.wav` | On Monday we visit the market. On Tuesday we visit the harbour. The garden is on Wednesday. |
| `english-yilin9-lower-2013-japan-itinerary-transfer.wav` | We were going to the garden on Thursday. The plan has changed. Thursday is for the science centre; on Friday we'll go to the garden. |
| `english-yilin9-lower-2013-mars-audio-views-basic.wav` | The plan has room for a lab. My main worry is getting a steady water supply for everyone. |
| `english-yilin9-lower-2013-mars-audio-views-transfer.wav` | Mina says the extra space would help the team. Theo is worried that repairs may take a long time. |
| `english-yilin9-lower-2013-show-details-basic.wav` | The robot show opens on Saturday. Hall B is next to the library. You can book a free ticket. |
| `english-yilin9-lower-2013-show-details-transfer.wav` | The original slot was Saturday at four. It has moved to Sunday at two. We still meet in Hall B. The booking is free. |

## 译林版初中英语九年级上册 Workbook 听辨

16 段为 Knowhow 独立编写的英语听辨练习，使用 Piper 1.9.0 和 LJSpeech medium 合成，格式为单声道 22,050 Hz、16 位 PCM WAV。人名和时间用于虚构练习。[音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 音频 | 原创脚本 |
| --- | --- |
| `english-yilin9-upper-workbook-u1-b1-basic.wav` | At sixteen, Daniel began repairing donated bicycles. He graduated from a technical college at twenty-two. At twenty-five he joined a transport charity as a mechanic. At eighteen, Mina began helping with a local radio show. At twenty-four she earned a degree in journalism. At twenty-seven she became a producer at a community station. |
| `english-yilin9-upper-workbook-u1-b1-transfer.wav` | Nadia first explored gardening at fourteen. At twenty-one she earned a degree in biology. Three years later she joined a city park as an education officer. Amir left a design college at twenty-three. He started working at a design workshop at thirty, after spending seven years as a carpenter. |
| `english-yilin9-upper-workbook-u2-b1-basic.wav` | The school support site has four sections. In Everyday Questions you can read answers about school and family routines. Practice Lab offers short activities for building confidence. Peer Forum lets you discuss friendship with other students. In Talk to Staff, you can arrange a private meeting with a member of staff; it is not a public discussion. |
| `english-yilin9-upper-workbook-u2-b1-transfer.wav` | On the new support site, the Guides section has articles about family worries. Practice Room has activities such as rehearsing an introduction. Group Board is for sharing study tips, not private worries. To speak to a trained member of staff about a private concern, choose Make an Appointment. You do not need to post your concern first. |
| `english-yilin9-upper-workbook-u3-b1-basic.wav` | Liv admires a repair shop owner named Rose, who started a free workshop after finding that people were throwing away useful bicycles. Hao chose his neighbour Ted, who had difficulty walking after an illness but taught children to make maps of their street. Ted received an award for teaching; the award was not for his own maps. |
| `english-yilin9-upper-workbook-u3-b1-transfer.wav` | Kai chose the designer Maya because her low-cost reading lamps helped a group of evening students. Lin admires Ren. Ren broke his wrist and could not play guitar for months. He still wrote new music on paper and later performed it with his group. Lin did not mention an award. |
| `english-yilin9-upper-workbook-u4-b1-basic.wav` | A museum volunteer named Pat used to work as a driver. She now takes books to two rural communities every Saturday. Last year she carried over two hundred borrowed books. Another volunteer, Ellis, collects oral histories. He interviewed thirteen residents over six months for a short documentary. |
| `english-yilin9-upper-workbook-u4-b1-transfer.wav` | Cam used to repair boats. For ten years he has run free weekend classes for teenagers who want to learn to repair everyday objects. A separate project is led by Noa, a photographer. Noa spent three months recording changes at an old station. The local exhibition used her photographs, not Cam’s repair work. |
| `english-yilin9-upper-workbook-u5-b1-basic.wav` | At six, Mei began taking piano lessons. At nine, she wrote her first piece. She played for visitors at a festival in Canada when she was twelve. She finished one short work in a single afternoon, but her longest piece took a whole year. She said repeated practice helped her improve. |
| `english-yilin9-upper-workbook-u5-b1-transfer.wav` | The composer Alex first performed in a school hall at the age of eleven. He started writing songs at thirteen. His first public concert outside his country was in Brazil. One song took a day to write, but the music for a stage play took seven months. He said feedback from musicians was as important as his early talent. |
| `english-yilin9-upper-workbook-u6-b1-basic.wav` | Lena will make a coloured pencil drawing of her street. Mei plans to paint swallows in ink. Arun will write a poem in regular script. Bea will write a short greeting in running script. The tasks are for an exhibition next month. |
| `english-yilin9-upper-workbook-u6-b1-transfer.wav` | June will paint an old bridge using watercolours. Leo is making an ink painting of bamboo. Hana will write a proverb in clerical script. Sam will write a short poem in running script. The organisers will display painting and calligraphy in separate rooms. |
| `english-yilin9-upper-workbook-u7-b1-basic.wav` | The imaginary Willow Studio opened in 2008. It released its first character in 2010. Two years later it made its first film with recorded dialogue. That film ran for eight minutes. The music was added after the voices had been recorded. |
| `english-yilin9-upper-workbook-u7-b1-transfer.wav` | The fictional Harbour Studio was founded in 2014. Its first major cartoon character appeared in 2016. A film with spoken dialogue followed in 2019. It ran for twelve minutes and used recorded music in one scene. Two earlier films had live piano at screenings but no recorded speech. |
| `english-yilin9-upper-workbook-u8-b1-basic.wav` | The fictional writer Lila Reed was born on the fifth of May in 1870. An aunt encouraged her to tell stories. At eighteen Lila wrote her first short story. Her first book appeared in her thirties under the words, By a Teacher. She died in 1943. Libraries began collecting her manuscripts many years later. |
| `english-yilin9-upper-workbook-u8-b1-transfer.wav` | The fictional writer Nolan Grey was born on the eighth of June in 1862. He started writing plays at fifteen and published his first novel in his twenties. The novel appeared under the name A Traveller, not Nolan Grey. He died in 1938. His early plays became well known only after a later public reading. |

## 鲁教人教五四学制八年级英语上册

以下八段录音使用 Knowhow 原创脚本，由 Piper 1.9.0 与 LJSpeech medium 声线合成。格式为单声道、22,050 Hz、16 位 PCM WAV。两段 read 的录音指定了目标读音。 [音色说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 录音脚本 |
| --- | --- |
| `english-lujiao54-g8-upper-save-alternatives-basic.wav` | Mei: My schoolbag will not close, and I am saving for the class trip. Sam: Is the zip the only problem? Mei: I think so. Sam: You could ask the repair shop about a new zip before buying another bag. |
| `english-lujiao54-g8-upper-save-alternatives-transfer.wav` | Mia: My bike needs a new part. I found a used bicycle for forty yuan, but I have not asked about fixing mine yet. I want to find the lower-cost option. What should I check? |
| `english-lujiao54-g8-upper-shop-save-dialogue-basic.wav` | Yi: The pens are half price this afternoon. Shall we look? Ann: We can look. I will keep my money for the workbook I need next week. Yi: All right. We won’t buy any today. |
| `english-lujiao54-g8-upper-shop-save-dialogue-transfer.wav` | Mina: This ball is on sale for eight yuan. Mark: I have twenty, but I need fourteen for my ferry ticket tomorrow. If I buy it now, I will be short. I’ll wait. |
| `english-lujiao54-g8-upper-shopping-interview-basic.wav` | Reporter: What do you usually do with your pocket money, Lin? Lin: I prefer to buy used novels. The stall opens on Saturdays. Reporter: Do you buy shoes or stamps there too? Lin: No, only books. |
| `english-lujiao54-g8-upper-shopping-interview-transfer.wav` | Host: What did you buy this weekend? Nia: I got a notebook on Sunday. I saw a bookmark that I liked, but I decided to wait until next week. Host: So only the notebook this week. Nia: Right. |
| `english-lujiao54-g8-upper-verb-read-basic.wav` | I read the first chapter every morning. |
| `english-lujiao54-g8-upper-verb-read-transfer.wav` | Yesterday, after dinner, I read the whole chapter. |

## 鲁教人教五四学制九年级全一册诊断录音

以下 6 段为独立撰写的诊断题录音，覆盖地标所属城市、旅行安排更新、文化物件及展品材料。用 Piper 1.9.0 的 LJSpeech (medium) 英语语音生成，采样率 22,050 Hz，单声道 16 位 PCM。 [Piper](https://github.com/OHF-Voice/piper1-gpl) · [语音模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

- `english-lujiao54-g9-travel-listen-basic.wav` — Our first plan was to meet at the west entrance at nine. The morning bus has been cancelled. Please meet at the east entrance at ten.
- `english-lujiao54-g9-travel-listen-transfer.wav` — We will meet by the river and visit the tower after lunch. The timetable says there is often a last bus at six, but I still need to ask whether it runs today.
- `english-lujiao54-g9-tower-listen-basic.wav` — Yellow Crane Tower is in Wuhan. Our group will visit Yueyang Tower in Yueyang on Friday. Tengwang Tower in Nanchang is on next month's list.
- `english-lujiao54-g9-tower-listen-transfer.wav` — At three, we planned to meet in the upper hall of the tower. That hall is closed today. Meet at the north gate of the riverside museum. The south gate is for staff only.
- `english-lujiao54-g9-symbol-listen-basic.wav` — The ballet programme goes in the performing arts section. Put the picture of the kite with outdoor activities, please. Let's use the chopsticks to introduce food culture.
- `english-lujiao54-g9-symbol-listen-transfer.wav` — The owner says this kite has a bamboo frame and a paper cover. She has not found the maker's name. The owner could not say what other groups used to make festival kites.

## 外研版高中英语必修第一册诊断录音

以下 12 段为独立撰写的校园计划、语言澄清、家庭道歉、同伴建议、动物保护辩论和气候生活比较的诊断台词。采用 Piper 1.9.0 和 LJSpeech (medium) 合成英语语音，单声道、22,050 Hz、16 位 PCM。 [Piper](https://github.com/OHF-Voice/piper1-gpl) · [语音模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

- `english-fltrp-senior-b1-school-plan-basic.wav` — Could we meet on Tuesday at four thirty? The music room is booked that afternoon, so let's move it to Wednesday. I can get there at four ten. Great. Wednesday at four ten works for both of us.
- `english-fltrp-senior-b1-school-plan-transfer.wav` — We have both agreed to meet at ten on Saturday, and Lina will bring the layout notes. The library is open. I still need to ask an administrator whether we are allowed to use the school printer. I will check that this afternoon.
- `english-fltrp-senior-b1-english-clarify-basic.wav` — Before the play, Sam said, break a leg. Lee asked, do you want me to get hurt? Sam replied, no, it's a way to wish a performer good luck.
- `english-fltrp-senior-b1-english-clarify-transfer.wav` — The editor asked for a rough draft by Friday. I wasn't sure whether rough referred to the appearance. She explained that she only needs a first version of the article. We will revise it together before anything is published.
- `english-fltrp-senior-b1-family-apology-basic.wav` — I'm sorry I left your notebook by the open window. The rain damaged it. I can replace it tomorrow. I'll bring a new notebook to your desk before class.
- `english-fltrp-senior-b1-family-apology-transfer.wav` — I'm sorry I wrote down the time incorrectly and we missed the visit. I understand why it mattered to you. Before the next outing, can we read the shared calendar together? Yes, let us both confirm the time in the calendar.
- `english-fltrp-senior-b1-friends-advice-basic.wav` — I'd like to practise speaking, but at lunch I help the younger pupils. What about asking the tutor for a short session after school? That might work. I'll ask whether there is an available room.
- `english-fltrp-senior-b1-friends-advice-transfer.wav` — We have already cancelled the first meeting. If you would like, you could send a short message before arranging another one. I can help you draft it, but it is up to you whether to send it now.
- `english-fltrp-senior-b1-animal-debate-basic.wav` — One centre reports that its veterinary team released five recovered birds last year. That is evidence about one rescue programme. We still need other records before claiming that all centres have the same results.
- `english-fltrp-senior-b1-animal-debate-transfer.wav` — Some visitors pass through the nesting area during the busiest hour. We propose a quiet period, then count nest visits at comparable times in the same area. Record which zone we observed before drawing a conclusion.
- `english-fltrp-senior-b1-climate-audio-basic.wav` — At our coastal station, the June total was sixty millimetres of rain. Ten days had rainfall. The sixty is a depth in millimetres, not a count of days, and the note only covers June.
- `english-fltrp-senior-b1-climate-audio-transfer.wav` — Both places use local supplies when possible. In the northern settlement we visited, the outdoor growing season was shorter. At the coastal site the group observed, it lasted longer. We were comparing gardens, not recording the shopping habits of every resident.

## 外研版高中英语必修第二册诊断录音

以下 12 段独立编写的听辨材料覆盖食品标签、节庆邀请、体育访谈、观演安排、问路和礼貌澄清。采用 Piper 1.9.0 与 LJSpeech medium 合成，格式为单声道、22,050 Hz、16 位 PCM WAV。[语音模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

- `english-fltrp-senior-b2-food-persuasion-basic.wav` — The packet contains two servings. The label says six grams of sugar per serving. There is no separate sugar total for the whole packet.
- `english-fltrp-senior-b2-food-persuasion-transfer.wav` — You said you wanted the lower-sugar option. Orange drink contains seven grams of sugar per hundred millilitres. Apple drink contains eleven grams per hundred millilitres. The apple carton is smaller, but both labels can be compared for a hundred millilitres.
- `english-fltrp-senior-b2-festival-invitation-basic.wav` — Would you like to come to the paper lantern workshop on Sunday, the fifth of May? Let us meet at the museum at two. Yes, I would love to. We should still check whether a later bus will run after the workshop.
- `english-fltrp-senior-b2-festival-invitation-transfer.wav` — The outdoor meeting point has changed because of the rain. The craft event is still on. Can you meet me at ten at the covered entrance? I have all the details except whether visitors should bring anything.
- `english-fltrp-senior-b2-sports-interview-basic.wav` — The first time I went, I only watched practice from the riverbank. I went back the next spring because I wanted to train with my cousin. That was when I actually joined the team.
- `english-fltrp-senior-b2-sports-interview-transfer.wav` — In one drill, our team started more evenly after we counted the strokes aloud. I would suggest trying it during practice. The race itself had separate rules, and I did not observe how the other teams trained.
- `english-fltrp-senior-b2-performance-listen-basic.wav` — I still have both tickets for the same theatre. Did I say to meet at six? It should be six twenty. Six twenty, by the main door. The show starts at seven as planned.
- `english-fltrp-senior-b2-performance-listen-transfer.wav` — The ticket office says there are no seats left for the first show. Two seats may be booked for the later show. Before I confirm, please check whether your companion can still get to the later performance.
- `english-fltrp-senior-b2-directions-listen-basic.wav` — Start at the station entrance and face the river. Walk straight past the bus stop and over the small bridge. Use the entrance on the left just after the bridge.
- `english-fltrp-senior-b2-directions-listen-transfer.wav` — If you need to avoid steps, pass the first gate. The stairs there are not open to wheelchairs. Follow the canal path to the second gate. There is a ramp from that gate to the exhibition.
- `english-fltrp-senior-b2-polite-interruption-basic.wav` — The monitoring team recorded fifteen in July. Sorry to interrupt. Was that fifteen episodes or fifteen days with an episode? Thank you for checking. We were counting days with a recorded episode.
- `english-fltrp-senior-b2-polite-interruption-transfer.wav` — Our slide says twenty per cent. We counted all items from two collection bins, including bottles and paper. I have not said which group I used as the denominator. Before the report continues, what is a polite way to check that detail?

## 外研版高中英语必修第三册诊断录音

以下 12 段听辨台词为 Knowhow 独立编写，覆盖礼貌拒绝、志愿咨询、发明故事、艺术评价、公路旅行和天气预报。使用 Piper 1.9.0 与 LJSpeech medium 合成，单声道、22,050 Hz、16 位 PCM WAV。 [语音模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

- `english-fltrp-senior-b3-polite-refusal-basic.wav` — Could I borrow the microphone tonight and bring it back tomorrow? I’m afraid it cannot leave the building overnight. I can show you where to book a microphone on Friday.
- `english-fltrp-senior-b3-polite-refusal-transfer.wav` — Could we go through the draft at lunch? I cannot meet at lunch because I am on duty. I could read it after class tomorrow and send you a few comments.
- `english-fltrp-senior-b3-volunteer-enquiry-basic.wav` — I’m calling about the welcome team. Is there a requirement before I can join? Yes. You must attend one Friday briefing. The event itself is on Sunday, and the printed badges are optional.
- `english-fltrp-senior-b3-volunteer-enquiry-transfer.wav` — Did you receive my application for the museum? Yes, we received it yesterday. The supervisor has not assigned your shift yet. Please wait for a scheduling message before you plan your arrival.
- `english-fltrp-senior-b3-invention-story-basic.wav` — The first model caught and tore the paper. Next we kept the same paper and tried a rounded edge. The sheet moved through without tearing in that comparison.
- `english-fltrp-senior-b3-invention-story-transfer.wav` — The hinge worked through ten openings on our bench. We have not taken it outside. An outdoor test is the next step, because wind and dust may change how it works.
- `english-fltrp-senior-b3-contemporary-art-listen-basic.wav` — From my seat the display seemed much brighter after the light changed. The red and gold areas were suddenly easier to see. I didn’t walk to the other side, so I can only describe that seat.
- `english-fltrp-senior-b3-contemporary-art-listen-transfer.wav` — I agree that reusing the material was a good choice. But there is one thing I still find unclear. The pieces are arranged in such a way that I cannot tell where the work begins.
- `english-fltrp-senior-b3-road-trip-listen-basic.wav` — We were going to walk by the cliffs in the morning. A sign said the path was closed, so we went to the visitor centre instead. We still went to the riverside cafe in the afternoon.
- `english-fltrp-senior-b3-road-trip-listen-transfer.wav` — We planned a twenty-kilometre walk. On the first day we covered twelve kilometres, then stopped at the old mill. I have not told you the distance for the second day.
- `english-fltrp-senior-b3-weather-listen-basic.wav` — This morning the central station will have low cloud. The coastal area will be dry until afternoon. We expect heavy rain in the western hills during the evening, after six.
- `english-fltrp-senior-b3-weather-listen-transfer.wav` — Rain has stopped at our riverside station. A new band of rain is forecast after midnight. It may reach the riverside. That is the forecast, and no midnight observation is available yet.

## 外研版高中英语选择性必修第一册诊断录音

下列 12 段录音由 Knowhow 独立编写，用 Piper 1.3.0 和公有领域 LJSpeech medium 美式音色合成，为单声道、22,050 Hz、16 位 PCM WAV。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 原创脚本 |
| --- | --- |
| `english-fltrp-senior-s1-comic-radio-basic.wav` | On this week's radio show, Lila tells the same joke twice. First she runs straight through the ending. For the second version, she keeps the story and characters but pauses before the final word. Several listeners say they followed the second version more easily. |
| `english-fltrp-senior-s1-comic-radio-transfer.wav` | The host asks whether the joke always works. Lila says the workshop group laughed at the ending on Friday. The Saturday group understood the setup, but found the ending less funny. The host says she will report both reactions. |
| `english-fltrp-senior-s1-supportive-listening-basic.wav` | Sam says, I forgot my lines at rehearsal and I need a short break. Can we talk after dinner instead? Jo says, Of course. I can listen then, and we can decide together whether to change the plan. |
| `english-fltrp-senior-s1-supportive-listening-transfer.wav` | I have not agreed to give the report, Priya says. I want to check the equipment first. Alex replies, I can help on Friday if you would like. Let me know after you have read the club's instructions. |
| `english-fltrp-senior-s1-sports-role-listen-basic.wav` | On the school podcast, Mia says Nia is her sporting role model. Some people mention medals, but Mia gives a different example. Nia let younger players use her practice notes, then answered their questions after training. |
| `english-fltrp-senior-s1-sports-role-listen-transfer.wav` | One speaker backs a player with the fastest race time. The other backs a coach who pairs new players with experienced ones. They keep their different choices. Both say the volunteers who welcome new players deserve recognition. |
| `english-fltrp-senior-s1-art-audio-guide-basic.wav` | The guide says, you can see three folds in the paper. The light makes me think of a harbour, but that is my impression. In her notebook, the artist writes that she chose folded paper because the ridges could catch the light. |
| `english-fltrp-senior-s1-art-audio-guide-transfer.wav` | In the evening tour, the guide describes shadows moving across the wall. A visitor asks what the title means. The guide explains that the artist has not given a public explanation, and the guide will leave it open to discussion. |
| `english-fltrp-senior-s1-nature-podcast-basic.wav` | Our guest photographed a small plant in a garden yesterday. A listener asks if that proves the plant is native. The guest explains that one garden sighting shows where it was seen, while its native range needs different evidence. |
| `english-fltrp-senior-s1-nature-podcast-transfer.wav` | The presenter asks how widely the group searched. The guest answers that the team checked the same stream on two mornings and recorded the banks near the footbridge. Its report only describes those visits. |
| `english-fltrp-senior-s1-tourism-negotiation-basic.wav` | The guide proposes a shorter walk for the morning group. The ranger says the shorter option is possible provided visitors stay on the marked path, as the reed bed must remain undisturbed. The guide keeps the morning booking and agrees to pass on the rule. |
| `english-fltrp-senior-s1-tourism-negotiation-transfer.wav` | The group discussed opening two routes. In the end they agreed to try one smaller morning group on the marked route. The ranger will record what happens and all three members will review the observations after a week. |

## 外研版高中英语选择性必修第二册诊断录音

这 14 段英语录音由 Knowhow 独立编写，用 Piper 1.3.0 与 LJSpeech medium 音色合成。格式为单声道、22,050 Hz、16 位 PCM WAV。成长诗行的迁移题在“Then”之前加入一秒停顿，脚本中用全角斜线标出。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 原创脚本 |
| --- | --- |
| `english-fltrp-senior-s2-growing-poem-basic.wav` | If the bell rings, wait near the gate. If the lights dim, read the sign. Then ask the guide what comes next. |
| `english-fltrp-senior-s2-growing-poem-transfer.wav` | If the wind shakes the branches, keep looking. If the path turns back, check the map. ／ Then tell me why you chose to stay. |
| `english-fltrp-senior-s2-concern-and-encouragement-basic.wav` | Asha says she can reach rehearsal on time and has printed the programme. She is still worried that she will forget the first line of her introduction. Lee offers to rehearse just the opening with her. |
| `english-fltrp-senior-s2-concern-and-encouragement-transfer.wav` | Lee asks whether Thursday will work for practising the opening. Asha agrees. Lee adds that they could also record it, if the group wants to. Asha says they can ask about recording when the others arrive. |
| `english-fltrp-senior-s2-habits-interview-basic.wav` | The interviewer asks Jo whether she hands homework in late. Jo explains that she usually meets the deadline. By late, she means starting the work after the time she wrote in her plan. |
| `english-fltrp-senior-s2-habits-interview-transfer.wav` | Jo made a weekday list to see which days she started on time. She tells the interviewer that her list does not cover weekends. She recorded only her own starts, rather than the habits of anyone else. |
| `english-fltrp-senior-s2-community-comparison-listen-basic.wav` | The interviewer asks what happened upstairs before the shop moved. A local resident remembers that the room above the bookshop hosted a reading group. The ticket office was on another street, and the bicycle shop was across the road. |
| `english-fltrp-senior-s2-community-comparison-listen-transfer.wav` | A customer says the new reading room is her favourite place. The manager checks the dated room register, which lists space for twenty people. It does not record how many seats the old room had. |
| `english-fltrp-senior-s2-shared-initiatives-listen-basic.wav` | Two club leaders describe recent changes to their visitor information. They kept separate meeting plans and budgets. Both groups put a bilingual map by their main entrance to help people find the rooms. |
| `english-fltrp-senior-s2-shared-initiatives-listen-transfer.wav` | A reporter asks how many people tried the new signs. The organiser replies that the team observed only one session at each site. The current report cannot show what happened over a whole year. |
| `english-fltrp-senior-s2-ecosystem-doubt-listen-basic.wav` | One student compares the two flower visit counts. Her partner asks whether the two observation periods were equal. The first group watched for ten minutes, and the second group watched for twenty, so she questions the direct comparison. |
| `english-fltrp-senior-s2-ecosystem-doubt-listen-transfer.wav` | The students have not agreed about the cause of the difference. They agree to count the two sites for equal periods next time. They will also note the weather to make clear how the observations were made. |
| `english-fltrp-senior-s2-emergency-discussion-listen-basic.wav` | Two classmates read different messages about a venue closure. Both agree that they should tell the rest of the group where to find the current official notice. They ask the organiser to keep the original contact channel open. |
| `english-fltrp-senior-s2-emergency-discussion-listen-transfer.wav` | The staff message has not confirmed that the courtyard reopened. The group agrees to wait in the supervised area named in the earlier plan. One person will ask staff to check the update and report it to everyone. |

## 外研版高中英语选择性必修第三册诊断录音

以下 12 段英语听辨由 Knowhow 独立编写，用 Piper 1.3.0 与 LJSpeech medium 音色合成，采用单声道、22,050 Hz、16 位 PCM WAV。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 原创脚本 |
| --- | --- |
| `english-fltrp-senior-s3-speech-outline-basic.wav` | Today I’ll talk about our museum label test. Readers tried a crowded label and a spaced label. They found the date more quickly on the spaced label. We tested the labels on just one display. |
| `english-fltrp-senior-s3-speech-outline-transfer.wav` | The subject of this talk is the noticeboard in our rehearsal room. In the trial, the group that saw notices with clear symbols found the exit information sooner. The result tells us about this room; another hall could give a different result. |
| `english-fltrp-senior-s3-radio-gains-basic.wav` | Host: What did the museum's new cards achieve? Curator: Visitors still spent about the same time in the hall, but they asked fewer questions about where to go. Host: What source shows that? Curator: The desk staff kept a daily tally for a week. |
| `english-fltrp-senior-s3-radio-gains-transfer.wav` | Host: Did Noor make the cards? Producer: That was the designer's job. Noor reviewed our notes and spotted a date we had missed. I checked the date against the event records before the cards went out. |
| `english-fltrp-senior-s3-interview-memories-basic.wav` | Interviewer: What do you remember from the day your family moved? Grandmother: I remember seeing the suitcases in the hall. Granddaughter: I know the story from a letter she kept. I wasn't there that day. |
| `english-fltrp-senior-s3-interview-memories-transfer.wav` | Interviewer: Where did that detail come from? Grandfather: I remember getting on the bus, but I can't recall its color. Grandchild: The family letter says the neighbors shared a warm meal. It says nothing about how the bus looked. |
| `english-fltrp-senior-s3-future-dialogue-basic.wav` | Visitor: Is a reading window somewhere near the entrance? Host: By window I mean a period of time. Your reading window is from two until three, in the room on the left. Visitor: Thanks. I'll be there at two. |
| `english-fltrp-senior-s3-future-dialogue-transfer.wav` | Visitor: Does quiet mode mean I have to leave this desk? Host: You can stay and send text replies. The label means sound needs to be switched off. Visitor: I'll turn off the sound before replying. |
| `english-fltrp-senior-s3-practice-conversation-basic.wav` | Student: Do I need to buy a guide for the nature walk? Librarian: The leader will give you a guide. First check where the walk starts. It meets at the small gate beside the garden. |
| `english-fltrp-senior-s3-practice-conversation-transfer.wav` | Visitor: Do we begin by copying the object in the museum session? Assistant: No. There’s an introduction before the demonstration. You'll have a chance to make your own version later. Visitor: I see. I'll stay for the whole session. |
| `english-fltrp-senior-s3-blog-check-basic.wav` | Visitor: My draft says I saw the reeds beside the bridge. Guide: Those reeds were beside the south pond. You heard the birds by the bridge. Visitor: Thanks. I'll correct the location of the reeds. |
| `english-fltrp-senior-s3-blog-check-transfer.wav` | Gardener: That note has two versions. The first frost was by the pond, and I wrote it down on Tuesday. The plants by the school gate were still clear. Student: I'll keep Tuesday and the pond together in the final note. |

## 外研版高中英语选择性必修第四册诊断录音

以下 12 段听辨由 Knowhow 独立编写，用 Piper 1.3.0 与 LJSpeech medium 音色合成，采用单声道、22,050 Hz、16 位 PCM WAV。 [音色模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 原创脚本 |
| --- | --- |
| `english-fltrp-senior-s4-job-interview-basic.wav` | Interviewer. Which opening did you apply for? Candidate. The Saturday library assistant role. I can work from nine to noon on Saturdays. I saw the caretaker listing, but that shift is in the evening. |
| `english-fltrp-senior-s4-job-interview-transfer.wav` | Interviewer. What would help you label the display? Candidate. For our school exhibition, I checked the dates against the class register. I also helped hang the pictures. I would need weekday mornings free. |
| `english-fltrp-senior-s4-life-proverbs-basic.wav` | Student. Why bring my materials the day before? Coach. The early bird catches the worm. If they're ready, you won't miss the first chance to practise. Student. I'll put them by the door tonight. |
| `english-fltrp-senior-s4-life-proverbs-transfer.wav` | First speaker. What if another group asks for this room? Second speaker. We'll cross that bridge when we come to it. There's no conflict on the schedule now. We can talk to the organiser if a room problem really comes up. |
| `english-fltrp-senior-s4-exchange-interview-basic.wav` | Host. Why did you choose to visit the town? Guest. I wanted to learn how the local archive records its objects. I later worked with a student group on a map, something that wasn't part of my original plan. |
| `english-fltrp-senior-s4-exchange-interview-transfer.wav` | Host. What did you learn from the school group? Guest. They showed me how they use a shared glossary to explain local expressions. I shared one from my language and their history teacher helped us check the wording. |
| `english-fltrp-senior-s4-records-listening-basic.wav` | Member. Why am I limited to one item today? Clerk. The record lists an overdue item. You may still borrow one. The desk is open until five, so we can check the entry with you before then. |
| `english-fltrp-senior-s4-records-listening-transfer.wav` | Member. I returned that book on Monday, but the entry says Wednesday. Reviewer. Please send the checkout receipt showing the earlier return. I'll compare it with our register before replying. |
| `english-fltrp-senior-s4-mystery-interview-basic.wav` | Interviewer. What have you actually seen? Researcher. The markings appeared on two mornings. They could be from water or insects. We need another record before deciding between those explanations. |
| `english-fltrp-senior-s4-mystery-interview-transfer.wav` | Researcher. We heard the sound twice in the courtyard, but we don't know what caused it. Interviewer. Could you compare the times with wind direction and with when people used the room next to it? Researcher. Yes, those records might help. |
| `english-fltrp-senior-s4-space-opinions-listening-basic.wav` | Host. What is your expectation for this project? Guest. I hope another team can repeat the observation. We have one recording so far, and I want to see whether an independent record agrees. |
| `english-fltrp-senior-s4-space-opinions-listening-transfer.wav` | Host. What does the image actually tell us? Guest. It records light from a distant object. It doesn't tell us the exact cause of that light, or show any evidence that anyone lives near the source. |


## 沪教版五四学制英语九年级下册（2013 年审定）

本节为 Knowhow 独立编写并用 Piper 的 en_US-ljspeech-medium 合成的模拟对话与简报。文件为 22,050 Hz、单声道、16 位 PCM WAV。模型来源及条款见本文开头。

| 文件 | 独立编写的录音脚本 |
| --- | --- |
| `english-shanghai54-g9-lower-2013-silk-road-listening-basic.wav` | Our trade route began in a little town. The carts passed through the hills and stopped at the riverside market. At that market, the traders moved their goods from the carts onto boats. |
| `english-shanghai54-g9-lower-2013-silk-road-listening-transfer.wav` | We know the group changed pack animals at a roadside inn. The diary says they reached a coastal port. The record does not say which mountain pass they used. |
| `english-shanghai54-g9-lower-2013-culture-quiz-listen-basic.wav` | Here is our next question. It is about the old post office. Let me try that again. It is about the old library, the one beside the clock. Which room opened first? |
| `english-shanghai54-g9-lower-2013-culture-quiz-listen-transfer.wav` | Write down London as the place. Wait, I need to correct that. Our question is about the same activity, but it took place in Wales. Keep the activity and change the place on your score sheet. |
| `english-shanghai54-g9-lower-2013-environment-listen-basic.wav` | We first counted the empty wrappers near the club room. Next, we marked the boxes with labels. We left the boxes where they were so the next class could use them. |
| `english-shanghai54-g9-lower-2013-environment-listen-transfer.wav` | The pupils counted the used sheets first. Some still had a clean side. They put those sheets beside the printer to be used again. |
| `english-shanghai54-g9-lower-2013-asteroid-report-listen-basic.wav` | The observatory confirmed that it took a photograph on Tuesday. The team is still checking the width of the space rock. Friday's exhibition schedule has not been announced. |
| `english-shanghai54-g9-lower-2013-asteroid-report-listen-transfer.wav` | Our photograph still shows the same faint object. The next bulletin was due on Tuesday. Here is the latest change. The team will issue that bulletin on Wednesday instead. |
| `english-shanghai54-g9-lower-2013-table-tennis-notice-listen-basic.wav` | Our table tennis matches start on Friday. Please put your name on the list by the end of school on Wednesday. On Thursday morning we will post the match order. |
| `english-shanghai54-g9-lower-2013-table-tennis-notice-listen-transfer.wav` | An update for Friday. We are moving the matches from the south hall to the north hall. The first match will still start at four. Please wait by the north entrance. |
| `english-shanghai54-g9-lower-2013-table-tennis-results-listen-basic.wav` | In the first semi-final, Owen won eleven to nine against Leah. Owen will play in the final. Pia is helping to read out the results today. |
| `english-shanghai54-g9-lower-2013-table-tennis-results-listen-transfer.wav` | Mia won her semi-final. Eli also reached the final. The final result came in a few minutes ago. Eli won the final, eleven to eight. |
| `english-shanghai54-g9-lower-2013-eye-lecture-listen-basic.wav` | Our next slide shows a desk and the position of its lamp in a classroom. Look at where the light falls. You can ask about the example after the talk. |
| `english-shanghai54-g9-lower-2013-eye-lecture-listen-transfer.wav` | We planned to take questions during the final slide. We are changing that plan. Please leave written questions at the front desk when the talk is finished. |

## 冀教版八年级英语上册诊断录音

十八段录音由 Knowhow 独立写作台词，并使用合成配音。第一、二单元考查新学科与职业意向、活动变更和节日信息。第三至第五单元考查人物长处、学习困难和家庭分工。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao8-upper-new-subjects-listen-basic.wav` | I’m Nora. Design is new for me this term. I like building models. I might become an engineer one day, but I haven’t made up my mind. |
| `english-jijiao8-upper-new-subjects-listen-transfer.wav` | Tao speaking. I have started music technology this term. My friend Liv says she might work in radio later. She is still thinking about it. |
| `english-jijiao8-upper-after-class-listen-basic.wav` | The science lesson will take place as usual. After it finishes, please come to Room Six for the new group activity. |
| `english-jijiao8-upper-after-class-listen-transfer.wav` | We hope to start at four. Before anyone sends invitations, please check that the art room is free. I haven’t booked it yet. |
| `english-jijiao8-upper-festival-names-listen-basic.wav` | Our festival board shows two events. We displayed pictures of dragon boats earlier this year. For the Mid-Autumn Festival, we’re planning a lantern display in the hall. |
| `english-jijiao8-upper-festival-names-listen-transfer.wav` | In Tuesday’s session, pupils will explain Spring Festival greetings. They will show a card for each greeting. The other festivals will be covered another week. |
| `english-jijiao8-upper-festival-schedule-listen-basic.wav` | Here is an update about the lantern show. We’re moving it into the school hall because of the weather. It will still begin at six. |
| `english-jijiao8-upper-festival-schedule-listen-transfer.wav` | The festival talk will take place on Saturday instead of Friday. We’re still waiting to find out which room we can use. Please check the room before you send the final notice. |
| `english-jijiao8-upper-strength-conversation-basic.wav` | Mae says, I’m not sure what to say about myself. Sam replies, Last week you helped a younger pupil read a poster. You could choose that one example for your talk. |
| `english-jijiao8-upper-strength-conversation-transfer.wav` | Ren says, I’d like to speak, but the whole class makes me nervous. Jo replies, Would you like to practise with me and then start with a small group? Ren says, Yes, let’s try that first. |
| `english-jijiao8-upper-strength-listen-note-basic.wav` | Nora helped two new members of the club. She showed them how to sort the tools. They were able to put the tools back in the right places. |
| `english-jijiao8-upper-strength-listen-note-transfer.wav` | Eli drew a route for visitors. Then he asked a pupil who had never used that route to try it. After watching the trial, Eli changed one label. |
| `english-jijiao8-upper-physics-advice-listen-basic.wav` | Tara says, I can read each step of the demonstration. What I can’t explain is why the two results differ. Is there a way to check my idea? |
| `english-jijiao8-upper-physics-advice-listen-transfer.wav` | Lian says she can repeat the description from her notes. Mo suggests, Try a different example. Explain it in your own words and point to the evidence you used. |
| `english-jijiao8-upper-cooking-intentions-basic.wav` | Ellie had planned to finish her game after school. Her brother asked for help setting the table. Ellie said, I’ll finish this game, then come and help at the table. |
| `english-jijiao8-upper-cooking-intentions-transfer.wav` | Lan says, I can wash the vegetables. I don’t know who will chop them yet. Her brother replies, Let’s agree on that before we start cutting. |
| `english-jijiao8-upper-cooking-request-listen-basic.wav` | Jay asks, What can I do now? The reply is, Please rinse the apples first. Give them to me afterwards and I’ll slice them. |
| `english-jijiao8-upper-cooking-request-listen-transfer.wav` | Nia asks, Shall I bring the hot dish now? The reply is, Please put the bowls out first. Wait for me here before we move the hot dish. |
| `english-jijiao8-upper-nature-trip-listen-basic.wav` | Rosa took photos at the lake last month. I haven't been there. My family plans to visit the gorge in April. |
| `english-jijiao8-upper-nature-trip-listen-transfer.wav` | We saw birds in the wetland last Sunday. Leo says we can visit the forest next week, but he still has to check what time the bus leaves. |
| `english-jijiao8-upper-nature-guide-listen-basic.wav` | In this photo, you can see the footbridge behind the waterfall. Mei thinks this is the best view anywhere in the park. |
| `english-jijiao8-upper-nature-guide-listen-transfer.wav` | I took this photo just before breakfast. Mist covered the peak, but you can still see the stone steps at the edge of the picture. |
| `english-jijiao8-upper-volunteer-weekend-listen-basic.wav` | On Saturday, Lin will help at the library. Her job is to help children find books for a reading challenge. |
| `english-jijiao8-upper-volunteer-weekend-listen-transfer.wav` | Please come to the reading room fifteen minutes before it opens so we can sort the books before the readers arrive. |
| `english-jijiao8-upper-volunteer-options-listen-basic.wav` | Use the online form if you want to help with the reading club. To water the garden, call the garden office instead. |
| `english-jijiao8-upper-volunteer-options-listen-transfer.wav` | I work at the shelter on Fridays. Before my first shift, a member of staff showed me how to keep records and what to do when visitors arrive. |
| `english-jijiao8-upper-volunteer-reflection-listen-basic.wav` | I help visitors find the right rooms at the museum once a month. I used to be nervous. Now I enjoy helping people read the building map. |
| `english-jijiao8-upper-volunteer-reflection-listen-transfer.wav` | I help set out books at evening reading sessions. I do not know how every family feels, but I am much more comfortable talking to parents now. |
| `english-jijiao8-upper-beach-event-listen-basic.wav` | Look just beside this rock. There's a torn bag. I remember a photo of a turtle in a magazine, but I haven't seen one here today. |
| `english-jijiao8-upper-beach-event-listen-transfer.wav` | We saw two cups on this part of the beach. The notice at the gate reported old fishing line farther down the coast, beyond the path. |
| `english-jijiao8-upper-clean-up-decision-listen-basic.wav` | We wanted to clean the garden after lunch, but heavy rain is expected in the afternoon. Let's meet in the morning instead. |
| `english-jijiao8-upper-clean-up-decision-listen-transfer.wav` | We agreed on Wednesday and we will invite our class. Before then, can someone find out who will have the key to the supply room? |
| `english-jijiao8-upper-clean-up-next-step-listen-basic.wav` | We've agreed to collect paper before lunch. Now, about finding more help. I'll ask the students in Class Two to join us. |
| `english-jijiao8-upper-clean-up-next-step-listen-transfer.wav` | The clean-up will be Friday morning, as agreed. One more thing. Could someone ask the office whether we can borrow enough gloves? |
| `english-jijiao8-review-school-term-listening-basic.wav` | Rita feels ready for the new term. She has signed up for design. She also likes music, but she cannot take both courses this year. |
| `english-jijiao8-review-school-term-listening-transfer.wav` | Yun has chosen science and will go to her first class on Monday. She might join the school radio team, but she hasn't decided yet. |
| `english-jijiao8-review-festivals-table-listening-basic.wav` | In the north village, families in my story light small lamps after dinner. Families by the river hang paper stars before they eat. |
| `english-jijiao8-review-festivals-table-listening-transfer.wav` | At our school celebration, one group makes cards with wishes for neighbours. Other groups practise songs or draw pictures for the hall. |
| `english-jijiao8-review-talent-practice-listening-basic.wav` | Omar can make a paper bird without looking at instructions now. He folds one small model each evening. Next month he hopes to join the craft club. |
| `english-jijiao8-review-talent-practice-listening-transfer.wav` | Mia knows all the opening steps. She's still practising how to turn without losing the beat. She will try it again with music on Friday. |
| `english-jijiao8-review-talent-match-listening-basic.wav` | In the first quarter our passes were hard to follow. In the second quarter we started calling each other's names before passing. That helped us work together. |
| `english-jijiao8-review-talent-match-listening-transfer.wav` | Kai says we lost the ball several times when we rushed. Next practice, Kai suggests we start with short return passes and then try them while moving. |
| `english-jijiao8-review-learning-advice-listening-basic.wav` | You can understand the paragraph, but it's harder to retell it. Try reading one sentence, closing the book, and saying the idea in your own words. |
| `english-jijiao8-review-learning-advice-listening-transfer.wav` | Ari says the recording seems too fast. A friend suggests playing one short part twice and writing down two key words before listening to the rest. |
| `english-jijiao8-review-learning-history-listening-basic.wav` | At first I remembered new words in the lesson but forgot them the next day. Later I started using a few of them in a short message each evening. |
| `english-jijiao8-review-learning-history-listening-transfer.wav` | I used to miss most of the key words in a practice interview. After learning to listen for names and times, I missed fewer words in the two practice interviews. |
| `english-jijiao8-review-work-chores-listening-basic.wav` | Jo says, I'll put away the clean cups, but they are still wet. I'll dry them with a cloth first. Toni is putting the plates away. |
| `english-jijiao8-review-work-chores-listening-transfer.wav` | Felix will move the chairs. When he has finished, Inez will sweep the floor. Right now she is clearing the table. |
| `english-jijiao8-review-nature-experience-listening-basic.wav` | Kei went to the gorge on Saturday and saw the new path beside the stream. Kei has never visited the caves, but hopes to go next month. |
| `english-jijiao8-review-nature-experience-listening-transfer.wav` | Ada walked to the ridge with her aunt. The sign said the path was two kilometres long. Ada thought the steps were harder than she expected. |
| `english-jijiao8-review-service-experience-listening-basic.wav` | Lina volunteered at the community hall. She arranged chairs for a reading event. A friend checked whether there was enough space for visitors to move between them. |
| `english-jijiao8-review-service-experience-listening-transfer.wav` | I was worried that the room numbers were too small. After I rewrote the signs, the visitors could read them from the door. I felt relieved. |
| `english-jijiao8-review-green-action-reasons-listening-basic.wav` | Sam turns off the tap while putting soap on both hands. That keeps the water from running when it isn't needed. Then Sam turns it back on to rinse. |
| `english-jijiao8-review-green-action-reasons-listening-transfer.wav` | Our class already has a place to refill bottles. What about showing new pupils how to use it after lunch tomorrow? We can ask the teacher about it first. |
| `english-jijiao8-appendix-sound-consonant-vowel-basic.wav` | The drawer is ready. Please open it and check the number inside. |
| `english-jijiao8-appendix-sound-consonant-vowel-transfer.wav` | Turn off the lamp, then put it in the store room. |
| `english-jijiao8-appendix-sound-linking-r-basic.wav` | The bus stop is far away on foot. The other stop is far north of our street. |
| `english-jijiao8-appendix-sound-linking-r-transfer.wav` | After you change the order, try the new setting for eight minutes. Then check the label. |
| `english-jijiao8-appendix-sound-group-boundary-basic.wav` | After the bell, （停顿） hand the books to your teacher. （停顿） Before lunch, （停顿） put the spare maps in the blue box. |
| `english-jijiao8-appendix-sound-group-boundary-transfer.wav` | Beside the door, check the list before class. （停顿） After class, return the folder to the main desk. |
| `english-jijiao8-appendix-sound-vowel-transition-basic.wav` | Go on to the next page, and look at the map near the bottom. |
| `english-jijiao8-appendix-sound-vowel-transition-transfer.wav` | If you see a mark beside the door, compare it with the one on this plan. |
| `english-jijiao8-appendix-sound-stress-meaning-basic.wav` | I heard you ask for a green folder. Please bring the **BLUE** folder to the meeting tomorrow. |
| `english-jijiao8-appendix-sound-stress-meaning-transfer.wav` | The same rehearsal will still be in Room Two. We will practise on **THURSDAY** now. |
| `english-jijiao8-appendix-sound-rhythm-extra-words-basic.wav` | We pack bags. （停顿） We will pack the bags. |
| `english-jijiao8-appendix-sound-rhythm-extra-words-transfer.wav` | We sort boxes. （停顿） At four, we will be sorting the boxes. |

## 冀教版八年级英语下册诊断录音

印刷第 2–3、16–17、30–31 页各有一组基础与迁移听辨。英文台词为独立编写，英式配音通过 eSpeak NG 生成。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao8-lower-weather-duty-listen-basic.wav` | Here is the weather for the school garden. At eight this morning it was minus two degrees Celsius. At noon it will reach ten degrees. |
| `english-jijiao8-lower-weather-duty-listen-transfer.wav` | Our station recorded nine degrees Celsius at noon yesterday. Today's noon reading was six degrees Celsius. We will record the afternoon reading later. |
| `english-jijiao8-lower-green-space-listen-basic.wav` | Meet at the side gate before the tree survey. Pick up a card there, then walk to the young trees with your group. |
| `english-jijiao8-lower-green-space-listen-transfer.wav` | If the rain gets heavier, pick up your sheets in Room Twelve instead of at the school gate. The rain has just got heavier, so use the indoor meeting place. |
| `english-jijiao8-lower-art-room-account-listen-basic.wav` | A box fell in the art room at two fifteen. We moved the paper on the table, and the office has received our note. |
| `english-jijiao8-lower-art-room-account-listen-transfer.wav` | Maya has already told the office. Leo is on his way to write the time on the class record. |
| `english-jijiao8-lower-classroom-safety-listen-basic.wav` | A box fell near the art room door. We told the office at two fifteen. The teacher will ask who saw it happen. |
| `english-jijiao8-lower-classroom-safety-listen-transfer.wav` | The notice in the hall has been replaced. A new copy is ready for students to read, but this announcement does not say exactly where it is. |
| `english-jijiao8-lower-sport-favourite-listen-basic.wav` | I often go swimming with my brother. I tried table tennis once, but badminton is my favourite sport. |
| `english-jijiao8-lower-sport-favourite-listen-transfer.wav` | I have tried skating and swimming, said Lee. Han replied, I have tried basketball and swimming, but I haven't tried skating. |
| `english-jijiao8-lower-sport-reasons-listen-basic.wav` | We planned to play outside. The outside court is wet, so our group will practise indoors. We still have the equipment and the scores. |
| `english-jijiao8-lower-sport-reasons-listen-transfer.wav` | Before we start the relay, find out whether the coach has checked the route. We have already agreed on the team colours. |

### 正文第 4–8 单元追加录音

印刷第 44–45、58–59、72–73、86–87、100–101 页各配一组基础和迁移听辨。英文台词为独立编写，使用 eSpeak NG 英式合成配音。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao8-lower-public-signs-listen-basic.wav` | This is the model shop. The photo room is next door, and a sign there says not to use a flash. You may read the display labels in the entrance hall. |
| `english-jijiao8-lower-public-signs-listen-transfer.wav` | Please bring your bag inside, but do not leave it by the door. You can set it on the shelf next to your seat. |
| `english-jijiao8-lower-public-sign-reasons-listen-basic.wav` | Put your wet umbrella in this tray so that the floor stays dry. Your bags can stay with you during the visit. |
| `english-jijiao8-lower-public-sign-reasons-listen-transfer.wav` | Please keep food outside the reading room. Today there is one exception: the workshop leader has allowed snacks at the workshop table. |
| `english-jijiao8-lower-inventions-listen-basic.wav` | Do loose cards ever fall while you are reading a recipe? Here is an example of a small invention. This clip holds recipe cards upright while you work. |
| `english-jijiao8-lower-inventions-listen-transfer.wav` | The old labels slide off the boxes when they get wet. Our team is trying new labels to solve that problem. We will keep the same boxes for now. |
| `english-jijiao8-lower-invention-idea-listen-basic.wav` | We have already made the lid wider. We want ten people to test the handle tomorrow. Right now we still have only one box. |
| `english-jijiao8-lower-invention-idea-listen-transfer.wav` | The team has collected a piece of card and drawn a sketch. The next test will check whether the label is easy to see from the door. |
| `english-jijiao8-lower-literature-types-listen-basic.wav` | Have you chosen your reading, Mina? Yes, I'll read a fable because it has a short story with a lesson. I will save the play for next week. |
| `english-jijiao8-lower-literature-types-listen-transfer.wav` | Should we try a long play today? I think we need more time. Could we read a short poem together first? Good idea. Let's start this week with a short poem. |
| `english-jijiao8-lower-lit-preferences-listen-basic.wav` | Ali said, I enjoy stories with open endings. Nora replied, I like it when a story ends with a clear lesson. |
| `english-jijiao8-lower-lit-preferences-listen-transfer.wav` | Lee said, I picked this script for its lively dialogue. Pat said, I picked the same one because I need a script with only two parts. |
| `english-jijiao8-lower-money-history-listen-basic.wav` | This paper ticket was first used in the local market in nineteen oh four. The museum added it to its collection many years later. |
| `english-jijiao8-lower-money-history-listen-transfer.wav` | The original tokens must stay inside the glass case. You are welcome to pick up the copies laid out on the table. |
| `english-jijiao8-lower-money-collector-listen-basic.wav` | There are six paper tickets in this box, according to the catalogue. I find paper tickets more interesting to look at than coins. |
| `english-jijiao8-lower-money-collector-listen-transfer.wav` | Of the tokens in this box, I think the blue one is the most beautiful, said the collector. The museum has not given the tokens a ranking. |
| `english-jijiao8-lower-disaster-terms-listen-basic.wav` | In this model display, days of rain made the river flow over its banks and cover the low road. The caption describes a flood. |
| `english-jijiao8-lower-disaster-terms-listen-transfer.wav` | The library route change belongs to the drill example only. The recording does not report an actual street closure or an outdoor meeting. |
| `english-jijiao8-lower-disaster-updates-listen-basic.wav` | Here is a practice bulletin. Park staff confirm that the lower path is closed. They will check the upper paths later and have given no reopening time. |
| `english-jijiao8-lower-disaster-updates-listen-transfer.wav` | This is a drill message. A new check of the footbridge is planned for two o'clock. The exercise does not confirm when the bridge will reopen. |

### 第 113–144 页综合复习录音

每个复习单元有一组基础与迁移听辨。台词独立编写，英式配音使用 eSpeak NG。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao8-lower-review-spring-weather-listen-basic.wav` | Our plan is to look for new leaves by the pond. If the rain begins, we will use the notes and photographs in the classroom instead. |
| `english-jijiao8-lower-review-spring-weather-listen-transfer.wav` | The west gate is closed, as confirmed by the school office this morning. Meet at the library desk instead, and bring your observation sheet. |
| `english-jijiao8-lower-review-safety-incident-listen-basic.wav` | This is a practice bulletin. The first note was at two ten in the north corridor. A second note came from the music room at two twenty. |
| `english-jijiao8-lower-review-safety-incident-listen-transfer.wav` | A visitor left before the second notice. The hall attendant has just confirmed which entrance is currently open. Use that update for this practice record. |
| `english-jijiao8-lower-review-sport-history-listen-basic.wav` | This old picture shows a running event in the old field. The same album also has a later photograph of the new swimming pool. |
| `english-jijiao8-lower-review-sport-history-listen-transfer.wav` | The old field hosted several races. When the new sports hall opened, its first official event was a table tennis tournament. |
| `english-jijiao8-lower-review-rules-action-listen-basic.wav` | Mila said, I was standing near Desk A when you arrived. The helper replied, your form is handled at Desk B. Mila said, all right, I will wait for my turn there. |
| `english-jijiao8-lower-review-rules-action-listen-transfer.wav` | The extra desk is open to anyone collecting the small white forms. Other visitors can wait at the usual counter. |
| `english-jijiao8-lower-review-invention-route-listen-basic.wav` | The model railway runs between Hill Station and Lake Village. It was built to help people reach the village without using the long main road. |
| `english-jijiao8-lower-review-invention-route-listen-transfer.wav` | The crossing trial copies an old bridge design. The new design has a marked part for walkers and another part for delivery carts, to keep their spaces separate. |
| `english-jijiao8-lower-review-literature-review-listen-basic.wav` | My name is Mina, and I like reading short plays most. Rory said his favourite books were travel guides, but today he picked a poem from the stack. |
| `english-jijiao8-lower-review-literature-review-listen-transfer.wav` | Ivy chose the script because the characters explain a change in their own words. Jay said he chose it because he wanted to look at how the two scenes were organised. |
| `english-jijiao8-lower-review-money-trip-cost-listen-basic.wav` | The visit costs one hundred yuan in total. The school pays thirty yuan, and seven members will each pay ten yuan. |
| `english-jijiao8-lower-review-money-trip-cost-listen-transfer.wav` | The venue fee is one hundred yuan, and the school will cover sixty of it. The student group needs to raise the rest. |
| `english-jijiao8-lower-review-disaster-opinion-listen-basic.wav` | This is a practice update from the teacher. Today's exercise starts at two in Room B. The old case we read last week does not give a current location. |
| `english-jijiao8-lower-review-disaster-opinion-listen-transfer.wav` | The teacher's log says the last drill was on Monday. In my opinion, a clearer route label might help in the next drill. That has not been tested yet. |

## 冀教版初中英语七年级上册（2024 年审定）

以下英语台词独立编写，采用 eSpeak NG 合成语音，配套印刷第 1–28 页的听辨题。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao7-upper-hello-name-listen-basic.wav` | Hello. I'm Mina. Please call me Mina while we make the tour list. |
| `english-jijiao7-upper-hello-name-listen-transfer.wav` | The card says Ken. That's a spelling mistake. My name is Ben, with a B at the start. |
| `english-jijiao7-upper-greeting-reply-listen-basic.wav` | Voice one: I'm the student guide. I can take your group to the reading room. Voice two: Thanks, I'm new here. |
| `english-jijiao7-upper-greeting-reply-listen-transfer.wav` | Just to check, is the music room beside the hall? I don't want to go to the wrong door. |
| `english-jijiao7-upper-school-vowels-listen-basic.wav` | Listen to gate. Now listen to late. Next, listen to line. |
| `english-jijiao7-upper-school-vowels-listen-transfer.wav` | Find the word with the same vowel sound as bike. Word one, rain. Word two, time. Word three, cake. |
| `english-jijiao7-upper-learning-opinions-listen-basic.wav` | I like my English class, but I often miss the last word when I play a recording. Today I'm going to work on that part. |
| `english-jijiao7-upper-learning-opinions-listen-transfer.wav` | Ted, would you read this notice aloud? Then check the two new words with a partner before the next lesson. |
| `english-jijiao7-upper-learning-response-listen-basic.wav` | How do you like learning English? I'd like to know what you enjoy about it. |
| `english-jijiao7-upper-learning-response-listen-transfer.wav` | Please check the plan with me. Did you say that we're meeting at two? |
| `english-jijiao7-upper-english-vowel-listen-basic.wav` | Listen to these two words. Ship. Sheep. Now listen again. Ship. Sheep. |
| `english-jijiao7-upper-english-vowel-listen-transfer.wav` | Listen to three words. Good. Food. Foot. Which vowel sounds like the one in moon? |
| `english-jijiao7-upper-food-shopping-listen-basic.wav` | We need two bags of rice for the class meal. We already have enough milk and apples. |
| `english-jijiao7-upper-food-shopping-listen-transfer.wav` | The old list says one egg. Please change it to three eggs. Keep one bottle of juice on the list as well. |
| `english-jijiao7-upper-feel-blue-listen-basic.wav` | I was looking forward to seeing my friend at the party. She just told me she can't come. I feel blue today. |
| `english-jijiao7-upper-feel-blue-listen-transfer.wav` | The pen in my bag is blue. I also feel blue because I had to miss a visit I was looking forward to. |

印刷第 29–56 页继续使用独立编写的英语台词，经 eSpeak NG 合成。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao7-upper-robot-help-listen-basic.wav` | I am a service robot. I can read the large signs, but the writing on these small notes is too tiny for me. |
| `english-jijiao7-upper-robot-help-listen-transfer.wav` | I can carry a stack of blank cards in my tray. My hands can hold the tray, but they cannot write labels. |
| `english-jijiao7-upper-action-sequence-listen-basic.wav` | Raise your left hand. Keep it up for a moment. Now turn to the right. |
| `english-jijiao7-upper-action-sequence-listen-transfer.wav` | Tap your right knee first. After that, move your left foot. |
| `english-jijiao7-upper-match-a-person-listen-basic.wav` | Meet me at the front door. Look for a person with short hair and a green bag. |
| `english-jijiao7-upper-match-a-person-listen-transfer.wav` | I will be wearing glasses. I said a red umbrella before, but I have switched to a yellow umbrella. |
| `english-jijiao7-upper-self-intro-from-clip-listen-basic.wav` | I'm Mia, and I go to the drawing group after class. I'm Liam. I like building models at home. |
| `english-jijiao7-upper-self-intro-from-clip-listen-transfer.wav` | I'm Sam. I sometimes feel nervous before speaking to a group. I practise with a partner first. |
| `english-jijiao7-upper-body-rhythm-listen-basic.wav` | Raise both arms. Tap your left foot twice. Now look ahead. |
| `english-jijiao7-upper-body-rhythm-listen-transfer.wav` | Wave your right hand. Now put both hands down. |
| `english-jijiao7-upper-family-photo-listen-basic.wav` | I'm Mia. My mother's brother is the man by the window. He likes repairing bicycles. |
| `english-jijiao7-upper-family-photo-listen-transfer.wav` | I'm Lee. The man beside the fence is my uncle, not my father. My uncle likes making bread. |
| `english-jijiao7-upper-family-occupation-listen-basic.wav` | I'm Ari. My mum repairs buses at work. At home she likes growing beans. |
| `english-jijiao7-upper-family-occupation-listen-transfer.wav` | I'm Bo. My sister checks maps at a travel office. Making pottery is something she likes to do after work. |
| `english-jijiao7-upper-family-sound-listen-basic.wav` | Listen. Fun. Far. Fan. Now listen again. Fun. Far. Fan. |
| `english-jijiao7-upper-family-sound-listen-transfer.wav` | Listen. Cup. Car. Sofa. Now listen again. Cup. Car. Sofa. |
| `english-jijiao7-upper-family-t-d-listen-basic.wav` | Listen to these words. Hat. Had. Hat. Had. |
| `english-jijiao7-upper-family-t-d-listen-transfer.wav` | First. Put the card on the table. Second. Put the cart by the door. |
| `english-jijiao7-upper-kinship-rhythm-listen-basic.wav` | My mother's sister helps out today. She shows me how to mend my kite. |
| `english-jijiao7-upper-kinship-rhythm-listen-transfer.wav` | Kai is my dad's brother's child. We are learning to draw together. |

印刷第 57–84 页的听辨以独立编写的英语台词制作，采用 eSpeak NG 合成语音。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao7-upper-pet-care-status-listen-basic.wav` | I'm watching my cousin's cat until Friday. The cat belongs to my cousin, and I will take it home to her on Saturday. |
| `english-jijiao7-upper-pet-care-status-listen-transfer.wav` | I'm Eli. This weekend I'm looking after our neighbour's dog. Someday I'd like a fish of my own. |
| `english-jijiao7-upper-pet-preference-listen-basic.wav` | I'm Rae. When I'm ready to keep a pet, I'd like some fish because I enjoy watching them move quietly. |
| `english-jijiao7-upper-pet-preference-listen-transfer.wav` | My name is Noor. I like watching birds in the garden, but my family hasn't decided to keep a bird. |
| `english-jijiao7-upper-pet-fricative-listen-basic.wav` | Listen carefully. Fan. Van. Fan. Van. |
| `english-jijiao7-upper-pet-fricative-listen-transfer.wav` | Please take the pet supplies to the van outside. The driver is waiting by the vehicle. |
| `english-jijiao7-upper-pet-nasal-listen-basic.wav` | Listen to these words. Team. Teen. Team. Teen. |
| `english-jijiao7-upper-pet-nasal-listen-transfer.wav` | What is the name of the volunteer team? We need the team's name for the booklet. |
| `english-jijiao7-upper-animal-sound-word-listen-basic.wav` | A cow is standing in the field. Listen to the sound we write for it in the story. Moo. Moo. |
| `english-jijiao7-upper-animal-sound-word-listen-transfer.wav` | A duck goes quack by the pond. Behind the gate a dog is barking. |
| `english-jijiao7-upper-route-hear-landmarks-basic.wav` | Take the bus to Oak Street. When you get off, walk straight to the bakery. Turn left there to reach the bookshop. |
| `english-jijiao7-upper-route-hear-landmarks-transfer.wav` | The bridge is still closed. Go past the clinic and turn right at the fountain. The reading hall is next to the clock. |
| `english-jijiao7-upper-route-vowels-listen-basic.wav` | Listen. Light. Short. Late. |
| `english-jijiao7-upper-route-vowels-listen-transfer.wav` | Here are four words from the route note. Sign. North. Stop. Map. |
| `english-jijiao7-upper-route-s-listen-basic.wav` | Listen. See. She. See. She. |
| `english-jijiao7-upper-route-s-listen-transfer.wav` | Wait on one of the seats by the help desk. You can sit there until the guide arrives. |
| `english-jijiao7-upper-trip-zoo-listen-rhythm-basic.wav` | We see two ducks walking near the pool. Up in a tree, a monkey is reaching toward a branch. |
| `english-jijiao7-upper-trip-zoo-listen-rhythm-transfer.wav` | Here are the parrots resting on a high perch. We have seen the parrots. Next we'll visit the goat field. |

印刷第 85–112 页使用独立编写的英语台词，由 eSpeak NG 合成语音。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao7-upper-calendar-question-listen-basic.wav` | What day is it? It's Wednesday. What's the date? It's the twelfth of June. Is it warm? Yes, a little. |
| `english-jijiao7-upper-calendar-question-listen-transfer.wav` | It's Friday, October the fourth. I like autumn best. My sister likes summer. |
| `english-jijiao7-upper-calendar-confirmation-listen-basic.wav` | The old slip says Tuesday, but our meeting has moved to Thursday. Please use Thursday on your calendar. |
| `english-jijiao7-upper-calendar-confirmation-listen-transfer.wav` | The workshop is now on the seventeenth of May. The nineteenth was the date on the old form. We still begin in the morning. |
| `english-jijiao7-upper-season-changes-rhythm-listen-basic.wav` | Step by the fence on a spring day. New leaves are growing by the fence. Look closely and mark what you see. |
| `english-jijiao7-upper-season-changes-rhythm-listen-transfer.wav` | Snow was seen on the hill this morning. By the river, rain is possible later. We have not seen rain there yet. |
| `english-jijiao7-upper-food-and-place-listen-basic.wav` | I'm Inez. I brought a rice salad today. Faris brought fruit from the market. |
| `english-jijiao7-upper-food-and-place-listen-transfer.wav` | Hi, I'm Noah. I live in Canada, and I brought a pie from my aunt's recipe. Mei brought some fruit. |
| `english-jijiao7-upper-country-report-listen-basic.wav` | I'm from France. I'm here in the exhibition room today. My sister is joining from Canada by video. |
| `english-jijiao7-upper-country-report-listen-transfer.wav` | Tari is the one in the dark hat. Tari comes from Ghana. Omar is next to Tari and comes from Egypt. |
| `english-jijiao7-upper-country-h-w-listen-basic.wav` | Listen to the start of the words. He. We. He. We. |
| `english-jijiao7-upper-country-h-w-listen-transfer.wav` | We will carry the signs to the front door. Our whole group will work together. |
| `english-jijiao7-upper-world-route-rhythm-listen-basic.wav` | Follow the blue path. Cross the river. Then go towards the mountain. Mark the river as your first crossing. |
| `english-jijiao7-upper-world-route-rhythm-listen-transfer.wav` | Start at the red marker. Go east to the bay. Then turn north towards the hill. The old direction to the bay was west, but east is the correct way on this map. |

印刷第 113–130 页的 156 段听辨均由独立编写的台词合成。语音题的范读采用 eSpeak NG 的 en-gb 音色，对照教材音标时允许不同英式口音的语音实现差异。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao7-upper-wrap-school-role-listen-basic.wav` | I'm a student guide. I'll meet the new pupils by the front desk, and then we'll take a short tour of the school. |
| `english-jijiao7-upper-wrap-school-role-listen-transfer.wav` | Nia, you can borrow sports equipment from the office beside the hall. Your science class is upstairs, but that is a different place. |
| `english-jijiao7-upper-wrap-learning-method-listen-basic.wav` | When I see a word I don't know, I check its meaning in a dictionary. Then I go back to the sentence to see if that meaning fits. |
| `english-jijiao7-upper-wrap-learning-method-listen-transfer.wav` | I'm Mira. Long instructions are hard to follow. Before I try the task, I mark each step in the instructions. |
| `english-jijiao7-upper-wrap-appearance-compare-listen-basic.wav` | Please meet our visitor near the gate. She has short hair and is wearing a blue scarf. |
| `english-jijiao7-upper-wrap-appearance-compare-listen-transfer.wav` | Three pupils are wearing the same uniform. Look for the one with glasses and a striped bag, not the one with the plain bag. |
| `english-jijiao7-upper-wrap-family-current-listen-basic.wav` | My sister is sweeping outside. My father is sorting the plates in the kitchen. Grandpa is reading by the window. |
| `english-jijiao7-upper-wrap-family-current-listen-transfer.wav` | Aunt Rita is buying fruit at the stall. Omar is laying out the cups at the table. They'll meet again when the fruit is ready. |
| `english-jijiao7-upper-wrap-animal-actions-listen-review-basic.wav` | I'm Mira. I'm looking after my neighbour's rabbit for two days while they're away. The rabbit will go home on Monday. |
| `english-jijiao7-upper-wrap-animal-actions-listen-review-transfer.wav` | Let's visit the zoo on Sunday. Saturday is too busy for me. I'm Jay, and I hope we'll get to see the birds. |
| `english-jijiao7-upper-wrap-direction-update-listen-review-basic.wav` | The west door is being repaired. You can go to the reading room through the east door. The delivery door is for staff. |
| `english-jijiao7-upper-wrap-direction-update-listen-review-transfer.wav` | The bridge is closed today. Take the tram instead. When you get off, turn left at the clock to reach the exhibition hall. |
| `english-jijiao7-upper-wrap-food-order-listen-review-basic.wav` | I'd like a bowl of rice, please. Actually, could I have a bowl of noodles instead? Yes, a bowl of noodles. |
| `english-jijiao7-upper-wrap-food-order-listen-review-transfer.wav` | Please keep the two bowls of soup. Could you change the glass of tea to a glass of water? Thanks, water with the two bowls of soup. |
| `english-jijiao7-upper-wrap-weather-preferences-listen-review-basic.wav` | I'm Noor. I like walking on a cool, dry day. When the rain is heavy I usually read indoors. |
| `english-jijiao7-upper-wrap-weather-preferences-listen-review-transfer.wav` | It's windy here today. I'm Mina. I'd like to visit the beach another day, when the weather is calmer. |
| `english-jijiao7-upper-wrap-travel-weather-listen-review-basic.wav` | I'm Mina. I'm visiting a place where it's cold at the moment. I plan to see a waterfall there. Omar plans to visit a market somewhere warmer. |
| `english-jijiao7-upper-wrap-travel-weather-listen-review-transfer.wav` | It is warm at the coast today. I'm Ela, and I plan to take photographs of the boats. I haven't done that yet. |
| `english-jijiao7-upper-ipa-long-i-basic.wav` | Word one. sheep. Word two. shop. Word three. ship. |
| `english-jijiao7-upper-ipa-long-i-transfer.wav` | Word one. fat. Word two. feet. Word three. fit. |
| `english-jijiao7-upper-ipa-short-i-basic.wav` | Word one. sheep. Word two. shape. Word three. ship. |
| `english-jijiao7-upper-ipa-short-i-transfer.wav` | Word one. fit. Word two. feet. Word three. fate. |
| `english-jijiao7-upper-ipa-short-e-basic.wav` | Word one. pin. Word two. pen. Word three. pan. |
| `english-jijiao7-upper-ipa-short-e-transfer.wav` | Word one. met. Word two. mat. Word three. mate. |
| `english-jijiao7-upper-ipa-short-a-basic.wav` | Word one. cup. Word two. cap. Word three. cop. |
| `english-jijiao7-upper-ipa-short-a-transfer.wav` | Word one. beg. Word two. big. Word three. bag. |
| `english-jijiao7-upper-ipa-schwa-basic.wav` | Word one. apple. Word two. obey. Word three. about. |
| `english-jijiao7-upper-ipa-schwa-transfer.wav` | Word one. open. Word two. under. Word three. away. |
| `english-jijiao7-upper-ipa-long-er-basic.wav` | Word one. board. Word two. bed. Word three. bird. |
| `english-jijiao7-upper-ipa-long-er-transfer.wav` | Word one. tin. Word two. torn. Word three. turn. |
| `english-jijiao7-upper-ipa-short-u-basic.wav` | Word one. cap. Word two. cop. Word three. cup. |
| `english-jijiao7-upper-ipa-short-u-transfer.wav` | Word one. luck. Word two. lock. Word three. lake. |
| `english-jijiao7-upper-ipa-long-a-basic.wav` | Word one. cat. Word two. cot. Word three. card. |
| `english-jijiao7-upper-ipa-long-a-transfer.wav` | Word one. stir. Word two. start. Word three. spot. |
| `english-jijiao7-upper-ipa-short-o-basic.wav` | Word one. cot. Word two. cut. Word three. caught. |
| `english-jijiao7-upper-ipa-short-o-transfer.wav` | Word one. pat. Word two. part. Word three. pot. |
| `english-jijiao7-upper-ipa-long-or-basic.wav` | Word one. board. Word two. bud. Word three. bird. |
| `english-jijiao7-upper-ipa-long-or-transfer.wav` | Word one. tot. Word two. tut. Word three. taught. |
| `english-jijiao7-upper-ipa-short-oo-basic.wav` | Word one. cake. Word two. cook. Word three. cup. |
| `english-jijiao7-upper-ipa-short-oo-transfer.wav` | Word one. foot. Word two. fit. Word three. fate. |
| `english-jijiao7-upper-ipa-long-oo-basic.wav` | Word one. gas. Word two. goose. Word three. guess. |
| `english-jijiao7-upper-ipa-long-oo-transfer.wav` | Word one. pull. Word two. pill. Word three. pool. |
| `english-jijiao7-upper-ipa-ai-diphthong-basic.wav` | Word one. bake. Word two. bike. Word three. back. |
| `english-jijiao7-upper-ipa-ai-diphthong-transfer.wav` | Word one. tame. Word two. time. Word three. team. |
| `english-jijiao7-upper-ipa-ei-diphthong-basic.wav` | Word one. gut. Word two. get. Word three. gate. |
| `english-jijiao7-upper-ipa-ei-diphthong-transfer.wav` | Word one. till. Word two. tail. Word three. tell. |
| `english-jijiao7-upper-ipa-oi-diphthong-basic.wav` | Word one. cone. Word two. coin. Word three. can. |
| `english-jijiao7-upper-ipa-oi-diphthong-transfer.wav` | Word one. tie. Word two. toy. Word three. tea. |
| `english-jijiao7-upper-ipa-ou-diphthong-basic.wav` | Word one. ten. Word two. town. Word three. torn. |
| `english-jijiao7-upper-ipa-ou-diphthong-transfer.wav` | Word one. clued. Word two. cloud. Word three. clod. |
| `english-jijiao7-upper-ipa-go-diphthong-basic.wav` | Word one. bat. Word two. boat. Word three. but. |
| `english-jijiao7-upper-ipa-go-diphthong-transfer.wav` | Word one. red. Word two. rid. Word three. road. |
| `english-jijiao7-upper-ipa-ear-diphthong-basic.wav` | Word one. nay. Word two. near. Word three. knee. |
| `english-jijiao7-upper-ipa-ear-diphthong-transfer.wav` | Word one. fair. Word two. fear. Word three. far. |
| `english-jijiao7-upper-ipa-air-diphthong-basic.wav` | Word one. fair. Word two. fear. Word three. far. |
| `english-jijiao7-upper-ipa-air-diphthong-transfer.wav` | Word one. car. Word two. care. Word three. core. |
| `english-jijiao7-upper-ipa-cure-diphthong-basic.wav` | Word one. cure. Word two. core. Word three. care. |
| `english-jijiao7-upper-ipa-cure-diphthong-transfer.wav` | Word one. tore. Word two. tear. Word three. tour. |
| `english-jijiao7-upper-ipa-p-basic.wav` | Word one. tin. Word two. pin. Word three. bin. |
| `english-jijiao7-upper-ipa-p-transfer.wav` | Word one. pack. Word two. back. Word three. tack. |
| `english-jijiao7-upper-ipa-b-basic.wav` | Word one. tin. Word two. pin. Word three. bin. |
| `english-jijiao7-upper-ipa-b-transfer.wav` | Word one. pat. Word two. cat. Word three. bat. |
| `english-jijiao7-upper-ipa-t-basic.wav` | Word one. kin. Word two. din. Word three. tin. |
| `english-jijiao7-upper-ipa-t-transfer.wav` | Word one. tie. Word two. die. Word three. pie. |
| `english-jijiao7-upper-ipa-d-basic.wav` | Word one. din. Word two. pin. Word three. tin. |
| `english-jijiao7-upper-ipa-d-transfer.wav` | Word one. time. Word two. dime. Word three. lime. |
| `english-jijiao7-upper-ipa-k-basic.wav` | Word one. coat. Word two. boat. Word three. goat. |
| `english-jijiao7-upper-ipa-k-transfer.wav` | Word one. bold. Word two. gold. Word three. cold. |
| `english-jijiao7-upper-ipa-g-basic.wav` | Word one. boat. Word two. goat. Word three. coat. |
| `english-jijiao7-upper-ipa-g-transfer.wav` | Word one. cane. Word two. gain. Word three. pain. |
| `english-jijiao7-upper-ipa-f-basic.wav` | Word one. man. Word two. fan. Word three. van. |
| `english-jijiao7-upper-ipa-f-transfer.wav` | Word one. fine. Word two. vine. Word three. line. |
| `english-jijiao7-upper-ipa-v-basic.wav` | Word one. van. Word two. fan. Word three. man. |
| `english-jijiao7-upper-ipa-v-transfer.wav` | Word one. fine. Word two. pine. Word three. vine. |
| `english-jijiao7-upper-ipa-s-basic.wav` | Word one. ship. Word two. zip. Word three. sip. |
| `english-jijiao7-upper-ipa-s-transfer.wav` | Word one. sue. Word two. shoe. Word three. zoo. |
| `english-jijiao7-upper-ipa-z-basic.wav` | Word one. sip. Word two. zip. Word three. ship. |
| `english-jijiao7-upper-ipa-z-transfer.wav` | Word one. shoe. Word two. zoo. Word three. sue. |
| `english-jijiao7-upper-ipa-sh-basic.wav` | Word one. chip. Word two. sip. Word three. ship. |
| `english-jijiao7-upper-ipa-sh-transfer.wav` | Word one. sue. Word two. shoe. Word three. chew. |
| `english-jijiao7-upper-ipa-zh-basic.wav` | Word one. mister. Word two. mission. Word three. vision. |
| `english-jijiao7-upper-ipa-zh-transfer.wav` | Word one. treasure. Word two. pressure. Word three. teacher. |
| `english-jijiao7-upper-ipa-th-basic.wav` | Word one. fin. Word two. thin. Word three. tin. |
| `english-jijiao7-upper-ipa-th-transfer.wav` | Word one. tank. Word two. sank. Word three. thank. |
| `english-jijiao7-upper-ipa-dh-basic.wav` | Word one. ten. Word two. then. Word three. den. |
| `english-jijiao7-upper-ipa-dh-transfer.wav` | Word one. toes. Word two. doze. Word three. those. |
| `english-jijiao7-upper-ipa-r-basic.wav` | Word one. right. Word two. light. Word three. white. |
| `english-jijiao7-upper-ipa-r-transfer.wav` | Word one. rock. Word two. sock. Word three. lock. |
| `english-jijiao7-upper-ipa-h-basic.wav` | Word one. wheat. Word two. heat. Word three. eat. |
| `english-jijiao7-upper-ipa-h-transfer.wav` | Word one. wall. Word two. hall. Word three. all. |
| `english-jijiao7-upper-ipa-l-basic.wav` | Word one. white. Word two. light. Word three. right. |
| `english-jijiao7-upper-ipa-l-transfer.wav` | Word one. lake. Word two. wake. Word three. rake. |
| `english-jijiao7-upper-ipa-m-basic.wav` | Word one. met. Word two. pet. Word three. net. |
| `english-jijiao7-upper-ipa-m-transfer.wav` | Word one. take. Word two. make. Word three. wake. |
| `english-jijiao7-upper-ipa-n-basic.wav` | Word one. net. Word two. pet. Word three. met. |
| `english-jijiao7-upper-ipa-n-transfer.wav` | Word one. might. Word two. light. Word three. night. |
| `english-jijiao7-upper-ipa-ng-basic.wav` | Word one. ring. Word two. rim. Word three. rinse. |
| `english-jijiao7-upper-ipa-ng-transfer.wav` | Word one. ran. Word two. rang. Word three. ram. |
| `english-jijiao7-upper-ipa-w-basic.wav` | Word one. met. Word two. yet. Word three. wet. |
| `english-jijiao7-upper-ipa-w-transfer.wav` | Word one. rake. Word two. wake. Word three. lake. |
| `english-jijiao7-upper-ipa-y-basic.wav` | Word one. get. Word two. yet. Word three. wet. |
| `english-jijiao7-upper-ipa-y-transfer.wav` | Word one. card. Word two. hard. Word three. yard. |
| `english-jijiao7-upper-ipa-ch-basic.wav` | Word one. ship. Word two. chip. Word three. sip. |
| `english-jijiao7-upper-ipa-ch-transfer.wav` | Word one. chew. Word two. shoe. Word three. sue. |
| `english-jijiao7-upper-ipa-j-basic.wav` | Word one. yam. Word two. ham. Word three. jam. |
| `english-jijiao7-upper-ipa-j-transfer.wav` | Word one. sheep. Word two. jeep. Word three. cheap. |
| `english-jijiao7-upper-ipa-tr-basic.wav` | Word one. train. Word two. rain. Word three. drain. |
| `english-jijiao7-upper-ipa-tr-transfer.wav` | Word one. drip. Word two. rip. Word three. trip. |
| `english-jijiao7-upper-ipa-dr-basic.wav` | Word one. train. Word two. rain. Word three. drain. |
| `english-jijiao7-upper-ipa-dr-transfer.wav` | Word one. trip. Word two. drip. Word three. rip. |
| `english-jijiao7-upper-ipa-ts-basic.wav` | Word one. hands. Word two. hats. Word three. hash. |
| `english-jijiao7-upper-ipa-ts-transfer.wav` | Word one. sings. Word two. sits. Word three. sips. |
| `english-jijiao7-upper-ipa-dz-basic.wav` | Word one. bells. Word two. bats. Word three. beds. |
| `english-jijiao7-upper-ipa-dz-transfer.wav` | Word one. rides. Word two. rings. Word three. rice. |
| `english-jijiao7-upper-spelling-a-basic.wav` | Word one. map. Word two. away. Word three. make. |
| `english-jijiao7-upper-spelling-a-transfer.wav` | Word one. act. Word two. apron. Word three. about. |
| `english-jijiao7-upper-spelling-e-basic.wav` | Word one. red. Word two. be. Word three. pretty. |
| `english-jijiao7-upper-spelling-e-transfer.wav` | Word one. garden. Word two. be. Word three. red. |
| `english-jijiao7-upper-spelling-i-basic.wav` | Word one. site. Word two. sit. Word three. machine. |
| `english-jijiao7-upper-spelling-i-transfer.wav` | Word one. time. Word two. machine. Word three. tin. |
| `english-jijiao7-upper-spelling-o-basic.wav` | Word one. phone. Word two. son. Word three. pond. |
| `english-jijiao7-upper-spelling-o-transfer.wav` | Word one. son. Word two. pond. Word three. phone. |
| `english-jijiao7-upper-spelling-u-basic.wav` | Word one. cup. Word two. full. Word three. cute. |
| `english-jijiao7-upper-spelling-u-transfer.wav` | Word one. full. Word two. cut. Word three. cute. |
| `english-jijiao7-upper-spelling-y-basic.wav` | Word one. gym. Word two. story. Word three. cry. |
| `english-jijiao7-upper-spelling-y-transfer.wav` | Word one. city. Word two. cry. Word three. gym. |
| `english-jijiao7-upper-spelling-ai-basic.wav` | Word one. run. Word two. rain. Word three. ran. |
| `english-jijiao7-upper-spelling-ai-transfer.wav` | Word one. till. Word two. tell. Word three. tail. |
| `english-jijiao7-upper-spelling-ay-basic.wav` | Word one. play. Word two. plea. Word three. ploy. |
| `english-jijiao7-upper-spelling-ay-transfer.wav` | Word one. stew. Word two. sty. Word three. stay. |
| `english-jijiao7-upper-spelling-ea-basic.wav` | Word one. head. Word two. seat. Word three. sweat. |
| `english-jijiao7-upper-spelling-ea-transfer.wav` | Word one. leaf. Word two. sweat. Word three. meal. |
| `english-jijiao7-upper-spelling-ee-basic.wav` | Word one. green. Word two. grain. Word three. grin. |
| `english-jijiao7-upper-spelling-ee-transfer.wav` | Word one. fat. Word two. fit. Word three. feet. |
| `english-jijiao7-upper-spelling-ei-basic.wav` | Word one. van. Word two. vine. Word three. vein. |
| `english-jijiao7-upper-spelling-ei-transfer.wav` | Word one. weigh. Word two. wash. Word three. wish. |
| `english-jijiao7-upper-spelling-oo-basic.wav` | Word one. spoon. Word two. wood. Word three. foot. |
| `english-jijiao7-upper-spelling-oo-transfer.wav` | Word one. wood. Word two. spoon. Word three. mood. |
| `english-jijiao7-upper-spelling-ou-basic.wav` | Word one. clod. Word two. cloud. Word three. clued. |
| `english-jijiao7-upper-spelling-ou-transfer.wav` | Word one. rend. Word two. round. Word three. rind. |
| `english-jijiao7-upper-spelling-ow-basic.wav` | Word one. grow. Word two. crowd. Word three. gown. |
| `english-jijiao7-upper-spelling-ow-transfer.wav` | Word one. grow. Word two. gown. Word three. snow. |
| `english-jijiao7-upper-spelling-ar-basic.wav` | Word one. spot. Word two. start. Word three. stir. |
| `english-jijiao7-upper-spelling-ar-transfer.wav` | Word one. mock. Word two. murk. Word three. mark. |
| `english-jijiao7-upper-spelling-er-basic.wav` | Word one. fawn. Word two. fan. Word three. fern. |
| `english-jijiao7-upper-spelling-er-transfer.wav` | Word one. term. Word two. singer. Word three. fern. |
| `english-jijiao7-upper-spelling-ir-basic.wav` | Word one. bird. Word two. bed. Word three. board. |
| `english-jijiao7-upper-spelling-ir-transfer.wav` | Word one. first. Word two. frost. Word three. fast. |
| `english-jijiao7-upper-spelling-or-basic.wav` | Word one. fake. Word two. fur. Word three. fork. |
| `english-jijiao7-upper-spelling-or-transfer.wav` | Word one. north. Word two. ninth. Word three. nurse. |
| `english-jijiao7-upper-spelling-ur-basic.wav` | Word one. nose. Word two. north. Word three. nurse. |
| `english-jijiao7-upper-spelling-ur-transfer.wav` | Word one. boast. Word two. burst. Word three. best. |
| `english-jijiao7-upper-spelling-air-basic.wav` | Word one. far. Word two. fear. Word three. fair. |
| `english-jijiao7-upper-spelling-air-transfer.wav` | Word one. stairs. Word two. stores. Word three. stars. |
| `english-jijiao7-upper-spelling-ing-basic.wav` | Word one. ran. Word two. rim. Word three. ring. |
| `english-jijiao7-upper-spelling-ing-transfer.wav` | Word one. win. Word two. whim. Word three. wing. |

## 冀教版初中英语七年级下册（2024 年审定）

以下 18 段听辨使用 Knowhow 独立编写的台词及词例。通过 Piper 1.8.0 和 LJSpeech medium 美式音色离线合成，为单声道、22,050 Hz、16 位 PCM WAV。ar 录音保留美式 /r/，题内说明了书中的英式标法。 [音色来源](https://brycebeattie.com/files/tts/) · [Piper 模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 脚本 |
| --- | --- |
| `english-jijiao7-lower-permission-listen-basic.wav` | May I join the class trip to the river park? Yes, you may go with your teacher during the day. Please come back before dinner. |
| `english-jijiao7-lower-permission-listen-transfer.wav` | May I go on the class walk and take the boat afterwards? Yes, Lina, you may join the walk with your class. Ask me again about the boat ride when we know its time. |
| `english-jijiao7-lower-trip-listen-basic.wav` | Nora: My aunt will bring me to the bus stop. Mr Green will lead the trip. I’m taking my sketchbook with me. |
| `english-jijiao7-lower-trip-listen-transfer.wav` | Min: Ms Bell will take our group to the fort. I can go with my class. Will your brother come too, Min? No, my brother will stay home. |
| `english-jijiao7-lower-phonics-road-basic.wav` | Group one: cloud, found. Group two: head, seat. Group three: late, map. |
| `english-jijiao7-lower-phonics-road-transfer.wav` | Group one: teach, leaf. Group two: bread, seat. Group three: great, head. |
| `english-jijiao7-lower-phonics-road-consonants-basic.wav` | Group one: drink, bank. Group two: ring, sang. Group three: bed, red. |
| `english-jijiao7-lower-phonics-road-consonants-transfer.wav` | Group one: station, nation. Group two: kitchen, chicken. Group three: basket, jacket. |
| `english-jijiao7-lower-school-schedule-audio-basic.wav` | I have six classes on Tuesday. I like art and music, but science is my favourite. |
| `english-jijiao7-lower-school-schedule-audio-transfer.wav` | Mei: Today I have maths and art. Noor: I have music and art. My favourite subject is music. |
| `english-jijiao7-lower-school-phonics-basic.wav` | Group one: moon, spoon. Group two: book, cook. Group three: bus, sun. |
| `english-jijiao7-lower-school-phonics-transfer.wav` | Group one: goose, boot. Group two: foot, good. Group three: door, floor. |
| `english-jijiao7-lower-school-phonics-ar-al-basic.wav` | Listen to car. Group one: park, dark. Group two: desk, last. Group three: belt, park. |
| `english-jijiao7-lower-school-phonics-ar-al-transfer.wav` | Listen to also. Group one: already, always. Group two: pal, salt. Group three: almost, animal. |
| `english-jijiao7-lower-school-phonics-th-ch-basic.wav` | Group one: this, mother. Group two: thin, bath. Group three: coat, hat. |
| `english-jijiao7-lower-school-phonics-th-ch-transfer.wav` | Group one: chair, teacher. Group two: ship, brush. Group three: that, brother. |
| `english-jijiao7-lower-school-phonics-x-basic.wav` | Group one: box, six. Group two: rice, nice. Group three: pack, pick. |
| `english-jijiao7-lower-school-phonics-x-transfer.wav` | Group one: fox, next. Group two: bus, pass. Group three: take, back. |

### 冀教版七下第 3–4 单元

以下 16 段英语听辨为 Knowhow 独立编写，用同一 LJSpeech medium 美式音色及 Piper 1.8.0 合成。对话读出说话者姓名，便于核对各方给出的信息。音节和重音使用与课文不同的常用词复测。

| 文件 | 脚本 |
| --- | --- |
| `english-jijiao7-lower-club-date-hear-basic.wav` | Mina: Would you like to play chess on Tuesday? Jay: I have a class on Tuesday. How about Wednesday? Mina: The room is booked on Wednesday. Thursday is free. Jay: Thursday is good. Let's meet then. |
| `english-jijiao7-lower-club-date-hear-transfer.wav` | Yao: Can we play chess on Wednesday, Bo? Bo: I have orchestra practice on Wednesday. Could we play on Friday? Yao: I’m free on Friday. Bo: Great. See you on Friday. |
| `english-jijiao7-lower-club-hear-grid-basic.wav` | Dev: I have a swimming lesson on Tuesday. Ana: My school play practice is on Thursday. We’re both free on Saturday. Dev: Let’s play chess on Saturday. |
| `english-jijiao7-lower-club-hear-grid-transfer.wav` | Leo: My workshop is on Monday. Yao: My match is on Wednesday. Could we play chess on Thursday? Leo: Maybe. I still need to check whether the room is free. |
| `english-jijiao7-lower-activities-phonics-ay-basic.wav` | Group one: day, play. Group two: sky, fly. Group three: pet, pen. |
| `english-jijiao7-lower-activities-phonics-ay-transfer.wav` | Group one: train, stay. Group two: said, toy. Group three: book, look. |
| `english-jijiao7-lower-activities-phonics-ng-th-basic.wav` | Group one: reading, skating. Group two: read, skate. Group three: ran, ten. |
| `english-jijiao7-lower-activities-phonics-ng-th-transfer.wav` | Group one: three, thin. Group two: these, mother. Group three: train, tree. |
| `english-jijiao7-lower-friendship-speaker-hear-basic.wav` | Teacher: Can friends enjoy different things? Rui: Friends may enjoy the same sport. Anya: My friend likes football, and I like drawing. She still waits while I finish my picture. |
| `english-jijiao7-lower-friendship-speaker-hear-transfer.wav` | Lei: My friend and I both like cooking. Jo: Mine likes chess while I prefer dance. Yesterday she still helped me practise a talk. |
| `english-jijiao7-lower-friendship-summary-hear-basic.wav` | Yan: My friend and I both like badminton. We meet in the music room on Tuesdays. When I was upset, she waited and listened while I spoke. |
| `english-jijiao7-lower-friendship-summary-hear-transfer.wav` | Nao: I like acting. My friend likes drawing. Yesterday I couldn’t find my script. She checked the stage with me and helped me find it. |
| `english-jijiao7-lower-friend-stress-first-basic.wav` | Group one: team, help. Group two: kindness, quiet. Group three: return, alone. |
| `english-jijiao7-lower-friend-stress-first-transfer.wav` | Group one: paper, open. Group two: arrive, enjoy. Group three: map, turn. |
| `english-jijiao7-lower-friend-stress-second-basic.wav` | Group one: around, today. Group two: window, garden. Group three: chair, close. |
| `english-jijiao7-lower-friend-stress-second-transfer.wav` | Group one: belong, again. Group two: winter, story. Group three: light, friend. |

### 冀教版七下第 5–6 单元

以下 22 段听辨使用 Knowhow 独立编写的对话、单词和图解，采用 Piper 1.8.0 和同一 LJSpeech medium 美式音色合成。对话读出说话者姓名，there 和 north 两组录音保留美式 /r/，题目给出参照音和相应说明。

| 文件 | 脚本 |
| --- | --- |
| `english-jijiao7-lower-neighbourhood-place-hear-basic.wav` | Teacher: Has Aki moved? Bo: Yes, Aki moved last Sunday. There is a small park next to the new flat. The public library is on a different street. |
| `english-jijiao7-lower-neighbourhood-place-hear-transfer.wav` | Mina: I moved last Friday. There is a gym next to my home. Bo: I live near the square. I play chess in the square with my neighbours. |
| `english-jijiao7-lower-neighbourhood-deal-hear-basic.wav` | Lin: Can you teach me to play shuttlecock on Saturday at ten? Nao: I’m not free on Saturday. How about Sunday at ten? Lin: That works for me. See you then. |
| `english-jijiao7-lower-neighbourhood-deal-hear-transfer.wav` | Mei: Shall we practise cycling hand signals on Monday? Rui: I’m busy on Monday. Could we meet on Tuesday at half past four by the library? Mei: Yes. Let’s meet there. |
| `english-jijiao7-lower-neighbourhood-check-hear-basic.wav` | Ali: I went past the old bookshop today. It’s still there. A small gym opened next to it on Monday. There isn’t a swimming pool on that street. |
| `english-jijiao7-lower-neighbourhood-check-hear-transfer.wav` | Ana: The new centre has a small pool inside. Could we meet there on Friday? Rui: Friday might work, but I haven’t checked the time yet. I’ll let you know. |
| `english-jijiao7-lower-neighbourhood-phonics-ow-eigh-basic.wav` | Group one: town, brown. Group two: snow, grow. Group three: bay, day. |
| `english-jijiao7-lower-neighbourhood-phonics-ow-eigh-transfer.wav` | Group one: eight, weight. Group two: height, night. Group three: town, down. |
| `english-jijiao7-lower-neighbourhood-phonics-ere-ee-basic.wav` | Listen to there. Group one: where, bear. Group two: here, deer. Group three: tree, green. |
| `english-jijiao7-lower-neighbourhood-phonics-ere-ee-transfer.wav` | Group one: feet, green. Group two: where, bear. Group three: bread, head. |
| `english-jijiao7-lower-neighbourhood-phonics-ds-basic.wav` | Group one: roads, beds. Group two: cats, hats. Group three: buses, dishes. |
| `english-jijiao7-lower-neighbourhood-phonics-ds-transfer.wav` | Group one: sides, cards. Group two: wishes, watches. Group three: books, parks. |
| `english-jijiao7-lower-changes-panels-basic.wav` | There was no lift in the building before. There are two lifts now. Both are in use. |
| `english-jijiao7-lower-changes-panels-transfer.wav` | The reading room is open now. A station is proposed for next year. It hasn’t opened yet. |
| `english-jijiao7-lower-diy-maker-hear-basic.wav` | Mr Hall: Aya, what will you make? Aya: I’ll make a bookmark for my grandma. Jin: My project is a stand for our model. |
| `english-jijiao7-lower-diy-maker-hear-transfer.wav` | Noor: I’ll make a folded card for my aunt. Bo: I’ll make a paper frame. It’s for the reading club. Teacher: Please write the recipient on your plan. |
| `english-jijiao7-lower-diy-recap-hear-basic.wav` | Lina: I made small labels from card. My partner took the large sheets and folded the envelopes. |
| `english-jijiao7-lower-diy-recap-hear-transfer.wav` | Kai: I made a tag for our plant. Rui: I made a paper sign for the classroom door. Kai: We put the two pieces where the class could use them. |
| `english-jijiao7-lower-diy-phonics-or-oo-basic.wav` | Listen to north. Group one: short, sport. Group two: start, part. Group three: meet, seat. |
| `english-jijiao7-lower-diy-phonics-or-oo-transfer.wav` | Group one: good, foot. Group two: food, moon. Group three: road, coat. |
| `english-jijiao7-lower-diy-phonics-sh-dr-basic.wav` | Group one: shell, dish. Group two: sell, bus. Group three: red, ride. |
| `english-jijiao7-lower-diy-phonics-sh-dr-transfer.wav` | Group one: drop, drink. Group two: shop, shell. Group three: top, track. |

### 第 7–8 单元和总复习

台词由 Knowhow 编写，使用 Piper 1.8 和 en_US-ljspeech-medium 声线合成。四个语调范例用 Praat 调整并复测基频，按片段记录升降方向。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao7-lower-diet-choice-hear-basic.wav` | Mei usually takes noodles for lunch. Today the cook offered her more noodles, but Mei asked for some vegetables instead. |
| `english-jijiao7-lower-diet-choice-hear-transfer.wav` | Ari said, I already brought fruit, so I'll choose water. Rui said, I'm adding some beans to my rice. |
| `english-jijiao7-lower-diet-dream-hear-basic.wav` | I used to have the same snack after class. In a dream, the bowl on my desk started talking to me. Once I woke up, I thought about trying a different snack. |
| `english-jijiao7-lower-diet-dream-hear-transfer.wav` | Yue dreamed that her sandwich could talk. When she woke up, she decided she would pack two different items for lunch the next day. |
| `english-jijiao7-lower-diet-phonics-ou-ea-basic.wav` | Group one: could, would. Group two: found, cloud. Group three: round, ground. |
| `english-jijiao7-lower-diet-phonics-ou-ea-transfer.wav` | Listen to bread. Group one: head, ready. Group two: team, leaf. Group three: great, break. |
| `english-jijiao7-lower-diet-phonics-er-basic.wav` | Listen to the end of later. Group one: teacher, speaker. Group two: loud, proud. Group three: seat, team. |
| `english-jijiao7-lower-diet-phonics-er-transfer.wav` | Group one: farmer, listener. Group two: agree, return. Group three: book, cook. |
| `english-jijiao7-lower-diet-phonics-tr-ts-basic.wav` | Listen to the start of try. Group one: train, tree. Group two: chair, cheese. Group three: drain, dream. |
| `english-jijiao7-lower-diet-phonics-tr-ts-transfer.wav` | Group one: seats, coats. Group two: seeds, roads. Group three: buses, dishes. |
| `english-jijiao7-lower-movement-used-to-basic.wav` | I'm Ida. I used to walk home from school, but now I cycle. |
| `english-jijiao7-lower-movement-used-to-transfer.wav` | I used to play ball after school nearly every day. This term, I go on short bike rides with my uncle at weekends. |
| `english-jijiao7-lower-nature-plants-main-basic.wav` | The students looked at two plants by the path. One said, These plants give some insects food. Another added, That tall grass gives small animals a place to hide. |
| `english-jijiao7-lower-nature-plants-main-transfer.wav` | The berries on this bush can feed birds. Look at the hedge, too. It gives the birds cover if they need a place to hide. |
| `english-jijiao7-lower-nature-plants-relisten-basic.wav` | Beside the path, Sophie noticed that roots helped keep the soil in place. There was much less loose soil around the plants after the rain. |
| `english-jijiao7-lower-nature-plants-relisten-transfer.wav` | The leaves shade the bench in the afternoon. A little farther along, the bush gives small birds cover. |
| `english-jijiao7-lower-nature-intonation-question-basic.wav` | Can bees find water here?（基频中位值 205→261 Hz） |
| `english-jijiao7-lower-nature-intonation-question-transfer.wav` | Where can bees find water?（基频中位值 181→120 Hz） |
| `english-jijiao7-lower-nature-intonation-choice-basic.wav` | Would you plant mint or beans?（基频中位值 175→245 Hz、207→181 Hz） |
| `english-jijiao7-lower-nature-intonation-choice-transfer.wav` | Should we check the pond or the hedge?（基频中位值 168→250 Hz、172→117 Hz） |
| `english-jijiao7-lower-wrap1-listen-card-basic.wav` | The old water tower stands behind the railway station. It once stored water for the station. Today you can see its original water tank on a guided visit. |
| `english-jijiao7-lower-wrap1-listen-card-transfer.wav` | The stone arch is beside North Square. The front steps are closed for repair, so please use the side gate. |
| `english-jijiao7-lower-wrap2-listen-school-basic.wav` | Lina says she looks forward to science on Tuesdays. Her group gets to test its own ideas. They can use the results in their next lesson. |
| `english-jijiao7-lower-wrap2-listen-school-transfer.wav` | Bo likes recording data in geography. May told him she enjoys comparing maps after class. They agreed to show each other one example. |
| `english-jijiao7-lower-wrap2-sound-basic.wav` | Group one: room, moon. Group two: good, boot. Group three: book, cool. |
| `english-jijiao7-lower-wrap2-sound-transfer.wav` | Listen to book. Group one: look, cook. Group two: boot, food. Group three: coat, boat. |
| `english-jijiao7-lower-wrap3-listen-slot-basic.wav` | The coding club on Tuesday is full. There is one place left in the drama club on Tuesday. The chess group meets on Wednesday. |
| `english-jijiao7-lower-wrap3-listen-slot-transfer.wav` | Jay can stay at school on Thursday only. Sketching meets that day. The teacher said, Please sign up before lunch. The repair club meets on Tuesday. |
| `english-jijiao7-lower-wrap4-listen-roles-basic.wav` | Ben lent a pencil to the new pupil. Mira showed him how to get to the classroom. The art teacher gave the class a new timetable. |
| `english-jijiao7-lower-wrap4-listen-roles-transfer.wav` | Tao had a spare notebook and lent it to the new pupil. Nia opened the class calendar and showed her how to read the dates for the next activities. |
| `english-jijiao7-lower-wrap5-listen-change-basic.wav` | There was a ticket booth on this corner before. Now there is a repair corner in its place. The old bus stop was one street farther away. |
| `english-jijiao7-lower-wrap5-listen-change-transfer.wav` | The paths used to be narrow. They are wider now. A drinking fountain has been proposed, but nobody has approved the plan yet. |
| `english-jijiao7-lower-wrap6-listen-diy-basic.wav` | Lea started with a piece of card. She marked two fold lines, folded the edges, and then fixed the card in place. |
| `english-jijiao7-lower-wrap6-listen-diy-transfer.wav` | First, trace a circle with a pencil. Cut it out next. When the circle is ready, tie on the string. |
| `english-jijiao7-lower-wrap7-listen-habits-basic.wav` | Yun said she was tired at registration. She plans to try keeping the same bedtime on school nights. Next week she will check how the routine is going. |
| `english-jijiao7-lower-wrap7-listen-habits-transfer.wav` | One student offered to walk with the other on two afternoons. They agreed to make short notes after the walks and compare the notes on Friday. |
| `english-jijiao7-lower-wrap8-listen-threat-basic.wav` | A student saw loose fishing line beside the park pond. The group decided to tell the staff and stay on the public path. |
| `english-jijiao7-lower-wrap8-listen-threat-transfer.wav` | The pupils heard there were bright path lights near a crossing used by animals. They plan to ask staff to look at the direction of the lights. |

### 冀教版七下语音附录

Knowhow 用独立选取的例词和台词编写听辨题，用 Piper 1.8 和 LJSpeech medium 合成。语调录音的升降段通过 Praat 调整并复测。复用的语调和规则词尾录音见各自原有条目。

| 文件 | 范读 |
| --- | --- |
| `english-jijiao7-lower-appendix-spelling-b-basic.wav` | Listen. Cab. Thumb. |
| `english-jijiao7-lower-appendix-spelling-b-transfer.wav` | Listen. Climb. Crib. |
| `english-jijiao7-lower-appendix-spelling-c-basic.wav` | Listen. Cedar. Special. Picnic. |
| `english-jijiao7-lower-appendix-spelling-c-transfer.wav` | Listen. Ocean. Camp. Cent. |
| `english-jijiao7-lower-appendix-spelling-d-basic.wav` | Listen. Seed. |
| `english-jijiao7-lower-appendix-spelling-d-transfer.wav` | Listen. Made. |
| `english-jijiao7-lower-appendix-spelling-f-basic.wav` | Listen. Fine. A bag of sand. |
| `english-jijiao7-lower-appendix-spelling-f-transfer.wav` | Listen. A pair of gloves. Life. |
| `english-jijiao7-lower-appendix-spelling-g-basic.wav` | Listen. Gate. Gentle. |
| `english-jijiao7-lower-appendix-spelling-g-transfer.wav` | Listen. Badge. Garden. |
| `english-jijiao7-lower-appendix-spelling-h-basic.wav` | Listen. Harvest. An hour. |
| `english-jijiao7-lower-appendix-spelling-h-transfer.wav` | Listen. An honest pupil. Hallway. |
| `english-jijiao7-lower-appendix-spelling-j-basic.wav` | Listen. Jacket. |
| `english-jijiao7-lower-appendix-spelling-j-transfer.wav` | Listen. Adjust. |
| `english-jijiao7-lower-appendix-spelling-k-basic.wav` | Listen. Ski. |
| `english-jijiao7-lower-appendix-spelling-k-transfer.wav` | Listen. Bake. |
| `english-jijiao7-lower-appendix-spelling-l-basic.wav` | Listen. Lantern. Talk. |
| `english-jijiao7-lower-appendix-spelling-l-transfer.wav` | Listen. Walk. Bell. |
| `english-jijiao7-lower-appendix-spelling-m-basic.wav` | Listen. Maple. |
| `english-jijiao7-lower-appendix-spelling-m-transfer.wav` | Listen. Room. |
| `english-jijiao7-lower-appendix-spelling-n-basic.wav` | Listen. Noon. Ink. |
| `english-jijiao7-lower-appendix-spelling-n-transfer.wav` | Listen. Bank. Rain. |
| `english-jijiao7-lower-appendix-spelling-p-basic.wav` | Listen. Pond. |
| `english-jijiao7-lower-appendix-spelling-p-transfer.wav` | Listen. Cap. |
| `english-jijiao7-lower-appendix-spelling-r-basic.wav` | Listen. Ribbon. |
| `english-jijiao7-lower-appendix-spelling-r-transfer.wav` | Listen. Arrive. |
| `english-jijiao7-lower-appendix-spelling-s-basic.wav` | Listen. Sand. Music. Sugar. Usual. |
| `english-jijiao7-lower-appendix-spelling-s-transfer.wav` | Listen. Treasure. Sure. Easy. Sale. |
| `english-jijiao7-lower-appendix-spelling-t-basic.wav` | Listen. Tent. |
| `english-jijiao7-lower-appendix-spelling-t-transfer.wav` | Listen. Stamp. |
| `english-jijiao7-lower-appendix-spelling-v-basic.wav` | Listen. Village. |
| `english-jijiao7-lower-appendix-spelling-v-transfer.wav` | Listen. Save. |
| `english-jijiao7-lower-appendix-spelling-w-basic.wav` | Listen. Wet. |
| `english-jijiao7-lower-appendix-spelling-w-transfer.wav` | Listen. Always. |
| `english-jijiao7-lower-appendix-spelling-x-basic.wav` | Listen. Box. Exact. |
| `english-jijiao7-lower-appendix-spelling-x-transfer.wav` | Listen. Example. Taxi. |
| `english-jijiao7-lower-appendix-spelling-y-basic.wav` | Listen. Yard. |
| `english-jijiao7-lower-appendix-spelling-y-transfer.wav` | Listen. Beyond. |
| `english-jijiao7-lower-appendix-spelling-z-basic.wav` | Listen. Zebra. |
| `english-jijiao7-lower-appendix-spelling-z-transfer.wav` | Listen. Freeze. |
| `english-jijiao7-lower-appendix-spelling-ch-basic.wav` | Listen. Cherry. Ache. Chef. |
| `english-jijiao7-lower-appendix-spelling-ch-transfer.wav` | Listen. Echo. Brochure. Bench. |
| `english-jijiao7-lower-appendix-spelling-ck-basic.wav` | Listen. Sock. |
| `english-jijiao7-lower-appendix-spelling-ck-transfer.wav` | Listen. Jacket. |
| `english-jijiao7-lower-appendix-spelling-dr-basic.wav` | Listen. Drop. |
| `english-jijiao7-lower-appendix-spelling-dr-transfer.wav` | Listen. Dream. |
| `english-jijiao7-lower-appendix-spelling-ds-basic.wav` | Listen. Cards. |
| `english-jijiao7-lower-appendix-spelling-ds-transfer.wav` | Listen. Seeds. |
| `english-jijiao7-lower-appendix-spelling-gh-basic.wav` | Listen. Cough. Night. |
| `english-jijiao7-lower-appendix-spelling-gh-transfer.wav` | Listen. Light. Enough. |
| `english-jijiao7-lower-appendix-spelling-gn-basic.wav` | Listen. Design. |
| `english-jijiao7-lower-appendix-spelling-gn-transfer.wav` | Listen. Reign. |
| `english-jijiao7-lower-appendix-spelling-gu-basic.wav` | Listen. Guest. |
| `english-jijiao7-lower-appendix-spelling-gu-transfer.wav` | Listen. Guide. |
| `english-jijiao7-lower-appendix-spelling-kn-basic.wav` | Listen. Knee. |
| `english-jijiao7-lower-appendix-spelling-kn-transfer.wav` | Listen. Knock. |
| `english-jijiao7-lower-appendix-spelling-mn-basic.wav` | Listen. Column. |
| `english-jijiao7-lower-appendix-spelling-mn-transfer.wav` | Listen. Hymn. |
| `english-jijiao7-lower-appendix-spelling-ng-basic.wav` | Listen. Wing. |
| `english-jijiao7-lower-appendix-spelling-ng-transfer.wav` | Listen. Sung. |
| `english-jijiao7-lower-appendix-spelling-nk-basic.wav` | Listen. Pink. |
| `english-jijiao7-lower-appendix-spelling-nk-transfer.wav` | Listen. Sink. |
| `english-jijiao7-lower-appendix-spelling-ph-basic.wav` | Listen. Phone. |
| `english-jijiao7-lower-appendix-spelling-ph-transfer.wav` | Listen. Dolphin. |
| `english-jijiao7-lower-appendix-spelling-qu-basic.wav` | Listen. Quiz. |
| `english-jijiao7-lower-appendix-spelling-qu-transfer.wav` | Listen. Queen. |
| `english-jijiao7-lower-appendix-spelling-sh-basic.wav` | Listen. Shell. |
| `english-jijiao7-lower-appendix-spelling-sh-transfer.wav` | Listen. Brush. |
| `english-jijiao7-lower-appendix-spelling-sion-basic.wav` | Listen. Vision. |
| `english-jijiao7-lower-appendix-spelling-sion-transfer.wav` | Listen. Occasion. |
| `english-jijiao7-lower-appendix-spelling-ssion-basic.wav` | Listen. Mission. |
| `english-jijiao7-lower-appendix-spelling-ssion-transfer.wav` | Listen. Discussion. |
| `english-jijiao7-lower-appendix-spelling-tch-basic.wav` | Listen. Fetch. |
| `english-jijiao7-lower-appendix-spelling-tch-transfer.wav` | Listen. Match. |
| `english-jijiao7-lower-appendix-spelling-th-basic.wav` | Listen. Thin. Then. |
| `english-jijiao7-lower-appendix-spelling-th-transfer.wav` | Listen. Those. Thick. |
| `english-jijiao7-lower-appendix-spelling-tle-basic.wav` | Listen. Gentle. |
| `english-jijiao7-lower-appendix-spelling-tle-transfer.wav` | Listen. Turtle. |
| `english-jijiao7-lower-appendix-spelling-tr-basic.wav` | Listen. Trail. |
| `english-jijiao7-lower-appendix-spelling-tr-transfer.wav` | Listen. Trust. |
| `english-jijiao7-lower-appendix-spelling-tion-basic.wav` | Listen. Station. |
| `english-jijiao7-lower-appendix-spelling-tion-transfer.wav` | Listen. Direction. |
| `english-jijiao7-lower-appendix-spelling-ts-basic.wav` | Listen. Boots. |
| `english-jijiao7-lower-appendix-spelling-ts-transfer.wav` | Listen. Seats. |
| `english-jijiao7-lower-appendix-spelling-ture-basic.wav` | Listen. Culture. |
| `english-jijiao7-lower-appendix-spelling-ture-transfer.wav` | Listen. Lecture. |
| `english-jijiao7-lower-appendix-spelling-wh-basic.wav` | Listen. Where. Whole. |
| `english-jijiao7-lower-appendix-spelling-wh-transfer.wav` | Listen. Whose. When. |
| `english-jijiao7-lower-appendix-spelling-wr-basic.wav` | Listen. Wrist. |
| `english-jijiao7-lower-appendix-spelling-wr-transfer.wav` | Listen. Wreck. |
| `english-jijiao7-lower-appendix-syllable-one-basic.wav` | Listen to these words. Shelf. River. Window. |
| `english-jijiao7-lower-appendix-syllable-one-transfer.wav` | Listen to these words. Happy. Gate. Garden. |
| `english-jijiao7-lower-appendix-stress-primary-basic.wav` | Listen to lemon. Now listen to begin. |
| `english-jijiao7-lower-appendix-stress-primary-transfer.wav` | Listen to hotel. Now listen to window. |
| `english-jijiao7-lower-appendix-stress-secondary-basic.wav` | Listen to education. Education. |
| `english-jijiao7-lower-appendix-stress-secondary-transfer.wav` | Listen to celebration. Celebration. |
| `english-jijiao7-lower-appendix-intonation-ellipsis-basic.wav` | More water?（片段的基频中位值 187→293 Hz） |
| `english-jijiao7-lower-appendix-intonation-ellipsis-transfer.wav` | Your map?（片段的基频中位值 136→201 Hz） |
| `english-jijiao7-lower-appendix-intonation-statement-basic.wav` | The gate is open.（片段的基频中位值 169→103 Hz） |
| `english-jijiao7-lower-appendix-intonation-statement-transfer.wav` | The show starts now.（片段的基频中位值 206→134 Hz） |
| `english-jijiao7-lower-appendix-intonation-list-basic.wav` | We need pens, labels, and string.（片段的基频中位值 280→364 Hz、202→291 Hz、165→128 Hz） |
| `english-jijiao7-lower-appendix-intonation-list-transfer.wav` | The trip includes a park, a bridge, and a museum.（片段的基频中位值 168→265 Hz、160→218 Hz、165→119 Hz） |

## 冀教版初中英语九年级上册原创听辨

Knowhow 独立编写台词，用 Piper 1.8 和本页所列 LJSpeech medium 声线离线生成。用说话人提示和短停顿区分轮次。

| 文件 | 完整台词 |
| --- | --- |
| `english-jijiao9-upper-health-event-listen-basic.wav` | Sam's team won the match. After everyone came off the court, Sam told his coach that he felt dizzy. The coach asked what he had noticed during the game. |
| `english-jijiao9-upper-health-event-listen-transfer.wav` | After the relay, Maia said that she felt unwell. Her teacher asked when the feeling had started. Maia's partner offered to carry her bag. |
| `english-jijiao9-upper-health-hypothesis-listen-basic.wav` | Jo said her stomach hurt after practice. She wondered if something she ate earlier could explain it, but said she was unsure. Her coach wrote down when the practice ended. |
| `english-jijiao9-upper-health-hypothesis-listen-transfer.wav` | Miro told an adult he felt unwell after the event. He said he'd eaten a snack earlier. The written note says they did not know what had made him feel unwell. |
| `english-jijiao9-upper-health-diary-listen-basic.wav` | The pupil noticed a headache after practice and told the organiser. Then the pupil rested in the staff room and went back to the club the next morning. |
| `english-jijiao9-upper-health-diary-listen-transfer.wav` | Yesterday I sat out in the afternoon and took notes for the team. My next step was a plan, not something I had done yet. I planned to speak to the teacher the next morning. |
| `english-jijiao9-upper-health-clinic-listen-basic.wav` | The school nurse asked two questions. Emi said she had already told a teacher and had noticed the headache in the morning. She said she had not taken anything for it. |
| `english-jijiao9-upper-health-clinic-listen-transfer.wav` | The student said he had felt unusually tired since lunch. The nurse said, I'd like to talk with the adult who came with you. The student pointed to the chair by the door. |
| `english-jijiao9-upper-communication-speakers-listen-basic.wav` | When our meeting finishes, I want to read the decisions back, said Nia. Last time two pupils both did the same job because nobody knew who had agreed to do it. |
| `english-jijiao9-upper-communication-speakers-listen-transfer.wav` | Amin said that several files were hard to find after the last meeting. Eva added that the note should name who will check each version and when. |
| `english-jijiao9-upper-communication-proposal-listen-basic.wav` | Thursday may be difficult for me because my club meets then. Would Friday after class work instead? If it does, I can bring the notes. |
| `english-jijiao9-upper-communication-proposal-listen-transfer.wav` | I can't stay on Tuesday. How about a quick call on Wednesday? I can't start before four. Could you check whether that time works for the others? |
| `english-jijiao9-upper-communication-relisten-detail-basic.wav` | We'll meet on Thursday. I said room two, but I meant room three. Ann will still bring the folder. Everything else on the card stays the same. |
| `english-jijiao9-upper-communication-relisten-detail-transfer.wav` | We'll still start at three. For the check-in, please use the desk. Sorry, I mean the door by the side of it. Keep the same start time. |
| `english-jijiao9-upper-arts-online-conversation-basic.wav` | Lian said that her group would put on a short play for the arts fair. Another student asked about a film. Lian said a different club was preparing one. |
| `english-jijiao9-upper-arts-online-conversation-transfer.wav` | Alia has finished a short poem for the fair. Rui said that he hadn't finished his calligraphy display. He was still collecting material for it. |
| `english-jijiao9-upper-arts-favourite-listen-basic.wav` | I enjoy watching plays, said Lin. In one scene an actor paused before a reply. That changed how I understood the next line. |
| `english-jijiao9-upper-arts-favourite-listen-transfer.wav` | Yao likes the rhythm of a short poem. Tess prefers a film she saw at school. She noticed how part of it used images without any dialogue. |
| `english-jijiao9-upper-contribution-discussion-listen-basic.wav` | Daniel helped with the neighbourhood history project. Mei and Omar interviewed residents, and Daniel checked the names before the stories were published. |
| `english-jijiao9-upper-contribution-discussion-listen-transfer.wav` | Asha invited former pupils to speak. Other students wrote out the interviews and put up the display. The exhibition was ready by Friday. |
| `english-jijiao9-upper-contribution-discussion-infer-basic.wav` | Rui said that the committee finally answered the letter. Mara replied, That's good. Who did they send their reply to? |
| `english-jijiao9-upper-contribution-discussion-infer-transfer.wav` | The club hoped to save the hall in March, said Ivo. Did they vote on it that month, asked Lara, or only suggest it? We could look at the old minutes. |
| `english-jijiao9-upper-contribution-profile-listen-basic.wav` | The group invited three neighbours. Mina trained two volunteers. Orla designed the signs, and Theo recorded the stories. |
| `english-jijiao9-upper-contribution-profile-listen-transfer.wav` | Amir had already invited the guests when the room booking changed. He said he would check the new booking in the morning. |
| `english-jijiao9-upper-chinatown-visit-listen-basic.wav` | I saw lanterns over the gate this afternoon, Lila said. Jun told me about a parade by the library last year, but I was away that week. |
| `english-jijiao9-upper-chinatown-visit-listen-transfer.wav` | There was a notice at the station saying the lion dance starts at noon, said Mira. I haven't seen the dance yet. I'm meeting my uncle at eleven. |
| `english-jijiao9-upper-chinatown-diary-listen-basic.wav` | We ate lunch near the square, said Mel. Next week there might be a lantern walk. If we get a place, I'll bring the guide to school afterwards. |
| `english-jijiao9-upper-chinatown-diary-listen-transfer.wav` | Today one shopkeeper explained why he changed the window each spring. We might bring our class back some time, but we haven't asked our teacher yet. |
| `english-jijiao9-upper-air-demonstration-listen-basic.wav` | I thought the card would drop at once, said Ros. But we watched it stay in place for a short time. Then it began to tilt. |
| `english-jijiao9-upper-air-demonstration-listen-transfer.wav` | We wrote down when the card moved, said Ana. It shifted after several seconds. I suspect air entered along the edge, but we did not check for a gap. |

### 九年级上册总复习

以下录音用 Knowhow 独立编写的校园和课堂对话，使用 Piper 1.8 和 LJSpeech medium 声线合成。

| WAV | 原创台词 |
| --- | --- |
| `english-jijiao9-upper-review-health-listening-sequence-basic.wav` | This month I went for a walk after lunch on Mondays, Tuesdays and Thursdays. I thought about running in the evening, but I haven't tried that yet. |
| `english-jijiao9-upper-review-health-listening-sequence-transfer.wav` | We'll usually meet by the front door after our last lesson. If it rains, come to the indoor hall. The time will stay the same. |
| `english-jijiao9-upper-review-communication-hear-repair-basic.wav` | Jia thought her room was being taken by another group. Leon showed her the booking board. Their names were on different lines for different times, so they agreed to share the space. |
| `english-jijiao9-upper-review-communication-hear-repair-transfer.wav` | I misunderstood when you needed the cable, Max told Jo. I'll take it back before the doors open and send you a message once it's there. |
| `english-jijiao9-upper-review-communication-hear-advice-basic.wav` | Before anyone heads over, could you ask the group which key we should use? The building manager left two different ones, and we haven't checked the label. |
| `english-jijiao9-upper-review-communication-hear-advice-transfer.wav` | If Dev doesn't reply while you're on your way, try the reception desk. They can tell you whether the side room is open today. |
| `english-jijiao9-upper-review-arts-listen-character-choice-basic.wav` | Milo planned to leave a note on the exhibition wall. When he arrived, another volunteer had taken down half the display. He brought the note to the front desk instead. |
| `english-jijiao9-upper-review-arts-listen-character-choice-transfer.wav` | At first, Ren wanted to finish all the captions alone. Two signs ended up with the wrong names. Before opening, she invited the other club to check the labels with her. |
| `english-jijiao9-upper-review-arts-hear-genre-evidence-basic.wav` | The scene has music but no spoken words. A performer holds out an empty hat, pulls back and then bows. We follow the story through those movements. |
| `english-jijiao9-upper-review-arts-hear-genre-evidence-transfer.wav` | I've only seen the minute they showed us at the fair. There was no dialogue in that clip. I can't say what the rest of the film sounds like. |
| `english-jijiao9-upper-review-people-listen-inventor-credit-basic.wav` | The student display was a team effort. Bo led the trial and wrote down the problems. Lina fixed the labels after readers tested them. |
| `english-jijiao9-upper-review-people-listen-inventor-credit-transfer.wav` | The idea for the print display was proposed in March. The doors first opened to visitors in May. In July the staff packed up the collection. |
| `english-jijiao9-upper-review-culture-name-listen-basic.wav` | Please put your given name in the first box and your family name in the second, said the receptionist. You can leave the preferred name box empty if you like. |
| `english-jijiao9-upper-review-culture-name-listen-transfer.wav` | The badge reads Alma Reyes, said the guide. Would you prefer Doctor Reyes or Alma? Alma, please, the visitor replied. |
| `english-jijiao9-upper-review-science-listening-order-basic.wav` | First I labelled the two columns. Then I recorded what was visible from the window. Finally I added the exact time to the second entry. |
| `english-jijiao9-upper-review-science-listening-order-transfer.wav` | We have two times already, but they were taken with different timers. Next time we'll use one kind for both groups. We haven't repeated the walk yet. |
| `english-jijiao9-upper-review-science-listen-match-evidence-basic.wav` | We have two times, but the distances are different, said Isla. To compare the motion fairly, can we find two times for equal distances? |
| `english-jijiao9-upper-review-science-listen-match-evidence-transfer.wav` | Both teams used the same start and finish marks, said Lin. We checked that this morning. We haven't collected data from any other schools. |

## 冀教版小学英语三年级上册原创听辨

以下校园、家庭和活动对话为 Knowhow 独立编写。字母、短元音和动作听辨用 Piper 1.8 与 LJSpeech medium 合成。

| WAV | 原创台词 |
| --- | --- |
| `english-jijiao3-upper-hello-names-listening-basic.wav` | Hello, I'm Tess. What's your name? Hi, I'm Milo. |
| `english-jijiao3-upper-hello-names-listening-transfer.wav` | My name is Ana. What's your name? My name is Jo. Hello, Ana. |
| `english-jijiao3-upper-name-song-turn-basic.wav` | Hello! What's your name? |
| `english-jijiao3-upper-name-song-turn-transfer.wav` | Hi, my name is Sam. What's your name? |
| `english-jijiao3-upper-health-greeting-respond-basic.wav` | Hi, Mei. How are you today? |
| `english-jijiao3-upper-health-greeting-respond-transfer.wav` | How are you, Bo? I'm fine, thanks. |
| `english-jijiao3-upper-morning-in-class-basic.wav` | Good morning, class! It's eight o'clock. Hello, everyone. |
| `english-jijiao3-upper-morning-in-class-transfer.wav` | Good morning, Bo. It's Ms Zhao. |
| `english-jijiao3-upper-hello-review-listening-order-basic.wav` | Hi, Pat! How are you? Bye, Pat! |
| `english-jijiao3-upper-hello-review-listening-order-transfer.wav` | What's your name? My name is Lew. Goodbye, Lew! |
| `english-jijiao3-upper-school-tour-place-listen-basic.wav` | This is the playground. We can play here after class. |
| `english-jijiao3-upper-school-tour-place-listen-transfer.wav` | This is the library. Let's read here. The playground is outside. |
| `english-jijiao3-upper-classroom-letter-listen-a-g-basic.wav` | The letter is F. |
| `english-jijiao3-upper-classroom-letter-listen-a-g-transfer.wav` | D. Then G. |
| `english-jijiao3-upper-library-letter-h-n-basic.wav` | Hand. Hand. |
| `english-jijiao3-upper-library-letter-h-n-transfer.wav` | Map. Lamp. |
| `english-jijiao3-upper-school-chant-sounds-a-n-basic.wav` | Book. Bag. |
| `english-jijiao3-upper-school-chant-sounds-a-n-transfer.wav` | Jam. Jet. |
| `english-jijiao3-upper-colour-chant-point-basic.wav` | Point to blue. |
| `english-jijiao3-upper-colour-chant-point-transfer.wav` | Point to orange first. Then point to purple. |
| `english-jijiao3-upper-colour-letter-id-basic.wav` | Look for the red S. |
| `english-jijiao3-upper-colour-letter-id-transfer.wav` | Can you see the green R? Please show me the card. |
| `english-jijiao3-upper-colour-letter-chant-o-z-basic.wav` | Pencil. Pen. |
| `english-jijiao3-upper-colour-letter-chant-o-z-transfer.wav` | Ruler. Sun. |
| `english-jijiao3-upper-colour-review-listen-colour-basic.wav` | Colour the star red. Colour the circle yellow. |
| `english-jijiao3-upper-colour-review-listen-colour-transfer.wav` | Make the square green and the circle blue. |
| `english-jijiao3-upper-introduce-friend-hear-name-basic.wav` | Hi, I'm Ken. This is my friend. Her name is Mia. |
| `english-jijiao3-upper-introduce-friend-hear-name-transfer.wav` | I'm Luz. This is my friend. His name is Kai. |
| `english-jijiao3-upper-friends-lend-ruler-basic.wav` | May I use your ruler, please? Sure. Here you are. |
| `english-jijiao3-upper-friends-lend-ruler-transfer.wav` | Can I use your pencil? Yes. Here you are. |
| `english-jijiao3-upper-friends-story-sound-a-basic.wav` | Cap. Map. Pen. |
| `english-jijiao3-upper-friends-story-sound-a-transfer.wav` | Can. Cat. Sit. Red. |
| `english-jijiao3-upper-friends-review-hear-link-basic.wav` | Lan has one red pen. Min has one blue pen. |
| `english-jijiao3-upper-friends-review-hear-link-transfer.wav` | Ming has a green pencil box. Tian has a yellow pencil box. |
| `english-jijiao3-upper-robot-task-hear-build-basic.wav` | Let's make a paper robot. Find the head first. Then find one hand. |
| `english-jijiao3-upper-robot-task-hear-build-transfer.wav` | Put on the arms first. Then add the legs. |
| `english-jijiao3-upper-robot-count-six-ten-basic.wav` | Six legs. Seven arms. |
| `english-jijiao3-upper-robot-count-six-ten-transfer.wav` | Eight hands. Nine fingers. |
| `english-jijiao3-upper-body-song-listen-actions-basic.wav` | Clap your hands. Clap your hands. Now stop. |
| `english-jijiao3-upper-body-song-listen-actions-transfer.wav` | Wave one hand once. Clap your hands twice. |
| `english-jijiao3-upper-different-story-sound-e-basic.wav` | Red. Bed. Hand. |
| `english-jijiao3-upper-different-story-sound-e-transfer.wav` | Left. Pen. Pin. Pan. |
| `english-jijiao3-upper-body-review-colour-shape-basic.wav` | Colour the two hands red. Leave the feet white. |
| `english-jijiao3-upper-body-review-colour-shape-transfer.wav` | Colour both eyes blue and one foot green. |
| `english-jijiao3-upper-family-listen-member-name-basic.wav` | This is my sister. Her name is Anna. I'm Pip. |
| `english-jijiao3-upper-family-listen-member-name-transfer.wav` | I'm Rui. This is my brother. His name is Sam. |
| `english-jijiao3-upper-family-listen-job-name-basic.wav` | This is my mother, Mina. She's a bus driver. |
| `english-jijiao3-upper-family-listen-job-name-transfer.wav` | My brother is a worker. My father is a teacher. |
| `english-jijiao3-upper-family-story-sound-i-basic.wav` | Dish. Fish. Red. Cat. |
| `english-jijiao3-upper-family-story-sound-i-transfer.wav` | Win. Sit. Set. Sat. |
| `english-jijiao3-upper-family-review-match-listen-basic.wav` | This is my brother, Teo. This is my mother, Rosa. |
| `english-jijiao3-upper-family-review-match-listen-transfer.wav` | My father is Max. My father and I read together. |

## 冀教版小学英语三年级下册原创听辨

下列 56 段配合独立编写的情境与题目，使用 Piper 的 `en_US-ljspeech-medium` 模型合成，采用单声道、22,050 Hz、16 位 PCM WAV。语音题使用有代表性的美式英语熟词作为参照。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao3-lower-food-likes-listen-basic.wav` | I like rice. I don't like carrots. |
| `english-jijiao3-lower-food-likes-listen-transfer.wav` | I don't like apples. I like bread. |
| `english-jijiao3-lower-food-rhyme-basic.wav` | Here is my bowl of rice. Warm and nice. |
| `english-jijiao3-lower-food-rhyme-transfer.wav` | I bring a pear. It is for us to share. |
| `english-jijiao3-lower-price-listen-basic.wav` | How much is the juice box? It is nine yuan. |
| `english-jijiao3-lower-price-listen-transfer.wav` | How much are these two pears? They are ten yuan together. |
| `english-jijiao3-lower-short-o-basic.wav` | Box. Fox. Boat. Book. |
| `english-jijiao3-lower-short-o-transfer.wav` | Pot. Hot. Hop. Hope. |
| `english-jijiao3-lower-food-review-listen-response-basic.wav` | How much is the rice? |
| `english-jijiao3-lower-food-review-listen-response-transfer.wav` | How much are these two bananas together? |
| `english-jijiao3-lower-breakfast-request-listen-basic.wav` | What would you like for breakfast? I'd like bread and milk. |
| `english-jijiao3-lower-breakfast-request-listen-transfer.wav` | I'd like a banana and water for breakfast, please. |
| `english-jijiao3-lower-lunch-polite-listen-basic.wav` | Would you like some soup? No, thanks. |
| `english-jijiao3-lower-lunch-polite-listen-transfer.wav` | Would you like some rice? No, thank you. I'd like noodles, please. |
| `english-jijiao3-lower-short-u-basic.wav` | Duck. Luck. Lake. Look. |
| `english-jijiao3-lower-short-u-transfer.wav` | Cup. Up. Map. Top. |
| `english-jijiao3-lower-meal-review-listen-basic.wav` | For breakfast I have an egg and toast. For lunch I have rice and peas. |
| `english-jijiao3-lower-meal-review-listen-transfer.wav` | I have fruit and rice for lunch. I have soup and bread for dinner. |
| `english-jijiao3-lower-morning-routine-listen-basic.wav` | First I make my bed. Then I walk to school. |
| `english-jijiao3-lower-morning-routine-listen-transfer.wav` | I wash my face before I have breakfast. |
| `english-jijiao3-lower-morning-song-basic.wav` | In the morning, I get up. In the morning, I wash up. |
| `english-jijiao3-lower-morning-song-transfer.wav` | In the morning I put on shoes. In the evening I read a book. |
| `english-jijiao3-lower-evening-routine-listen-basic.wav` | I pack my schoolbag. Then I say good night. |
| `english-jijiao3-lower-evening-routine-listen-transfer.wav` | I do my homework. I brush my teeth before bed. |
| `english-jijiao3-lower-long-a-basic.wav` | Cake. Lake. Cap. Cat. |
| `english-jijiao3-lower-long-a-transfer.wav` | Mate. Take. Mat. Tap. |
| `english-jijiao3-lower-routine-review-listen-basic.wav` | In the morning I make my bed. In the evening I read a book. |
| `english-jijiao3-lower-routine-review-listen-transfer.wav` | I walk to school in the morning. I do homework in the evening. |
| `english-jijiao3-lower-farm-naming-listen-basic.wav` | There are fish in the river. There is a pig by the barn. |
| `english-jijiao3-lower-farm-naming-listen-transfer.wav` | There is a rabbit under a tree. A cow is by the fence. |
| `english-jijiao3-lower-farm-count-listen-basic.wav` | How many ducks are in the pond? There are fourteen ducks. |
| `english-jijiao3-lower-farm-count-listen-transfer.wav` | There are thirteen ducks and seventeen chickens. |
| `english-jijiao3-lower-open-e-basic.wav` | Me. We. Wet. Went. |
| `english-jijiao3-lower-open-e-transfer.wav` | Be. He. Bed. Bet. |
| `english-jijiao3-lower-farm-review-listen-basic.wav` | The cow is under the tree. |
| `english-jijiao3-lower-farm-review-listen-transfer.wav` | Ducks are in the pond. Rabbits are by the gate. |
| `english-jijiao3-lower-zoo-features-listen-basic.wav` | This panda is black and white. The elephant is grey. |
| `english-jijiao3-lower-zoo-features-listen-transfer.wav` | Here is a giraffe. Its neck is long. |
| `english-jijiao3-lower-zoo-song-names-basic.wav` | A dog at home. A tiger at the zoo. I sing a song for me and you. |
| `english-jijiao3-lower-zoo-song-names-transfer.wav` | We will see a bear and a giraffe at the zoo today. Our rabbit will stay home. |
| `english-jijiao3-lower-zoo-food-listen-basic.wav` | The elephant in this zoo eats plants. |
| `english-jijiao3-lower-zoo-food-listen-transfer.wav` | The bear has fish and berries today. |
| `english-jijiao3-lower-long-i-basic.wav` | Time. Line. Tin. Sit. |
| `english-jijiao3-lower-long-i-transfer.wav` | Fine. Fin. Line. Time. |
| `english-jijiao3-lower-zoo-review-listen-basic.wav` | Here is a duck. It can swim. |
| `english-jijiao3-lower-zoo-review-listen-transfer.wav` | This is a rabbit. Its ears are long. |
| `english-jijiao3-lower-weekday-listen-basic.wav` | What day is it today? Today is Wednesday. |
| `english-jijiao3-lower-weekday-listen-transfer.wav` | The class trip is on Tuesday. Sorry, it is on Friday. |
| `english-jijiao3-lower-week-song-order-basic.wav` | Monday. Tuesday. Wednesday. |
| `english-jijiao3-lower-week-song-order-transfer.wav` | Friday. Blank. Sunday. |
| `english-jijiao3-lower-school-clock-listen-basic.wav` | What time is it? It's seven thirty. |
| `english-jijiao3-lower-school-clock-listen-transfer.wav` | It's eight o'clock. It's time to go to school. |
| `english-jijiao3-lower-long-o-basic.wav` | Home. Hope. Hop. Hot. |
| `english-jijiao3-lower-long-o-transfer.wav` | Go. Rope. Rot. Rod. |
| `english-jijiao3-lower-week-review-listen-survey-basic.wav` | I'm Kai. I play football on Sunday. Mia plays on Monday. |
| `english-jijiao3-lower-week-review-listen-survey-transfer.wav` | Jay will go to the park on Saturday. Mia will go to the library on Saturday. |

## 冀教版小学英语四年级上册原创听辨

下列 50 段采用 Piper 的 `en_US-ljspeech-medium` 模型合成，采用单声道、22,050 Hz、16 位 PCM WAV。录音台词与题目独立编写，比较 ask、fast 和 father 时以本段英语口音为参照。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao4-upper-school-floor-listen-basic.wav` | The art room is on the first floor. The library is on the second floor. |
| `english-jijiao4-upper-school-floor-listen-transfer.wav` | The computer room is next to the music room. The gym is downstairs. |
| `english-jijiao4-upper-school-song-places-basic.wav` | Here is a card. It says room three. In the art room you can find me. |
| `english-jijiao4-upper-school-song-places-transfer.wav` | Our books are here. Come and see. In the library, read with me. |
| `english-jijiao4-upper-phonics-u-music-basic.wav` | Music. Unit. Under. Must. |
| `english-jijiao4-upper-phonics-u-music-transfer.wav` | Unit. Use. Us. Up. |
| `english-jijiao4-upper-school-review-listen-basic.wav` | Tuesday is my favourite day. I have science on Tuesday. |
| `english-jijiao4-upper-school-review-listen-transfer.wav` | I have art on Friday and P E on Tuesday. |
| `english-jijiao4-upper-rules-hall-listen-basic.wav` | Walk on the right. Please slow down. |
| `english-jijiao4-upper-rules-hall-listen-transfer.wav` | Keep your ball off the grass. Take it to the court. |
| `english-jijiao4-upper-library-listen-basic.wav` | Please speak softly in the library. People are reading. |
| `english-jijiao4-upper-library-listen-transfer.wav` | You should not write in library books. Write in your own notebook. |
| `english-jijiao4-upper-phonics-ea-basic.wav` | Seat. Team. Head. Hat. |
| `english-jijiao4-upper-phonics-ea-transfer.wav` | Eat. Meat. Heat. Bread. |
| `english-jijiao4-upper-rules-review-listen-basic.wav` | In the gym, put every ball back after class. |
| `english-jijiao4-upper-rules-review-listen-transfer.wav` | In the computer room, push your chair in before you go. |
| `english-jijiao4-upper-sports-preference-listen-basic.wav` | I play football and basketball. Basketball is my favourite. |
| `english-jijiao4-upper-sports-preference-listen-transfer.wav` | I play football after school. Table tennis is my favourite. |
| `english-jijiao4-upper-sports-meet-listen-basic.wav` | Look! Mei is doing the long jump. Ben is running. |
| `english-jijiao4-upper-sports-meet-listen-transfer.wav` | Ari swims on Mondays. Look, Ari is running now. |
| `english-jijiao4-upper-phonics-ay-basic.wav` | Play. Day. Dad. Dig. |
| `english-jijiao4-upper-phonics-ay-transfer.wav` | Ray. Say. Sat. Sit. |
| `english-jijiao4-upper-sports-review-listen-basic.wav` | Look, two pupils are skipping by the wall. |
| `english-jijiao4-upper-sports-review-listen-transfer.wav` | The girl is jumping. The boy is running beside her. |
| `english-jijiao4-upper-jobs-place-listen-basic.wav` | My aunt is a nurse. She works in a hospital. |
| `english-jijiao4-upper-jobs-place-listen-transfer.wav` | My uncle is a cook. He works at a small restaurant. |
| `english-jijiao4-upper-jobs-services-listen-basic.wav` | A teacher helps us learn. A farmer grows food. A driver takes people to work. |
| `english-jijiao4-upper-jobs-services-listen-transfer.wav` | A nurse helps sick people. A driver takes children to school. A shop worker sells shoes. |
| `english-jijiao4-upper-phonics-a-ask-basic.wav` | Fast. Last. Lost. List. |
| `english-jijiao4-upper-phonics-a-ask-transfer.wav` | Father. Palm. Fan. Pen. |
| `english-jijiao4-upper-jobs-review-listen-basic.wav` | My brother is a driver. My aunt is a nurse. |
| `english-jijiao4-upper-jobs-review-listen-transfer.wav` | My grandmother is a farmer. My aunt is a teacher. |
| `english-jijiao4-upper-family-photo-listen-basic.wav` | This is my cousin. We go to the same school. |
| `english-jijiao4-upper-family-photo-listen-transfer.wav` | My grandmother is on the left. The man next to her is my uncle. |
| `english-jijiao4-upper-family-care-listen-basic.wav` | My grandpa likes short stories. My sister reads them to him. |
| `english-jijiao4-upper-family-care-listen-transfer.wav` | My aunt makes lunch for us. My little brother sets the table for her. |
| `english-jijiao4-upper-family-song-help-basic.wav` | Dad and I put plates in a row. Before dinner, off we go. |
| `english-jijiao4-upper-family-song-help-transfer.wav` | Grandma sits here next to me. We read a book together and see the sea. |
| `english-jijiao4-upper-phonics-y-party-basic.wav` | Party. Happy. My. Fly. |
| `english-jijiao4-upper-phonics-y-party-transfer.wav` | Candy. Sunny. Funny. Sky. |
| `english-jijiao4-upper-family-review-number-listen-basic.wav` | My grandpa is sixty years old. |
| `english-jijiao4-upper-family-review-number-listen-transfer.wav` | Jo is thirteen. His aunt is thirty. |
| `english-jijiao4-upper-profile-height-listen-basic.wav` | I am nine years old. I am one point four metres tall. |
| `english-jijiao4-upper-profile-height-listen-transfer.wav` | I'm Bo. I'm ten years old. I'm one point five metres tall. |
| `english-jijiao4-upper-profile-address-listen-basic.wav` | I live in a flat near a park. The station is far away. |
| `english-jijiao4-upper-profile-address-listen-transfer.wav` | My house is next to the library. The cinema is one street away. |
| `english-jijiao4-upper-phonics-all-basic.wav` | Ball. Call. Cat. Bed. |
| `english-jijiao4-upper-phonics-all-transfer.wav` | Small. Tall. Wall. Smell. |
| `english-jijiao4-upper-profile-review-listen-basic.wav` | I'm Kai. I'm one point four five metres tall. |
| `english-jijiao4-upper-profile-review-listen-transfer.wav` | My name is May. I am nine years old. I am one point three metres tall. |

## 冀教版小学英语四年级下册原创听辨

下列 54 段采用 Piper 的 `en_US-ljspeech-medium` 模型合成，格式为单声道、22,050 Hz、16 位 PCM WAV。英文题境和录音台词独立编写。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao4-lower-nature-weather-listen-basic.wav` | Here come the clouds. Then it starts to rain. |
| `english-jijiao4-lower-nature-weather-listen-transfer.wav` | There was rain in the morning. In the afternoon we saw snow. |
| `english-jijiao4-lower-nature-chant-notice-basic.wav` | Tap on the glass, little rain. Ride on the roof like a train. |
| `english-jijiao4-lower-nature-chant-notice-transfer.wav` | White little flakes of snow. Down to the ground they go. |
| `english-jijiao4-lower-rainbow-story-feelings-basic.wav` | I was sad when it rained. I am happy to see the rainbow now. |
| `english-jijiao4-lower-rainbow-story-feelings-transfer.wav` | Oh, the sun is out! I wish I could play outside now. I'll wait until we can go out. |
| `english-jijiao4-lower-phonics-ow-basic.wav` | Show. Grow. Cow. How. |
| `english-jijiao4-lower-phonics-ow-transfer.wav` | Snow. Low. Blow. Now. |
| `english-jijiao4-lower-nature-review-listen-basic.wav` | First I see thick clouds. Later I see a rainbow. |
| `english-jijiao4-lower-nature-review-listen-transfer.wav` | Clouds arrive and the first drops fall. At last the wind stops. |
| `english-jijiao4-lower-nature-review-wind-evidence-basic.wav` | I see the flag moving. I hear the wind in the trees. |
| `english-jijiao4-lower-nature-review-wind-evidence-transfer.wav` | I hear the leaves shake against the window. |
| `english-jijiao4-lower-weather-cities-listen-basic.wav` | Guilin is warm and rainy today. Lanzhou is cool and dry. |
| `english-jijiao4-lower-weather-cities-listen-transfer.wav` | Harbin is cold and windy this afternoon. Guilin is warm. |
| `english-jijiao4-lower-weather-clothes-listen-basic.wav` | Rain is falling. Take a raincoat for the walk. |
| `english-jijiao4-lower-weather-clothes-listen-transfer.wav` | It is windy and cold this morning. Kai puts on a warm jacket. |
| `english-jijiao4-lower-phonics-ai-basic.wav` | Day. Rain. Ran. Red. |
| `english-jijiao4-lower-phonics-ai-transfer.wav` | Paint. Wait. Wet. Wit. |
| `english-jijiao4-lower-weather-review-listen-basic.wav` | It is raining. Take an umbrella for the walk. Our town is warm today. |
| `english-jijiao4-lower-weather-review-listen-transfer.wav` | It is cold and windy at the bus stop. Take your gloves. |
| `english-jijiao4-lower-season-features-listen-basic.wav` | In autumn the leaves fall. In summer they are green. |
| `english-jijiao4-lower-season-features-listen-transfer.wav` | In spring we see new leaves on the tree. |
| `english-jijiao4-lower-season-months-listen-basic.wav` | In this northern school calendar, spring is March, April and May. |
| `english-jijiao4-lower-season-months-listen-transfer.wav` | In the southern town's calendar, December, January and February are summer months. |
| `english-jijiao4-lower-phonics-final-er-basic.wav` | Summer. Winter. Win. Wet. |
| `english-jijiao4-lower-phonics-final-er-transfer.wav` | Water. Farmer. Farm. Far. |
| `english-jijiao4-lower-season-review-listen-basic.wav` | Our autumn walk is in October. The spring show is in April. |
| `english-jijiao4-lower-season-review-listen-transfer.wav` | This example is from southern Australia. July is a winter month here. |
| `english-jijiao4-lower-festivals-calendar-listen-basic.wav` | On our calendar, National Day is on October first. |
| `english-jijiao4-lower-festivals-calendar-listen-transfer.wav` | Teachers' Day is on September tenth. The class party is on September twelfth. |
| `english-jijiao4-lower-festivals-custom-listen-basic.wav` | Our library has a card for the Dragon Boat Festival. |
| `english-jijiao4-lower-festivals-custom-listen-transfer.wav` | On our Dragon Boat Festival card, we will watch a dragon boat race by the river. |
| `english-jijiao4-lower-phonics-th-basic.wav` | They. This. Think. Three. |
| `english-jijiao4-lower-phonics-th-transfer.wav` | Thin. Thank. Then. That. |
| `english-jijiao4-lower-festivals-review-listen-basic.wav` | The Mid-Autumn Festival comes in September or October in this calendar. |
| `english-jijiao4-lower-festivals-review-listen-transfer.wav` | Our school's Teachers' Day event is on September tenth. |
| `english-jijiao4-lower-community-landmark-listen-basic.wav` | The cinema is next to the hospital. The park is behind the school. |
| `english-jijiao4-lower-community-landmark-listen-transfer.wav` | Our library is between a bakery and a park. |
| `english-jijiao4-lower-community-meet-direction-listen-basic.wav` | Meet me at the bookshop by the park. The cinema is farther away. |
| `english-jijiao4-lower-community-meet-direction-listen-transfer.wav` | Go straight to the clock. Turn right there. The club is on your left. |
| `english-jijiao4-lower-phonics-or-basic.wav` | Sport. Short. Start. Shirt. |
| `english-jijiao4-lower-phonics-or-transfer.wav` | Corner. For. More. Car. |
| `english-jijiao4-lower-community-review-listen-basic.wav` | Go straight. Turn right at the second crossing. The post office is there. |
| `english-jijiao4-lower-community-review-listen-transfer.wav` | Turn left at the clock tower. Then the museum is on your left. |
| `english-jijiao4-lower-safety-travel-listen-basic.wav` | Ari gets to school by bus. Bo walks to school. |
| `english-jijiao4-lower-safety-travel-listen-transfer.wav` | Min goes to school on foot. Lee gets there by car. |
| `english-jijiao4-lower-safety-light-listen-basic.wav` | The light is red for people walking. We are at the crossing. We must wait. |
| `english-jijiao4-lower-safety-light-listen-transfer.wav` | The green walking light is on. Wait at the curb because a car is still moving across. |
| `english-jijiao4-lower-safety-crossing-chant-basic.wav` | Stop at the edge. Look all around. Cross when it is safe, with feet on the ground. |
| `english-jijiao4-lower-safety-crossing-chant-transfer.wav` | The walking light is green. Check for moving traffic. Walk across when it is safe. |
| `english-jijiao4-lower-phonics-ir-basic.wav` | Girl. Shirt. Short. Start. |
| `english-jijiao4-lower-phonics-ir-transfer.wav` | Skirt. First. Frost. Fast. |
| `english-jijiao4-lower-safety-review-listen-basic.wav` | I walk to the park. I go to school by bus. |
| `english-jijiao4-lower-safety-review-listen-transfer.wav` | I go to the library by bus. My friend walks to the bank. |

## 冀教版小学英语五年级上册原创听辨

这 50 段英语短录音使用 Piper 的 `en_US-ljspeech-medium` 模型合成，采用单声道、22,050 Hz、16 位 PCM WAV。英文试题情境与台词独立编写。

| 文件 | 原创台词 |
| --- | --- |
| `english-jijiao5-upper-clubs-choose-listen-basic.wav` | I am Bo. I like drawing. I want to join the art club. |
| `english-jijiao5-upper-clubs-choose-listen-transfer.wav` | I'm Lee. I want to join the chess club because I want to learn the game. |
| `english-jijiao5-upper-clubs-interest-listen-basic.wav` | I'm Yun. I'm in the craft club. We cut paper and make shapes. |
| `english-jijiao5-upper-clubs-interest-listen-transfer.wav` | I'm Ari. I can sing a song. I want to learn to play the piano. |
| `english-jijiao5-upper-clubs-phonics-oo-basic.wav` | Good. Look. Food. Room. |
| `english-jijiao5-upper-clubs-phonics-oo-transfer.wav` | School. Shoot. Book. Foot. |
| `english-jijiao5-upper-clubs-review-listen-days-basic.wav` | The chess club meets on Wednesday. The art club meets on Monday. |
| `english-jijiao5-upper-clubs-review-listen-days-transfer.wav` | There is a change. Come to the art club after school on Thursday. |
| `english-jijiao5-upper-clubs-review-poster-fields-basic.wav` | Come to Room Four for the art club at three thirty in the afternoon. |
| `english-jijiao5-upper-clubs-review-poster-fields-transfer.wav` | On Friday we meet Ms Yang in the school library at four. |
| `english-jijiao5-upper-sports-game-choice-listen-basic.wav` | I'm Yun. I want to try the sack race. I can jump steadily. |
| `english-jijiao5-upper-sports-game-choice-listen-transfer.wav` | Mina wants to join the relay because she practises running with a team. |
| `english-jijiao5-upper-sports-wait-tie-listen-basic.wav` | Wait before you race. Tie your loose shoelace first. |
| `english-jijiao5-upper-sports-wait-tie-listen-transfer.wav` | The space is not clear yet. Please stay behind the line. |
| `english-jijiao5-upper-sports-phonics-ur-basic.wav` | Turn. Hurt. Hot. Hat. |
| `english-jijiao5-upper-sports-phonics-ur-transfer.wav` | Curl. Burn. Barn. Bone. |
| `english-jijiao5-upper-sports-review-listen-basic.wav` | Wait until you hear the teacher's signal. Then start the game. |
| `english-jijiao5-upper-sports-review-listen-transfer.wav` | If the teacher says stop, leave the track in order. |
| `english-jijiao5-upper-habits-frequency-listen-basic.wav` | Jin read every evening last week. May read on Monday only. |
| `english-jijiao5-upper-habits-frequency-listen-transfer.wav` | This week Tao exercised twice, on Tuesday and Thursday. |
| `english-jijiao5-upper-habits-frequency-chant-basic.wav` | I plant a bean, I pull a weed. Twice a week I give plants what they need. |
| `english-jijiao5-upper-habits-frequency-chant-transfer.wav` | On Saturday I walk by the bay. On Sunday I walk the other way. |
| `english-jijiao5-upper-habits-phonics-ch-basic.wav` | Change. Child. Shop. Skin. |
| `english-jijiao5-upper-habits-phonics-ch-transfer.wav` | Catch. Watch. Wash. Whistle. |
| `english-jijiao5-upper-habits-review-listen-frequency-basic.wav` | Last week May never rode a bike. Rui rode a bike every day. |
| `english-jijiao5-upper-habits-review-listen-frequency-transfer.wav` | Bo sometimes reads in the evening. He always reads on Saturday. |
| `english-jijiao5-upper-habits-review-listen-counts-basic.wav` | Lee visited the library once last week, on Wednesday. |
| `english-jijiao5-upper-habits-review-listen-counts-transfer.wav` | Ari watered the garden twice this week. He did it on Monday and Friday. |
| `english-jijiao5-upper-countries-map-listen-basic.wav` | This is Canada. It is in North America. |
| `english-jijiao5-upper-countries-map-listen-transfer.wav` | The United Kingdom is in Europe. China is in Asia. |
| `english-jijiao5-upper-countries-capitals-listen-basic.wav` | This card is for Canada. The capital city is Ottawa. |
| `english-jijiao5-upper-countries-capitals-listen-transfer.wav` | London is the capital of the United Kingdom. Our next card is about Ottawa. |
| `english-jijiao5-upper-countries-phonics-ou-basic.wav` | Cloud. Round. Road. Red. |
| `english-jijiao5-upper-countries-phonics-ou-transfer.wav` | Mountain. Count. Coat. Cut. |
| `english-jijiao5-upper-countries-review-listen-city-basic.wav` | China is in Asia. Beijing is the capital city of China. |
| `english-jijiao5-upper-countries-review-listen-city-transfer.wav` | The capital of the United States is Washington, D.C. |
| `english-jijiao5-upper-hometowns-climate-listen-basic.wav` | Guangzhou is in the south of China. The card describes its winter as warm. |
| `english-jijiao5-upper-hometowns-climate-listen-transfer.wav` | In this northern city, winters are usually cold. It is sunny this afternoon. |
| `english-jijiao5-upper-hometowns-guess-where-was-basic.wav` | Where were you yesterday, Jo? I was at the museum. |
| `english-jijiao5-upper-hometowns-guess-where-was-transfer.wav` | The photo is from Sunday. We were by the lake that day. |
| `english-jijiao5-upper-hometowns-phonics-sh-basic.wav` | Show. Shop. Stop. Top. |
| `english-jijiao5-upper-hometowns-phonics-sh-transfer.wav` | Shore. Ship. Sip. Tip. |
| `english-jijiao5-upper-hometowns-review-weather-listen-basic.wav` | This is a classroom sample, Changchun is sunny today. |
| `english-jijiao5-upper-hometowns-review-weather-listen-transfer.wav` | Our sample city usually has cold winters. It rained at ten this morning. |
| `english-jijiao5-upper-trip-listen-place-transport-basic.wav` | I'm Lee. I went to Nanjing by train. I visited a park. |
| `english-jijiao5-upper-trip-listen-place-transport-transfer.wav` | I went to Wuhan by plane. I visited a museum there. |
| `english-jijiao5-upper-trip-phonics-e-ee-basic.wav` | We. See. Sit. Set. |
| `english-jijiao5-upper-trip-phonics-e-ee-transfer.wav` | Keep. Green. Grin. Get. |
| `english-jijiao5-upper-trip-review-heard-sequence-basic.wav` | At West Lake I walked around the lake with my family. |
| `english-jijiao5-upper-trip-review-heard-sequence-transfer.wav` | I arrived the night before. This morning I saw the sunrise. Then I had breakfast. |

## 冀教版小学英语六年级上册原创听辨

Knowhow 独立编写台词并用 Piper 1.8 与 LJSpeech medium 合成。按印刷页和题型定位，课堂跟读使用各节所列的新词和新语境。

| 文件 | 台词 |
| --- | --- |
| `english-jijiao6-upper-p002-money-basic.wav` | I’m Eva. On weekends I feed my neighbour’s cat. She pays me five yuan for the work. |
| `english-jijiao6-upper-p002-money-transfer.wav` | I’m Jack. I got money at a family festival. First I will put some away for school books. I might buy a kite another day. |
| `english-jijiao6-upper-p004-shop-basic.wav` | The blue case is thirty yuan. The green one is eighteen. I have twenty yuan, so I’ll take the green one. |
| `english-jijiao6-upper-p004-shop-transfer.wav` | Here are two boxes, one small and one large. Which one do you want? |
| `english-jijiao6-upper-p007-ur-basic.wav` | Turn. Shirt. Short. Shut. |
| `english-jijiao6-upper-p007-ur-transfer.wav` | Bird. Burn. Barn. Born. |
| `english-jijiao6-upper-p011-money-basic.wav` | I used all ten yuan on snacks. My dad said, “Try keeping five yuan every week for your goal.” |
| `english-jijiao6-upper-p011-money-transfer.wav` | Ella will still shop at the same place. Her aunt will still give her ten yuan. She used to save two yuan, but this month she’ll save four. |
| `english-jijiao6-upper-p012-money-basic.wav` | Nora wanted a pen, a bag and a ruler. She paid for just the ruler today. |
| `english-jijiao6-upper-p012-money-transfer.wav` | Mina has fourteen yuan. Her notebook costs six yuan. She is going to buy it now. |
| `english-jijiao6-upper-p016-strategy-basic.wav` | I’m Dan. I knew the story, but I did not read it aloud. I was afraid I would get some words wrong. |
| `english-jijiao6-upper-p016-strategy-transfer.wav` | Lin felt shy about speaking. First she read short lines with her cousin. Later she made a recording. |
| `english-jijiao6-upper-p018-lost-basic.wav` | I wore my scarf to school. By the hall, I took it off and set it on a bench. That is the last place I saw it. |
| `english-jijiao6-upper-p018-lost-transfer.wav` | I left my bottle by the window before lunch. Later the bottle was gone. I do not know how it moved. |
| `english-jijiao6-upper-p021-wh-basic.wav` | Why. Wheat. Who. Hat. |
| `english-jijiao6-upper-p021-wh-transfer.wav` | What and when. Who and why. Whole and where. |
| `english-jijiao6-upper-p025-lost-basic.wav` | I left my glove beside the piano. I looked in my gym bag, then a teacher found it and took it to the school office. |
| `english-jijiao6-upper-p025-lost-transfer.wav` | I last saw my cap by the gate. I don’t know who moved it. I found it later in Room Two. |
| `english-jijiao6-upper-p026-problems-basic.wav` | Kai can run well, but when the team uses a hand signal he does not know what it means. |
| `english-jijiao6-upper-p026-problems-transfer.wav` | Mia knows all the team signals. She feels tired after a short run and wants to improve gradually. |
| `english-jijiao6-upper-p030-volunteer-basic.wav` | Rosa’s team will help at the library. They will label the shelves after the librarian sorts the books. |
| `english-jijiao6-upper-p030-volunteer-transfer.wav` | We could spend Saturday reading stories to older people at the care home. What do you think? |
| `english-jijiao6-upper-p032-volunteer-basic.wav` | We can help Mrs Green learn to use her phone to call a friend. We don’t need to buy her a new one. |
| `english-jijiao6-upper-p032-volunteer-transfer.wav` | I could sing by myself or draw with the residents. I choose drawing together because they asked to join in. |
| `english-jijiao6-upper-p035-eer-basic.wav` | Cheer. Deer. Chair. Shore. |
| `english-jijiao6-upper-p035-eer-transfer.wav` | Near and engineer. Bear and volunteer. Cheer and more. |
| `english-jijiao6-upper-p039-volunteer-basic.wav` | Alice went to the pet shelter on the Number Ten bus. She plans to walk to the library tomorrow. |
| `english-jijiao6-upper-p039-volunteer-transfer.wav` | Tess will make name tags. Jo will carry the books. Ben will read a short story aloud to the older people. |
| `english-jijiao6-upper-p040-volunteer-basic.wav` | I like reading. I can help in the library for an hour. The librarian wants someone to check book labels. |
| `english-jijiao6-upper-p040-volunteer-transfer.wav` | I’m Mina. I enjoy talking to new people, so I asked to welcome visitors at the desk. |
| `english-jijiao6-upper-p044-claim-basic.wav` | Our science note says the stream may get warmer in summer. That would change where some fish can live. |
| `english-jijiao6-upper-p044-claim-transfer.wav` | The pond may shrink if our area gets less rain this summer. We will measure the water again. |
| `english-jijiao6-upper-p046-three-basic.wav` | Use an empty jam jar to hold your pens. This is using the same thing again. |
| `english-jijiao6-upper-p046-three-transfer.wav` | At a mill, workers process old paper into new paper. They do not simply write on it again. |
| `english-jijiao6-upper-p049-ar-basic.wav` | Start. Park. Pack. Perk. |
| `english-jijiao6-upper-p049-ar-transfer.wav` | Hard and far. Hat and cart. Her and car. |
| `english-jijiao6-upper-p053-green-basic.wav` | Noor uses paper again on the other side. Her brother takes a bus. Their aunt switches off lights after dinner. |
| `english-jijiao6-upper-p053-green-transfer.wav` | Ben takes a cloth bag to the shop. His sister walks home from sport. Their friend cleans the playground with a club. |
| `english-jijiao6-upper-p054-festival-basic.wav` | Earth Day is on April twenty-second. This week, let’s find a way to use less energy. |
| `english-jijiao6-upper-p054-festival-transfer.wav` | For Earth Day, walk on short trips if there is a safe path. At home, remember to turn off lamps you don’t need. |
| `english-jijiao6-upper-p058-festival-basic.wav` | Christmas Day falls on December twenty-fifth. The evening before, December twenty-fourth, is Christmas Eve. |
| `english-jijiao6-upper-p058-festival-transfer.wav` | Our neighbours are meeting on Christmas Eve. They will bring cards. We are opening our own gifts the next morning. |
| `english-jijiao6-upper-p060-process-basic.wav` | First I fold the card. Next I draw a border. Finally I write a short greeting inside. |
| `english-jijiao6-upper-p060-process-transfer.wav` | First draw an outline on the card. Then colour it. Let it dry before you put it in the envelope. |
| `english-jijiao6-upper-p063-evowel-basic.wav` | Get. Red. Me. Seat. |
| `english-jijiao6-upper-p063-evowel-transfer.wav` | Me and she. Bed and he. Red and see. |
| `english-jijiao6-upper-p067-festival-basic.wav` | I’m Terra. I want to hang paper stars by the window. Grandma has a red scarf, and our glass bells stay in a box. |
| `english-jijiao6-upper-p067-festival-transfer.wav` | At my home, we hang lights around our doorway. A friend puts lights on a small tree. Families can do different things. |
| `english-jijiao6-upper-p068-lunar-basic.wav` | On New Year’s Eve, our neighbours stay up to greet the new year. They go to the market the next morning. |
| `english-jijiao6-upper-p068-lunar-transfer.wav` | We have supper at home on New Year’s Eve. On New Year’s Day we visit my aunt in the morning. |
| `english-jijiao6-upper-p072-lunar-basic.wav` | The Spring Festival starts on the first day of the first lunar month. The family has a big meal on the evening before. |
| `english-jijiao6-upper-p072-lunar-transfer.wav` | Our family has an evening meal on Lunar New Year’s Eve. I visit my aunt on the second day. We watch a show later in the week. |
| `english-jijiao6-upper-p074-festival-basic.wav` | On the Dragon Boat Festival, some towns hold dragon boat races. Many families make or eat zongzi. |
| `english-jijiao6-upper-p074-festival-transfer.wav` | The Mid-Autumn Festival is on the fifteenth day of the eighth lunar month. A family may get together to enjoy the moon. |
| `english-jijiao6-upper-p077-o-basic.wav` | Come. Some. Home. On. |
| `english-jijiao6-upper-p077-o-transfer.wav` | Fun and colour. Cone and done. From and home. |
| `english-jijiao6-upper-p081-festival-basic.wav` | Lan likes making a lantern. Ming likes cutting paper decorations. Wei likes putting up red signs. |
| `english-jijiao6-upper-p081-festival-transfer.wav` | I’m Dad. I often make a lantern at home, but this year I would rather go and see the lion dance. |
| `english-jijiao6-upper-p082-fest-chongyang-basic.wav` | The Double Ninth Festival falls on day nine of the ninth lunar month. A local group plans a walk with older neighbours. |
| `english-jijiao6-upper-p082-fest-chongyang-transfer.wav` | The Double Ninth Festival is also called the Chongyang Festival. Our school club is planning a short visit for it. |
| `english-jijiao6-upper-p019-past-song-basic.wav` | I lost my hat before lunch. I found it after school. |
| `english-jijiao6-upper-p019-past-song-transfer.wav` | I lost my key on Tuesday. I found it near the door on Wednesday. |
| `english-jijiao6-upper-p047-three-song-basic.wav` | Use less water when you wash. Use your shopping bag again. We can all start today. |
| `english-jijiao6-upper-p047-three-song-transfer.wav` | Some old metal is made into new sheets. That is another way to care for the things we use. |
| `english-jijiao6-upper-p059-card-song-basic.wav` | A happy holiday to everyone in our class and to all your families. |
| `english-jijiao6-upper-p059-card-song-transfer.wav` | Listen to a note for a friend. I hope you enjoy the holidays with your family. |

## 外研版小学英语五年级下册诊断录音

26 段均采用 Knowhow 原创台词，由 Piper 1.8.0 和公有领域 LJSpeech medium 声线在本地合成。格式为单声道 22,050 Hz、16 位 PCM WAV。六组词音以录音的实际读法为准，另外七组听力用新情境练习原书中的听辨任务。 [教材原页与练习](../textbooks/english-primary-fltrp-grade5-lower.md)

| 文件 | 台词 |
| --- | --- |
| `english-primary-fltrp5-lower-p008-basic.wav` | Shirt. Turn. Short. |
| `english-primary-fltrp5-lower-p008-transfer.wav` | Hurt. Nurse. Horse. House. |
| `english-primary-fltrp5-lower-p009-basic.wav` | Nia joined the school show, but she could not keep time on the drum. She asked her friend to practise with her. At the show she played the song all the way through. |
| `english-primary-fltrp5-lower-p009-transfer.wav` | Ben could not finish all the practice before his team’s match. A teammate showed him a shorter way to practise each move. Ben learned the moves and stayed with the team. |
| `english-primary-fltrp5-lower-p020-basic.wav` | Far. Star. Four. |
| `english-primary-fltrp5-lower-p020-transfer.wav` | Heart. Part. Port. Pet. |
| `english-primary-fltrp5-lower-p021-basic.wav` | A volunteer in our town helps neighbours carry heavy bags. I want to help my older neighbour carry groceries on Saturdays. I can start this weekend. |
| `english-primary-fltrp5-lower-p021-transfer.wav` | I heard about a student who reads books with younger children. Next Wednesday I will read one page with my reading partner at school. I hope to go back every Wednesday. |
| `english-primary-fltrp5-lower-p032-basic.wav` | Chair. Pair. Peer. Poor. |
| `english-primary-fltrp5-lower-p032-transfer.wav` | Bear. Care. Beer. Car. |
| `english-primary-fltrp5-lower-p033-basic.wav` | This writer loved stories in many languages. He translated two stories into English so another group of children could read them. He also wrote a book of his own. |
| `english-primary-fltrp5-lower-p033-transfer.wav` | Mira translated three children’s stories for a local library. Later, she wrote her own school play about a lost bag. |
| `english-primary-fltrp5-lower-p044-basic.wav` | Coin. Boy. Cow. |
| `english-primary-fltrp5-lower-p044-transfer.wav` | Voice. Choice. Chase. Cheese. |
| `english-primary-fltrp5-lower-p045-basic.wav` | Our map had very bright lights on it. Bright light can harm its colours, so we now use softer light and close the curtains on sunny days. |
| `english-primary-fltrp5-lower-p045-transfer.wav` | A painted page no longer stays at the sunny entrance. We put the original in safe storage and made a clear digital image. Visitors can see that image on the screen at the entrance. |
| `english-primary-fltrp5-lower-p056-basic.wav` | Short. North. Shirt. |
| `english-primary-fltrp5-lower-p056-transfer.wav` | Walk. Talk. Wake. |
| `english-primary-fltrp5-lower-p057-basic.wav` | Two children walked as far as a picnic table. At the next turn they read the official sign. An arrow on the sign pointed to the park entrance, so they followed it back. |
| `english-primary-fltrp5-lower-p057-transfer.wav` | The visitors found a signed shelter and kept to the marked trail. They asked a ranger at the shelter to confirm where they were. The ranger pointed to the safe path back to the entrance. |
| `english-primary-fltrp5-lower-p068-basic.wav` | Cloud. Down. Road. |
| `english-primary-fltrp5-lower-p068-transfer.wav` | Brown. Crown. Cone. |
| `english-primary-fltrp5-lower-p069-basic.wav` | Long ago the pupils went by boat to reach the school. Today they walk across a bridge with a teacher. The school is still in the same village. |
| `english-primary-fltrp5-lower-p069-transfer.wav` | In the past we took a small boat, then walked for thirty minutes. Now there is a footbridge, and the walk takes ten minutes. The school has the same name as before. |
| `english-primary-fltrp5-lower-p086-basic.wav` | Welcome to our afternoon walk. First we will visit the old garden beside the north gate. After that we will go to the station museum to see its old ticket machines. |
| `english-primary-fltrp5-lower-p086-transfer.wav` | First we will watch pottery being made in the village hall. Our second stop is the harbour museum. There you will see tools used on old fishing boats. |

## 外研版小学英语五年级上册诊断录音

38 段采用 Knowhow 原创台词，用 Piper 1.8.0 与基于公有领域 LJSpeech 数据训练的 medium 声线本地合成。格式为单声道 22,050 Hz、16 位 PCM WAV。拼读答案以录音中的读法为准。 [五年级上册教材对照](../textbooks/english-primary-fltrp-grade5-upper.md) · [声线说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 台词 |
| --- | --- |
| `english-primary-fltrp5-upper-p008-basic.wav` | Slow. Coat. Book. |
| `english-primary-fltrp5-upper-p008-transfer.wav` | Boat. Row. Bed. |
| `english-primary-fltrp5-upper-p009-basic.wav` | The chips are in bags. We had six bags this morning. Two were sold, so four bags are left. |
| `english-primary-fltrp5-upper-p009-transfer.wav` | Our old note says five teaspoons of sugar for one bar. On today's sample label, one bar has three teaspoons. Record three for the new sample. |
| `english-primary-fltrp5-upper-p020-basic.wav` | Green. Clean. Bread. |
| `english-primary-fltrp5-upper-p020-transfer.wav` | Seat. Feet. Head. |
| `english-primary-fltrp5-upper-p021-basic.wav` | We are having a picnic in the school garden. Bring your own water bottle. The school has water for refills, so we need fewer single-use cups. |
| `english-primary-fltrp5-upper-p021-transfer.wav` | Oak Class is going to the art room. Please bring a cloth bag to carry the supplies back. Elm Class will be reading in the library today and needs no bag. |
| `english-primary-fltrp5-upper-p032-basic.wav` | New. Few. How. |
| `english-primary-fltrp5-upper-p032-transfer.wav` | Grew. Flew. Cow. |
| `english-primary-fltrp5-upper-p033-basic.wav` | Rae wants the club to draw comics today. Mina would rather play a board game. Each thought the other had agreed, and they are both upset. |
| `english-primary-fltrp5-upper-p033-transfer.wav` | Lee has to finish a drawing. Bo wants to practise a game on the court. The court opens in ten minutes. Both of them want to do something with the club. |
| `english-primary-fltrp5-upper-p044-basic.wav` | Train. Day. Fish. |
| `english-primary-fltrp5-upper-p044-transfer.wav` | Rain. Gain. Run. |
| `english-primary-fltrp5-upper-p045-basic.wav` | The swimmers will start at nine o'clock. The runners will warm up at eight thirty, and their race finishes at ten thirty. |
| `english-primary-fltrp5-upper-p045-transfer.wav` | Please update the runner's card. Today's race is one hundred metres, not fifty. The race starts at ten fifteen. The warm-up is much earlier. |
| `english-primary-fltrp5-upper-p056-basic.wav` | Right. Pie. Me. |
| `english-primary-fltrp5-upper-p056-transfer.wav` | Light. Fly. Feet. |
| `english-primary-fltrp5-upper-p057-basic.wav` | We made one star-shaped cracker for the exhibition. Our group wonders if schools will use such printers for lessons in the future. |
| `english-primary-fltrp5-upper-p057-transfer.wav` | Today we tested a flower-shaped cracker and a square one. A speaker suggested we might try more shapes next year. No bigger test has been done. |
| `english-primary-fltrp5-upper-p065-basic.wav` | Max is making a round lantern for the hall. Imani has drawn the plan for a fish lantern. Lee is making a bird lantern for the reading corner. |
| `english-primary-fltrp5-upper-p065-transfer.wav` | Jo planned to make a flower lantern. The group already has a flower, so Jo has changed her plan and will now make a star. Mina's round lantern stays the same. |
| `english-primary-fltrp5-upper-p068-basic.wav` | Food. Moon. Book. |
| `english-primary-fltrp5-upper-p068-transfer.wav` | Cook. Look. Room. |
| `english-primary-fltrp5-upper-p069-basic.wav` | I will watch the town clock at midnight with my aunt. My cousins will play games in the afternoon on the following day. |
| `english-primary-fltrp5-upper-p069-transfer.wav` | Our class is having a party in the hall on the last evening of the year. At noon on New Year's Day, my family will have lunch with Grandad at his home. |
| `english-primary-fltrp5-upper-p076-basic.wav` | Goat. Grow. Now. |
| `english-primary-fltrp5-upper-p076-transfer.wav` | Toast. A ribbon bow. Cloud. |
| `english-primary-fltrp5-upper-p078-basic.wav` | Team. Feet. Head. |
| `english-primary-fltrp5-upper-p078-transfer.wav` | Beach. Seed. Bed. |
| `english-primary-fltrp5-upper-p080-basic.wav` | Grew. Blue. Now. |
| `english-primary-fltrp5-upper-p080-transfer.wav` | Grew. Shoe. Show. Shut. |
| `english-primary-fltrp5-upper-p082-basic.wav` | Mail. May. Mill. |
| `english-primary-fltrp5-upper-p082-transfer.wav` | Sail. Stay. Still. |
| `english-primary-fltrp5-upper-p084-basic.wav` | Night. Pie. See. |
| `english-primary-fltrp5-upper-p084-transfer.wav` | Fly. Tie. Tree. |
| `english-primary-fltrp5-upper-p086-basic.wav` | Soon. Pool. Foot. |
| `english-primary-fltrp5-upper-p086-transfer.wav` | Wood. Hook. Boot. |

## 外研版小学英语六年级上册诊断录音

38 段均使用 Knowhow 原创台词，用 Piper 1.8.0 和基于公有领域 LJSpeech 数据训练的 medium 声线本地合成。格式为单声道 22,050 Hz、16 位 PCM WAV。拼读按照录音中的实际发音核对词首辅音。 [六年级上册教材对照](../textbooks/english-primary-fltrp-grade6-upper.md) · [声线说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)

| 文件 | 台词 |
| --- | --- |
| `english-primary-fltrp6-upper-p005-basic.wav` | How much are the two paper fans? They are six yuan together. We will take them. We do not need any rulers today. |
| `english-primary-fltrp6-upper-p005-transfer.wav` | Those two rulers are ten yuan in total. Oh, we only need one now. One ruler is five yuan. Then we will take one ruler, please. |
| `english-primary-fltrp6-upper-p008-basic.wav` | Clap. Crab. Cap. |
| `english-primary-fltrp6-upper-p008-transfer.wav` | Crown. Clown. Cone. |
| `english-primary-fltrp6-upper-p009-basic.wav` | Kai took ten yuan to buy a pencil case. Then he saw a sign for the group book box. He put all ten yuan into the fund, and made a card for his sister instead. |
| `english-primary-fltrp6-upper-p009-transfer.wav` | Lea planned to buy an old calendar with six yuan. She found a free one in the reuse box. She put the six yuan into the school art fund instead. |
| `english-primary-fltrp6-upper-p020-basic.wav` | Dress. Train. Rain. |
| `english-primary-fltrp6-upper-p020-transfer.wav` | Track. Drag. Rack. |
| `english-primary-fltrp6-upper-p021-basic.wav` | In the story, a bell rings at twelve o'clock. The reader asks why the shoes are still on the stairs after the bell. |
| `english-primary-fltrp6-upper-p021-transfer.wav` | The Silver Gate says the gate closes when the bell rings. One reader asks why the key stayed in the castle after the bell. The book club will check the next chapter. |
| `english-primary-fltrp6-upper-p032-basic.wav` | Black. Brown. Back. |
| `english-primary-fltrp6-upper-p032-transfer.wav` | Bread. Blade. Bed. |
| `english-primary-fltrp6-upper-p033-basic.wav` | Stone Park has red stones beside the stream. Willow Park is known for its wide grassland. The town library has a grey roof. |
| `english-primary-fltrp6-upper-p033-transfer.wav` | In Pine Valley, yellow flowers line the field path. At East Harbour, a blue mark on the map shows the ferry stop, by the water. |
| `english-primary-fltrp6-upper-p044-basic.wav` | Frog. Flag. Fog. |
| `english-primary-fltrp6-upper-p044-transfer.wav` | Flame. Frame. Fame. |
| `english-primary-fltrp6-upper-p045-basic.wav` | Our pupils made rhythm props from empty paper tubes. They used tubes already in the classroom cupboard. Our new brass pipes stayed in the display box. |
| `english-primary-fltrp6-upper-p045-transfer.wav` | The group cleaned two empty craft tubs and used them again as shakers. They chose the tubs because they already had both containers, so no new ones were needed. |
| `english-primary-fltrp6-upper-p056-basic.wav` | Glue. Grow. Go. |
| `english-primary-fltrp6-upper-p056-transfer.wav` | Green. Gleam. Gene. |
| `english-primary-fltrp6-upper-p057-basic.wav` | It can help to talk if schoolwork is worrying you. You can tell a parent or a teacher you trust. The music club also meets after lunch. |
| `english-primary-fltrp6-upper-p057-transfer.wav` | We will listen to music for twenty minutes. In the last ten minutes, our group plans a short walk with classmates in the school garden. |
| `english-primary-fltrp6-upper-p068-basic.wav` | Plant. Print. Paint. |
| `english-primary-fltrp6-upper-p068-transfer.wav` | Pride. Plum. Pie. |
| `english-primary-fltrp6-upper-p069-basic.wav` | I opened the door on the left because I expected to see the driver there. Then I noticed the driver's seat on the right. It was different from what I was used to. |
| `english-primary-fltrp6-upper-p069-transfer.wav` | At our station passengers line up near the main entrance. In this town the signs point to a separate shelter and I am not sure where to wait. |
| `english-primary-fltrp6-upper-p076-basic.wav` | Cloud. Crowd. Cow. |
| `english-primary-fltrp6-upper-p076-transfer.wav` | Crate. Clue. Cute. |
| `english-primary-fltrp6-upper-p078-basic.wav` | Drip. Trip. Tip. |
| `english-primary-fltrp6-upper-p078-transfer.wav` | Tray. Dream. Day. |
| `english-primary-fltrp6-upper-p080-basic.wav` | Blank. Brand. Bank. |
| `english-primary-fltrp6-upper-p080-transfer.wav` | Brick. Blink. Bit. |
| `english-primary-fltrp6-upper-p082-basic.wav` | Fresh. Flesh. Fish. |
| `english-primary-fltrp6-upper-p082-transfer.wav` | Flap. Frog. Fat. |
| `english-primary-fltrp6-upper-p084-basic.wav` | Grape. Glass. Gate. |
| `english-primary-fltrp6-upper-p084-transfer.wav` | Globe. Grove. Goat. |
| `english-primary-fltrp6-upper-p086-basic.wav` | Print. Plant. Paint. |
| `english-primary-fltrp6-upper-p086-transfer.wav` | Please. Press. Peas. |

## 译林版小学英语三年级下册

全册的 26 段听辨使用 Knowhow 原创词例和台词，由 eSpeak NG 的美式英语声线合成。格式为单声道、22,050 Hz、16 位 PCM WAV。 [合成工具](https://github.com/espeak-ng/espeak-ng) · [教材定位](../textbooks/english-primary-yilin-grade3-lower.md)

| 录音 | 台词 |
| --- | --- |
| `english-yilin3-lower-p-sound-basic.wav` | Pan. Bin. Pig. |
| `english-yilin3-lower-p-sound-transfer.wav` | Bed. Pack. Pet. |
| `english-yilin3-lower-k-g-sound-basic.wav` | Key. Go. Kit. |
| `english-yilin3-lower-k-g-sound-transfer.wav` | Gate. Gum. Kite. |
| `english-yilin3-lower-cleaning-order-basic.wav` | Nina, first clean the board. Then put away the books, please. |
| `english-yilin3-lower-cleaning-order-transfer.wav` | Tom, put away the books first. Then Ann will sweep the floor. |
| `english-yilin3-lower-t-d-sound-basic.wav` | Hat. Bed. Sit. |
| `english-yilin3-lower-t-d-sound-transfer.wav` | Cat. Red. Boat. |
| `english-yilin3-lower-listen-class-signs-basic.wav` | Please put away your books. You can read a new book later. |
| `english-yilin3-lower-listen-class-signs-transfer.wav` | Keep quiet in the reading corner. You can run on the playground. |
| `english-yilin3-lower-f-v-sound-basic.wav` | Fan. Van. Fish. |
| `english-yilin3-lower-f-v-sound-transfer.wav` | Feet. Vest. Vote. |
| `english-yilin3-lower-listen-meeting-place-basic.wav` | We will draw by the tree. Bring some paper after class. |
| `english-yilin3-lower-listen-meeting-place-transfer.wav` | Meet in the garden to draw, not in the hall. We still play our guessing game by the bench. |
| `english-yilin3-lower-m-n-sound-basic.wav` | Map. Net. Moon. |
| `english-yilin3-lower-m-n-sound-transfer.wav` | Milk. Nose. Nail. |
| `english-yilin3-lower-fruit-hear-basket-basic.wav` | I like apples. Today I have an orange. |
| `english-yilin3-lower-fruit-hear-basket-transfer.wav` | Liam likes bananas. He has a pear. Nora has a banana today. |
| `english-yilin3-lower-r-sound-basic.wav` | Rain. Rope. Lake. |
| `english-yilin3-lower-r-sound-transfer.wav` | Rock. Leaf. Road. |
| `english-yilin3-lower-l-sound-basic.wav` | Lamp. Ring. Lion. |
| `english-yilin3-lower-l-sound-transfer.wav` | Lock. Leaf. Red. |
| `english-yilin3-lower-listen-animal-card-basic.wav` | The monkey has a long tail. It holds a branch with its hands. |
| `english-yilin3-lower-listen-animal-card-transfer.wav` | This elephant has big ears. It picks up leaves with its trunk. |
| `english-yilin3-lower-colour-listen-basic.wav` | The ball is green. The kite is blue. |
| `english-yilin3-lower-colour-listen-transfer.wav` | I said blue at first. Please colour both boxes red now. |

## 译林版小学英语三年级上册

22 段新增录音采用 Knowhow 原创台词，由 eSpeak NG 的美式英语声线合成，格式为单声道、22,050 Hz、16 位 PCM WAV。A–Z 的 52 道逐字母练习复用库内已发布录音，学生可在分单元字母页或第 83 页字母表进入相同题组。 [教材定位](../textbooks/english-primary-yilin-grade3-upper.md) · [合成工具](https://github.com/espeak-ng/espeak-ng)

| 录音 | 台词 |
| --- | --- |
| `english-yilin3-upper-alphabet-song-practice-basic.wav` | E. F. G. H. |
| `english-yilin3-upper-alphabet-song-practice-transfer.wav` | P. Q. Q. R. |
| `english-yilin3-upper-birthday-action-listen-basic.wav` | Mei will draw a picture for her dad. Her sister will sing. |
| `english-yilin3-upper-birthday-action-listen-transfer.wav` | Here’s a change. Ari will sing, and Lina will make the card. |
| `english-yilin3-upper-family-listen-order-basic.wav` | This is my mum, Eva. This is my brother, Leo. |
| `english-yilin3-upper-family-listen-order-transfer.wav` | I’m Mina. This is my father. And this is my sister. |
| `english-yilin3-upper-hear-age-at-shop-basic.wav` | How old are you? I’m nine. May I see two toys? |
| `english-yilin3-upper-hear-age-at-shop-transfer.wav` | I’m Nina and I’m five. My friend Bo chooses one toy for the party. |
| `english-yilin3-upper-listen-confirm-id-basic.wav` | Are you Leo? No, I’m Sol. |
| `english-yilin3-upper-listen-confirm-id-transfer.wav` | Are you Mei? Yes, I am. I’m Mei. Are you Mei? No, I’m Lin. |
| `english-yilin3-upper-listen-family-activity-basic.wav` | I’m Ari. I can dance for the show. |
| `english-yilin3-upper-listen-family-activity-transfer.wav` | Kira was going to sing. Now she will draw a picture. Sam will clean the table. |
| `english-yilin3-upper-listening-name-class-basic.wav` | Hi, I’m Ivy. I’m in Class Two. |
| `english-yilin3-upper-listening-name-class-transfer.wav` | I am Zoe. I’m sorry. I’m in Class One. Class Four is Joe’s class. |
| `english-yilin3-upper-new-turn-voices-basic.wav` | Hi, I’m Kai. Hello, my name is Ari. |
| `english-yilin3-upper-new-turn-voices-transfer.wav` | Hello, I’m Leo. What’s your name? My name is Anya. Tia is my friend. |
| `english-yilin3-upper-respond-to-greeting-basic.wav` | Good afternoon. I’m Eli. |
| `english-yilin3-upper-respond-to-greeting-transfer.wav` | I have to go now. I will see you at the book club. |
| `english-yilin3-upper-song-remember-order-basic.wav` | M. N. O. |
| `english-yilin3-upper-song-remember-order-transfer.wav` | U. W. V. |
| `english-yilin3-upper-voice-name-basic.wav` | Hi, I’m Jo. Hello, I’m Ben. |
| `english-yilin3-upper-voice-name-transfer.wav` | Hello, Maya. I’m Nora. Leo is in class. |

## 译林版小学英语四年级上册

以下录音使用 eSpeak NG 的美式英语声音合成，脚本为本库独立编写。

| 文件 | 独立编写的脚本 |
| --- | --- |
| `english-yilin4-upper-ck-final-single-sound-basic.wav` | Back. Bed. Duck. |
| `english-yilin4-upper-ck-final-single-sound-transfer.wav` | Sock. Cap. Kick. |
| `english-yilin4-upper-hard-c-initial-basic.wav` | Cup. Sun. Coat. |
| `english-yilin4-upper-hard-c-initial-transfer.wav` | Sit. Cat. Net. |
| `english-yilin4-upper-listen-activity-and-clock-basic.wav` | I’m Mia. I have dinner at six fifteen. I read at seven. |
| `english-yilin4-upper-listen-activity-and-clock-transfer.wav` | Dinner is still at six fifteen. We move drawing from seven to seven thirty. |
| `english-yilin4-upper-listen-sport-pref-basic.wav` | I’m Rui. I used to like football. Now I like swimming best. |
| `english-yilin4-upper-listen-sport-pref-transfer.wav` | I’m Nia. I like playing ping-pong. I’m Kai. I like running. |
| `english-yilin4-upper-listen-subject-choices-basic.wav` | I have Science today. I like Art best. |
| `english-yilin4-upper-listen-subject-choices-transfer.wav` | I’m Jo. I have Music today, but I like Maths best. I’m Lei. Music is my favourite. |
| `english-yilin4-upper-listen-toy-choice-basic.wav` | The robot has long legs. I like the bear. It has big eyes. |
| `english-yilin4-upper-listen-toy-choice-transfer.wav` | Please bring the rabbit with long ears. Wait. Bring the rabbit with short ears. |
| `english-yilin4-upper-listen-week-plan-basic.wav` | I play football on Wednesday. I have a music lesson on Friday. |
| `english-yilin4-upper-listen-week-plan-transfer.wav` | Swimming moves from Monday to Wednesday. Drawing stays on Friday. |
| `english-yilin4-upper-long-a-listening-basic.wav` | Cake. Bag. Gate. |
| `english-yilin4-upper-long-a-listening-transfer.wav` | Cat. Lake. Ham. |
| `english-yilin4-upper-long-e-listening-basic.wav` | We. Pen. Me. |
| `english-yilin4-upper-long-e-listening-transfer.wav` | Ten. Tree. Red. |
| `english-yilin4-upper-party-clothes-listen-basic.wav` | Max wants a red cap. Aya wants a blue cap. |
| `english-yilin4-upper-party-clothes-listen-transfer.wav` | Draw a blue shirt and white trousers. Wait, make the trousers grey. |
| `english-yilin4-upper-s-voice-match-basic.wav` | Bus. Rose. Class. |
| `english-yilin4-upper-s-voice-match-transfer.wav` | Bus. Nose. Class. |
| `english-yilin4-upper-short-a-listening-basic.wav` | Map. Cake. Bat. |
| `english-yilin4-upper-short-a-listening-transfer.wav` | Name. Hat. Late. |
| `english-yilin4-upper-short-e-listening-basic.wav` | Pen. See. Red. |
| `english-yilin4-upper-short-e-listening-transfer.wav` | Feel. Wet. Feet. |
| `english-yilin4-upper-three-beat-stress-basic.wav` | Banana. |
| `english-yilin4-upper-three-beat-stress-transfer.wav` | Potato. Elephant. |
| `english-yilin4-upper-w-beginnings-basic.wav` | Wet. Net. Win. |
| `english-yilin4-upper-w-beginnings-transfer.wav` | Red. Web. Bed. |
| `english-yilin4-upper-weather-listen-actual-basic.wav` | It is sunny this morning. It may rain after lunch. |
| `english-yilin4-upper-weather-listen-actual-transfer.wav` | At first it was sunny. It got windy later in the morning. |
| `english-yilin4-upper-word-stress-basic.wav` | Jacket. |
| `english-yilin4-upper-word-stress-transfer.wav` | Picture. About. |

## 译林版小学英语四年级下册

听辨和短对话使用 eSpeak NG 英式英语声音合成。脚本均为独立编写。

| 文件 | 脚本 |
| --- | --- |
| `english-yilin4-lower-direct-table-task-basic.wav` | First, bring two spoons. Please leave the plates on the shelf. |
| `english-yilin4-lower-direct-table-task-transfer.wav` | I thought we had two people to eat. There are three people now. Please bring one bowl for each person. |
| `english-yilin4-lower-happy-place-inventory-basic.wav` | There are two bicycles in the park. There is one bench. |
| `english-yilin4-lower-happy-place-inventory-transfer.wav` | There are two cups on the blanket. Wait, there are three cups on the blanket. There is one bag under the bench. |
| `english-yilin4-lower-hear-fill-chore-chart-basic.wav` | Ola is washing the plates. Pia is sweeping the floor. |
| `english-yilin4-lower-hear-fill-chore-chart-transfer.wav` | Aki can make the bed. Wait, the bed is made. Aki, please clean the table. Min can still make dinner. |
| `english-yilin4-lower-hear-share-who-basic.wav` | I am Sam. I have two stickers to share. Ani has a ribbon. |
| `english-yilin4-lower-hear-share-who-transfer.wav` | I thought the cards were for Mira. The cards are for Lee after all. |
| `english-yilin4-lower-introduce-people-not-stereotype-basic.wav` | My aunt drives a city bus. She takes people to work and school. |
| `english-yilin4-lower-introduce-people-not-stereotype-transfer.wav` | Kai helps children borrow books. Noa brings meals to older people in the neighbourhood. |
| `english-yilin4-lower-listen-care-request-basic.wav` | I’m Vee. I want a chair. I’m Bai. I’d like a cup of water. |
| `english-yilin4-lower-listen-care-request-transfer.wav` | Thanks, but I don't want a snack. I'm tired. Please turn down the music so I can rest. |
| `english-yilin4-lower-listen-count-cups-basic.wav` | Two cups of tea and one bowl of soup, please. |
| `english-yilin4-lower-listen-count-cups-transfer.wav` | One glass of apple juice and one cup of tea. Make that two glasses of apple juice. Just keep one cup of tea. |
| `english-yilin4-lower-listen-dinner-requests-basic.wav` | The soup looks good. Please pass me a spoon. |
| `english-yilin4-lower-listen-dinner-requests-transfer.wav` | Could I have a plate? Sorry, I need a bowl for the soup. An empty bowl, please. |
| `english-yilin4-lower-listen-make-safety-poster-basic.wav` | First, wait at the edge of the crossing. Then check the signal and look both ways. |
| `english-yilin4-lower-listen-make-safety-poster-transfer.wav` | The crossing opposite the gate is closed. Follow the pavement to the crossing by the library. |
| `english-yilin4-lower-listen-parent-workplace-basic.wav` | Eva's dad is a nurse at a hospital. Eva's mum drives a bus. |
| `english-yilin4-lower-listen-parent-workplace-transfer.wav` | Ren's mum teaches at a school. His dad works at a hospital. Sorry, his dad cooks at a restaurant near their home. |
| `english-yilin4-lower-listen-rooms-take-tour-basic.wav` | The art room is on the second floor. The science room is on the third floor. |
| `english-yilin4-lower-listen-rooms-take-tour-transfer.wav` | The computer room is on the first floor. Sorry, it is on the second floor. The music room is still on the third floor. |
| `english-yilin4-lower-listen-update-care-action-basic.wav` | I'm Rui. I need to rest. Please lower the sound. |
| `english-yilin4-lower-listen-update-care-action-transfer.wav` | I thought you wanted soup. Thanks, but I have had some. Please bring me that blanket. |
| `english-yilin4-lower-long-i-spelling-basic.wav` | Sit. Kite. Pin. |
| `english-yilin4-lower-long-i-spelling-transfer.wav` | Bike. Five. Fish. Fill. |
| `english-yilin4-lower-long-o-listen-basic.wav` | Home. Hot. Note. |
| `english-yilin4-lower-long-o-listen-transfer.wav` | Hope. |
| `english-yilin4-lower-long-u-student-basic.wav` | Music. Cup. Unit. |
| `english-yilin4-lower-long-u-student-transfer.wav` | Sun. Cute. Bus. |
| `english-yilin4-lower-restaurant-listen-order-basic.wav` | Would you like a hot dog? No, thank you. A sandwich, please. |
| `english-yilin4-lower-restaurant-listen-order-transfer.wav` | Noodles and apple juice, please. Actually, water instead of apple juice. I'll still have the noodles. |
| `english-yilin4-lower-short-i-listen-basic.wav` | Pin. Pine. Sit. |
| `english-yilin4-lower-short-i-listen-transfer.wav` | Wipe. Win. White. |
| `english-yilin4-lower-short-o-listen-basic.wav` | Pot. Note. Hot. |
| `english-yilin4-lower-short-o-listen-transfer.wav` | Road. Dog. Rose. |
| `english-yilin4-lower-short-u-mum-basic.wav` | Cup. Cute. Nut. |
| `english-yilin4-lower-short-u-mum-transfer.wav` | Tube. Luck. Unit. |
| `english-yilin4-lower-show-a-new-student-basic.wav` | The south gate is closed. Use the north gate to enter the school. |
| `english-yilin4-lower-show-a-new-student-transfer.wav` | Come in at the north gate. Stop in front of the hall. You can find the playground after that. |
| `english-yilin4-lower-two-final-y-sounds-basic.wav` | Happy. Fly. Sunny. |
| `english-yilin4-lower-two-final-y-sounds-transfer.wav` | Party. Sky. Tidy. |
| `english-yilin4-lower-y-start-listen-basic.wav` | Yes. Ice. Yard. |
| `english-yilin4-lower-y-start-listen-transfer.wav` | Egg. Yellow. Oven. |

## 译林版小学英语五年级上册

词首辅音组合、ing 词尾和导入及单元巩固听辨使用原创脚本，由 Microsoft Zira Desktop 以美式英语合成。

| 文件 | 脚本 |
| --- | --- |
| `english-yilin5-upper-bl-sound-basic.wav` | The word is bloom. |
| `english-yilin5-upper-bl-sound-transfer.wav` | I put a blanket on the small chair. |
| `english-yilin5-upper-cl-sound-basic.wav` | The word is clip. |
| `english-yilin5-upper-cl-sound-transfer.wav` | Read the clue on the board. |
| `english-yilin5-upper-br-sound-basic.wav` | The word is brick. |
| `english-yilin5-upper-br-sound-transfer.wav` | The brush is in the blue shed. |
| `english-yilin5-upper-gr-sound-basic.wav` | The word is grin. |
| `english-yilin5-upper-gr-sound-transfer.wav` | My gray gloves are in the bag. |
| `english-yilin5-upper-tr-sound-basic.wav` | The word is trim. |
| `english-yilin5-upper-tr-sound-transfer.wav` | The green truck is on the road. |
| `english-yilin5-upper-dr-sound-basic.wav` | The word is drill. |
| `english-yilin5-upper-dr-sound-transfer.wav` | The little girl has a drum. |
| `english-yilin5-upper-ing-sound-basic.wav` | The word is ring. |
| `english-yilin5-upper-ing-sound-transfer.wav` | I am reading by the door. |
| `english-yilin5-upper-sk-sp-st-sound-basic.wav` | Sketch. Spot. Stick. |
| `english-yilin5-upper-sk-sp-st-sound-transfer.wav` | The spoon is on the stone steps. |
| `english-yilin5-upper-activity-u1-r2-basic.wav` | Before class, my pencils are ready. After class, I run outside. |
| `english-yilin5-upper-activity-u1-r2-transfer.wav` | Jo reads before dinner. Lin reads after dinner. Both turn the pages with care. |
| `english-yilin5-upper-activity-u1-wa-basic.wav` | Mia clears her desk before school. In the evening, she waters the plants. |
| `english-yilin5-upper-activity-u1-wa-transfer.wav` | Ravi fills the dog’s water bowl when he gets home. At school, Uma takes notes. She packs her sports shoes on Fridays. |
| `english-yilin5-upper-activity-u2-r2-basic.wav` | When I feel glad, I clap my hands. When I’m tired, I take a rest. |
| `english-yilin5-upper-activity-u2-r2-transfer.wav` | Jay is excited. He jumps once. Mina is worried. She sits still and thinks. |
| `english-yilin5-upper-activity-u2-wa-basic.wav` | Dev planned to sing on Saturday. The show has moved to Monday, when he can’t go. He is sad about that. |
| `english-yilin5-upper-activity-u2-wa-transfer.wav` | Rafi’s brother took his brush without asking. Rafi felt angry. Later his brother gave it back and said sorry. |
| `english-yilin5-upper-activity-u3-r2-basic.wav` | Drawing makes me calm. Swimming gives me a smile. |
| `english-yilin5-upper-activity-u3-r2-transfer.wav` | Eva runs with her friends and feels full of energy. Sam likes reading because books give him ideas. |
| `english-yilin5-upper-activity-u4-r2-basic.wav` | Wait in one line for the teacher. Please don’t push the person in front of you. |
| `english-yilin5-upper-activity-u4-r2-transfer.wav` | There’s a trolley near the hall door. Walk slowly past it. Keep away from the wheels. |
| `english-yilin5-upper-activity-u4-wa-basic.wav` | First put the ball on the rack. Then walk over to the bench. Wait there for your group. |
| `english-yilin5-upper-activity-u4-wa-transfer.wav` | Step away from the running lane. Tie your laces before you go back onto the field. |
| `english-yilin5-upper-activity-u5-r2-basic.wav` | On Saturday I play the piano at home. On Sunday I walk with my family in the garden. |
| `english-yilin5-upper-activity-u5-r2-transfer.wav` | Lin reads at the library. Bo taps out a beat. We each have a weekend plan. |
| `english-yilin5-upper-activity-u5-wa-basic.wav` | I play chess every weekend. I don’t go skating. |
| `english-yilin5-upper-activity-u5-wa-transfer.wav` | Mia flew a kite twice in the past four weekends. She never played football in those four weeks. |
| `english-yilin5-upper-activity-u6-r2-basic.wav` | Ivy spoke too fast. Tao looked away. “I’m sorry,” said Ivy. “Can we talk today?” |
| `english-yilin5-upper-activity-u6-r2-transfer.wav` | Take a breath. Listen to your friend. Ask what they need. Then help if you can. |
| `english-yilin5-upper-activity-u7-r2-basic.wav` | One notebook is six yuan. Lin buys three notebooks. She pays eighteen yuan. |
| `english-yilin5-upper-activity-u7-r2-transfer.wav` | The badge costs four yuan. You asked for four badges, but you are buying only three. Your total is twelve yuan. |
| `english-yilin5-upper-activity-u7-wa-basic.wav` | We have ten yuan for the class. We need two rolls of tape. They will cost eight yuan together. |
| `english-yilin5-upper-activity-u7-wa-transfer.wav` | Our art group has eight yuan. We plan to buy one box of chalk for five yuan. We will save the rest. |
| `english-yilin5-upper-activity-u8-r2-basic.wav` | In Scotland, many people sing together at New Year. In Spain, many people eat grapes at midnight. |
| `english-yilin5-upper-activity-u8-r2-transfer.wav` | At New Year, some families in Japan visit a shrine. In Madrid, some people listen to a clock strike twelve. |
| `english-yilin5-upper-activity-u8-wa-basic.wav` | For the Double Ninth Festival, Mei is going to walk up a hill with her aunt. Bo will send his grandpa a card. |
| `english-yilin5-upper-activity-u8-wa-transfer.wav` | We planned to go up the hill for the Double Ninth Festival, but it is raining. This afternoon we'll visit Grandpa at his flat instead. |

## 译林版小学英语五年级下册

八个单元的语音例词、两段原创场景口令及就诊、家务和生日听辨，使用 Microsoft Zira Desktop 以美式英语合成。

| 文件 | 脚本 |
| --- | --- |
| `english-yilin5-lower-u1-06-basic.wav` | Drip. Trip. Lip. |
| `english-yilin5-lower-u1-06-transfer.wav` | I left my notebook in the drawer by the door. |
| `english-yilin5-lower-u2-06-basic.wav` | Tray. Day. Gray. |
| `english-yilin5-lower-u2-06-transfer.wav` | We took a tram instead of a cab. |
| `english-yilin5-lower-u2-07-basic.wav` | Waiting, waiting. Opening, opening. Then turning. |
| `english-yilin5-lower-u2-07-transfer.wav` | Tap once, stop at the sign. Tap twice, stop at the sign. |
| `english-yilin5-lower-u3-06-basic.wav` | Shed. Said. Red. |
| `english-yilin5-lower-u3-06-transfer.wav` | I found a shell beside the bell. |
| `english-yilin5-lower-u4-06-basic.wav` | Cheese. She's. Keys. |
| `english-yilin5-lower-u4-06-transfer.wav` | She sat on the bench beside the gate. |
| `english-yilin5-lower-u4-10-basic.wav` | My arm hurts. I also feel cold. I can tell the teacher about it. |
| `english-yilin5-lower-u4-10-transfer.wav` | I feel tired and my foot hurts. Please sit near the office and wait while I call your teacher. |
| `english-yilin5-lower-u5-06-basic.wav` | Ring. Red. Rinse. |
| `english-yilin5-lower-u5-06-transfer.wav` | We are hanging the towels by the window. |
| `english-yilin5-lower-u5-07-basic.wav` | Wash the cups. Wash the cups. Dry the cups. Dry the cups. |
| `english-yilin5-lower-u5-07-transfer.wav` | Pick a cup up. Pick a cup up. Put the cups away. |
| `english-yilin5-lower-u5-10-basic.wav` | Kim is in the kitchen. She is washing a bowl. Jay is folding a towel in the hall. |
| `english-yilin5-lower-u5-10-transfer.wav` | First, here is Lin. She is making her bed. Next, look at Mo. He is sweeping the floor. |
| `english-yilin5-lower-u6-07-basic.wav` | Quick. Kick. Wick. |
| `english-yilin5-lower-u6-07-transfer.wav` | I put the quilt next to my coat. |
| `english-yilin5-lower-u7-06-basic.wav` | Thin. Tin. Sin. |
| `english-yilin5-lower-u7-06-transfer.wav` | Thirty pupils put their cards on the table. |
| `english-yilin5-lower-u8-06-basic.wav` | Then. Den. Ten. |
| `english-yilin5-lower-u8-06-transfer.wav` | Those coats are on the table. |
| `english-yilin5-lower-u8-09-basic.wav` | Lin's birthday is on the sixth of May. The picnic is on the sixteenth of May. |
| `english-yilin5-lower-u8-09-transfer.wav` | My birthday is on the twelfth of October, but my party is on the twenty-first of October this year. |

## 译林版小学英语六年级上册

字母组合与意群、新编节奏口令和课内场景的原创音频由 Microsoft Zira Desktop 以美式英语合成。

| 文件 | 脚本 |
| --- | --- |
| `english-yilin6-upper-u1-r2-basic.wav` | Tap, tap, hear the drum. Try one small step. Try one small step. |
| `english-yilin6-upper-u1-r2-transfer.wav` | If the new line is hard, take a breath. Try again, try again. |
| `english-yilin6-upper-u1-f1-basic.wav` | Green. Grin. Grain. |
| `english-yilin6-upper-u1-f1-transfer.wav` | Keep your feet on the floor. |
| `english-yilin6-upper-u1-f2-basic.wav` | Keep the seed. Watch the bee. |
| `english-yilin6-upper-u1-f2-transfer.wav` | We can meet at the gate. |
| `english-yilin6-upper-u2-r2-basic.wav` | If you make a mistake, take time to speak. Tell what really happened. You can help to put things right. |
| `english-yilin6-upper-u2-r2-transfer.wav` | Start by telling the truth. Then help to fix the problem. |
| `english-yilin6-upper-u2-f1-basic.wav` | Clean. Clan. Clown. |
| `english-yilin6-upper-u2-f1-transfer.wav` | Please take a seat by the door. |
| `english-yilin6-upper-u2-f2-basic.wav` | Reach for the book. Read the page. |
| `english-yilin6-upper-u2-f2-transfer.wav` | Dream. Bread. Team. |
| `english-yilin6-upper-u2-wa-basic.wav` | After school, I kicked a ball. It hit the glass flowerpot and broke it. Mei saw what happened. |
| `english-yilin6-upper-u2-wa-transfer.wav` | It happened after school. Mei will tell the caretaker. We haven't chosen who will get a new pot yet. |
| `english-yilin6-upper-u3-r2-basic.wav` | Look for answers, take the time. Help your class one step at a time. |
| `english-yilin6-upper-u3-r2-transfer.wav` | Try a new way when the old one fails. Share what works with another friend. |
| `english-yilin6-upper-u3-f1-basic.wav` | Farm. Firm. Foam. |
| `english-yilin6-upper-u3-f1-transfer.wav` | Put the card on the hard desk. |
| `english-yilin6-upper-u3-f2-basic.wav` | The park gets dark after six. |
| `english-yilin6-upper-u3-f2-transfer.wav` | Jar. Sharp. Bird. Turn. |
| `english-yilin6-upper-u3-wa-basic.wav` | Lin was a librarian. She lived above a small station. She brought books to families in her street. |
| `english-yilin6-upper-u3-wa-transfer.wav` | Hua volunteers at a museum. He translates the signs. Rui works at a community centre. She organises free chess lessons for children. |
| `english-yilin6-upper-u4-r2-basic.wav` | When I was small, you read to me. Now I can help and keep you company. |
| `english-yilin6-upper-u4-r2-transfer.wav` | You used to cook for me. Today I'll bring a meal and sit down for a chat. |
| `english-yilin6-upper-u4-f1-basic.wav` | Sister. Sit. Sits. |
| `english-yilin6-upper-u4-f1-transfer.wav` | We had dinner with a friend. |
| `english-yilin6-upper-u4-f2-basic.wav` | Brother. Brought. Bright. |
| `english-yilin6-upper-u4-f2-transfer.wav` | Our helper carried the drinks. |
| `english-yilin6-upper-u4-wa-basic.wav` | We will visit Grandma on Saturday, the fourth of May. Lin will help Grandma feed the ducks, and I will bring a book. |
| `english-yilin6-upper-u4-wa-transfer.wav` | On Saturday, May will fetch a parcel before breakfast. On Sunday we will have lunch with Grandpa and play a game afterward. |
| `english-yilin6-upper-u5-r2-basic.wav` | Paper scraps, paper scraps, put them in the bin. Close it gently when they're in. |
| `english-yilin6-upper-u5-r2-transfer.wav` | Pick up litter on the path. Keep our walk clear, one step at a time. |
| `english-yilin6-upper-u5-f1-basic.wav` | Bird. Bed. Board. |
| `english-yilin6-upper-u5-f1-transfer.wav` | She was the first to arrive at the park. |
| `english-yilin6-upper-u5-f2-basic.wav` | The dirty sign stood by the path. |
| `english-yilin6-upper-u5-f2-transfer.wav` | A blue shirt. A short walk. |
| `english-yilin6-upper-u5-wa-basic.wav` | On Saturday we'll meet by the west gate of the park at half past eight. We'll jog and pick up litter. |
| `english-yilin6-upper-u5-wa-transfer.wav` | On Sunday we'll meet at the school gate at nine. Then we'll sweep the street next to the school. |
| `english-yilin6-upper-u6-r2-basic.wav` | A cloth bag for our trip. Bring a cloth bag, hold it tight. |
| `english-yilin6-upper-u6-r2-transfer.wav` | Use a little water, close the tap. Use the other side of the page. |
| `english-yilin6-upper-u6-f1-basic.wav` | Corn. Cane. Can. |
| `english-yilin6-upper-u6-f1-transfer.wav` | The storm passed before noon. |
| `english-yilin6-upper-u6-f2-basic.wav` | Look north from the port. Watch the clouds. |
| `english-yilin6-upper-u6-f2-transfer.wav` | Fort. Porch. Turn. Firm. |
| `english-yilin6-upper-u7-r2-basic.wav` | We washed an empty jar and used it to hold our pencils. The clean newspaper became a floor cover. |
| `english-yilin6-upper-u7-r2-transfer.wav` | I cut a slot in an old shoe box and made a drawer for little cards. Another group put lids into its picture. |
| `english-yilin6-upper-u7-f1-basic.wav` | Burn. Barn. Born. |
| `english-yilin6-upper-u7-f1-transfer.wav` | The bandage covered a hurt finger. |
| `english-yilin6-upper-u7-f2-basic.wav` | Curl the paper gently. Turn the page. |
| `english-yilin6-upper-u7-f2-transfer.wav` | A blue curtain. A small carton. |
| `english-yilin6-upper-u7-wa-basic.wav` | The art show is open from Monday to Wednesday next week. You'll find it in the school hall. |
| `english-yilin6-upper-u7-wa-transfer.wav` | In the school hall you will see a boat made with cardboard boxes and a dress made with old newspaper. |
| `english-yilin6-upper-u8-r2-basic.wav` | I fit in your hand. You can call a friend with me. I have a screen for maps and messages. |
| `english-yilin6-upper-u8-r2-transfer.wav` | I let you read on a screen. Tap to make the letters bigger. I can store many books in one small case. |
| `english-yilin6-upper-u8-f1-basic.wav` | Three weeks ago, my family bought a new lamp. |
| `english-yilin6-upper-u8-f1-transfer.wav` | On Friday, we brought an old radio to the repair club. |
| `english-yilin6-upper-u8-f2-basic.wav` | In the past, I sent letters. These days, I send messages. |
| `english-yilin6-upper-u8-f2-transfer.wav` | At weekends, we use a tablet to talk with family. |
| `english-yilin6-upper-u8-wa-basic.wav` | I wrote paper letters when I was young. These days I send messages on my smartphone. |
| `english-yilin6-upper-u8-wa-transfer.wav` | Years ago we took a slow local train to visit my aunt. Now we sometimes take a high-speed train. |

## 译林版小学英语六年级下册在架本

语音、节奏和听辨练习使用原创脚本，由 Microsoft Zira Desktop 以美式英语合成。语调与重音录音用语音标记控制范读。

| 录音 | 脚本 |
| --- | --- |
| `english-yilin6-lower-u1-so-basic.wav` | What did you bring? |
| `english-yilin6-lower-u1-so-transfer.wav` | Where did you find it? I found it by the door. |
| `english-yilin6-lower-u2-so-basic.wav` | Sport. Spurt. Part. |
| `english-yilin6-lower-u2-so-transfer.wav` | Please leave your coat on the porch. |
| `english-yilin6-lower-u2-x-basic.wav` | Comb your hair, comb your hair, ready for the day. |
| `english-yilin6-lower-u2-x-transfer.wav` | Wash your hands, one two three. Dry your hands, ready for tea. |
| `english-yilin6-lower-u2-wb-basic.wav` | Ema gets up at six thirty. She leaves home at seven thirty. |
| `english-yilin6-lower-u2-wb-transfer.wav` | Ray helps his grandpa after school. At night he often forgets to put his books away. |
| `english-yilin6-lower-u3-so-basic.wav` | Shout. Shot. Shut. |
| `english-yilin6-lower-u3-so-transfer.wav` | We walked south by the river. |
| `english-yilin6-lower-u4-so-basic.wav` | Stop! Stand back by the gate. |
| `english-yilin6-lower-u4-so-transfer.wav` | Wait behind the LINE, not behind the bench. |
| `english-yilin6-lower-u5-so-basic.wav` | Snow. Now. Saw. |
| `english-yilin6-lower-u5-so-transfer.wav` | Please look below the picture. |
| `english-yilin6-lower-u5-wb-basic.wav` | First they buy fruit. Then they put up a banner. At the end they cut the cake. |
| `english-yilin6-lower-u5-wb-transfer.wav` | We will check the list first. After that we'll buy juice. When our guests arrive, we'll play a game. |
| `english-yilin6-lower-u6-so-basic.wav` | Hair. Here. High. |
| `english-yilin6-lower-u6-so-transfer.wav` | Bring a pair of mittens. |
| `english-yilin6-lower-u7-so-basic.wav` | Toy. Tie. Toe. |
| `english-yilin6-lower-u7-so-transfer.wav` | I hope you enjoy the show. |
| `english-yilin6-lower-u8-so-basic.wav` | Can you turn on the light? |
| `english-yilin6-lower-u8-so-transfer.wav` | We look at the moon. |
| `english-yilin6-lower-u8-x-basic.wav` | I'm the helper for this class. See the cards that I hold up. |
| `english-yilin6-lower-u8-x-transfer.wav` | Clap once, read the word. Say it clearly, have you heard? |
| `english-yilin6-lower-u8-wa-basic.wav` | Micah wants to be a writer. He wants to tell stories about animals. |
| `english-yilin6-lower-u8-wa-transfer.wav` | Rui wants to be a dentist because she wants to help children care for their teeth. |

## 教材原页选练听辨

以下六段为 Knowhow 原创台词，使用 Microsoft Zira Desktop 美式英语音色合成，单声道、22,050 Hz、16 位 PCM。

| 文件 | 台词 |
| --- | --- |
| `english-textbook-weather-basic.wav` | School update at eight. The east path is closed after the rain. We have checked the west path. It is open. |
| `english-textbook-weather-transfer.wav` | The south gate is open now. The north gate is still closed. Staff will check it at ten. |
| `english-textbook-survey-basic.wav` | Which person did Kai choose, and why? |
| `english-textbook-survey-transfer.wav` | When did Mister Green start growing food for the school? |
| `english-textbook-restate-basic.wav` | A club wall is a page that visitors can read. Only club members can add notes to it. |
| `english-textbook-restate-transfer.wav` | A photo helper suggests a possible label for a picture. The student chooses whether to use that label. |

## 外研版七年级下册调查、经历与意见听辨

原创英文脚本，使用 Microsoft Zira Desktop（en-US）离线合成。每段只对应一道诊断题。

| 文件 | 原创听力文本 |
| --- | --- |
| [english-fltrp7l-survey-basic.wav](english-fltrp7l-survey-basic.wav) | We showed the same photo to twenty students. Twelve mentioned the bridge first. Eight mentioned the river first. People can notice different things in one photo. |
| [english-fltrp7l-survey-transfer.wav](english-fltrp7l-survey-transfer.wav) | Ten students in our club listened to the same song. Seven noticed the beat first, and three noticed the words first. That was all we asked. |
| [english-fltrp7l-outlook-basic.wav](english-fltrp7l-outlook-basic.wav) | The gallery was closed. Ana said that she was disappointed. Ben said, the light is still good, so I will stay and sketch the building. |
| [english-fltrp7l-outlook-transfer.wav](english-fltrp7l-outlook-transfer.wav) | The rehearsal started late for both singers. June worried there would be no time for the last song. Leo used the wait to check the words on his card. |
| [english-fltrp7l-meal-basic.wav](english-fltrp7l-meal-basic.wav) | Pat suggested adding carrots to the soup. Jo said, keep the soup, but I would add beans. Those were their two suggestions. |
| [english-fltrp7l-meal-transfer.wav](english-fltrp7l-meal-transfer.wav) | Lin said, take the bread off our picnic list. Chris disagreed. He wanted to keep the bread and add fruit instead. |

## 人教八上英语核实日期与时间

以下两段原创英语对话对应第23页的核实消息练习。使用 Microsoft Zira Desktop（en-US）离线合成。A 的语速档为 −1、音高加 3%，B 的语速档为 0、音高降 12%，说话人之间加入 0.20 秒停顿。

| 文件 | 原创对话 |
| --- | --- |
| [english-pep8u-echo-basic.wav](english-pep8u-echo-basic.wav) | A: The art club meet-up is on Thursday at three. / B: Thursday? I thought you said Tuesday. / A: Thursday is right. Three o’clock, as before. |
| [english-pep8u-echo-transfer.wav](english-pep8u-echo-transfer.wav) | B: We will rehearse in West Hall at four fifteen. / A: Did you say four fifty or four fifteen? / B: Four fifteen. A quarter past four. We are still in West Hall. |

## 人教高中英语必修第三册 Unit 2

四段原创录音用于听辨校园责任冲突和善意传递。Microsoft Zira Desktop 离线合成，A 的语速档为 −1、音高加3%，B 的语速档为0、音高降12%，不同说话人之间留0.20秒。

| 文件 | 英语听力原稿 |
| --- | --- |
| [english-pep3-morals-p14-basic.wav](english-pep3-morals-p14-basic.wav) | A — I promised to show the new pupil around at three. / B — But students are still returning books at your desk. If you leave now, who will take them? |
| [english-pep3-morals-p14-transfer.wav](english-pep3-morals-p14-transfer.wav) | A — I gave the visitors my word that I would guide them at noon. The choir needs me to lead rehearsal then, too. / B — Maybe Sam can cover rehearsal. Ask him first, before you tell the visitors you are free. |
| [english-pep3-morals-p19-basic.wav](english-pep3-morals-p19-basic.wav) | A — Omar lent Marta a raincoat on Monday. She returned it on Tuesday and thanked him. Later she saw an art pupil struggling in the rain and helped him carry his drawings indoors. |
| [english-pep3-morals-p19-transfer.wav](english-pep3-morals-p19-transfer.wav) | B — Jo lent Lena a folder for the exhibition. Lena returned it after lunch. Then another exhibitor ran out of paper, so Lena shared her spare sheets with him. |

## 人教版高中英语选择性必修第二册 Unit 2 访谈场景

第18页的听力提示要求借助谈话场合辨认说话人、地点及主题。以下台词由项目另写并使用 Microsoft Zira Desktop 合成。

| 录音 | 人物对话 |
| --- | --- |
| [第18页基础](english-peps2-bridging-p18-basic.wav) | A — Good morning, listeners. We are back in our school radio studio. Where did your class go yesterday? B — We visited the museum gallery. Our school bus took us there after lunch. |
| [第18页迁移](english-peps2-bridging-p18-transfer.wav) | A — Here at the welcome desk, may I see your registration card? B — Certainly. Is the library tour today? A — No, that is tomorrow. Pick up your badge here now, and meet us at the library in the morning. |

## 人教版高中英语选择性必修第二册第一单元 · 科学馆短讲

两段高中英语独白为项目原创。照印刷第7页的短报告活动编写，由 Microsoft Zira Desktop 以美式英语朗读。诊断分别要求记录讲者的观点、例证和结论。

| 录音 | 英语稿 |
| --- | --- |
| [english-peps2-science-p7-basic.wav](english-peps2-science-p7-basic.wav) | My main point is that the size of a shadow can change. For example, our screen showed a larger shadow when the lamp was moved closer to the toy. So, back to the main point: the shadow changed size, but the toy itself did not grow. |
| [english-peps2-science-p7-transfer.wav](english-peps2-science-p7-transfer.wav) | Today I want to show how a room can change what we hear. For instance, the same note echoed in the empty hall, but not in our small classroom. To return to my point, the note was the same; the room made it sound different. |

## 人教高中英语选择性必修第四册的鲸类观察简报

两段音频配合 Unit 3 第 31 页的数量听记任务，脚本使用虚构的观察数据，由 Microsoft Zira Desktop 朗读。基础听记个体、物种和小时，迁移听记同一批鲸新增照片后的物种数。 [原书第31页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5f0829b2-fc05-479b-a51e-47f871598eba.t/zh-CN/1787023202816/transcode/image/38.jpg)

- [english-pep-s4-whale-watch-counts-basic.wav](english-pep-s4-whale-watch-counts-basic.wav)　This is our afternoon survey report. We watched six whales from the shore. The team identified two species in those six sightings. We stayed at the lookout for three hours.
- [english-pep-s4-whale-watch-counts-transfer.wav](english-pep-s4-whale-watch-counts-transfer.wav)　Here is the final field note. Yesterday we photographed eight whales of three species. Today we added five more photographs of the same eight whales. We have no evidence of a fourth species.

## 英语一年级起点听辨

20 段 `english-starting-line-g1u-*.wav` 使用 Knowhow 原创题干和对白脚本。脚本使用本机 Windows SAPI 内置通用英语语音 Microsoft Zira Desktop 合成，单声道、16,000 Hz、16 位 PCM WAV。每题的文本和文件逐项对应，原书用作课堂活动取证。

## 人教一年级起点英语 Classroom 与 My Family 听辨

30 段 `english-starting-line-g1l-*.wav` 和 `english-starting-line-g2u-*.wav` 采用 Knowhow 原创脚本，用本机 Windows SAPI 通用英语语音 Microsoft Zira Desktop 生成。录音格式为单声道、16,000 Hz、16 位 PCM WAV。每道听辨题有对应的脚本和文件。

## 人教一年级起点英语二年级下册 Playtime 和后续活动听辨

28 段 `english-starting-line-g2l-*.wav` 采用 Knowhow 原创练习脚本，使用 Windows SAPI 通用英语语音 Microsoft Zira Desktop 直接输出为单声道、16,000 Hz、16 位 PCM WAV。每道听辨题附对应的短音频。

## 人教一年级起点英语二年级下册 My Day 和周日程听辨

20 段 `english-starting-line-g2l-day-*.wav` 使用 Knowhow 原创脚本，通过 Windows SAPI 通用英语语音 Microsoft Zira Desktop 直接写出单声道、16,000 Hz、16 位 PCM WAV。每段对应一道听辨题。

## 人教一年级起点英语二年级下册 My Week 星期与故事听辨

12 段 `english-starting-line-g2l-week-*.wav` 使用 Knowhow 原创脚本，通过 Windows SAPI 通用英语语音 Microsoft Zira Desktop 直接写出单声道、16,000 Hz、16 位 PCM WAV。每段对应一道听辨题。

## 人教一年级起点英语二年级下册 Weather 天气听辨

12 段 `english-starting-line-g2l-weather-*.wav` 使用 Knowhow 原创脚本，通过 Windows SAPI 通用英语语音 Microsoft Zira Desktop 直接写出单声道、16,000 Hz、16 位 PCM WAV。每段对应一道听辨题。

## 人教一年级起点英语二年级下册 Seasons 四季听辨

14 段 `english-starting-line-g2l-seasons-*.wav` 使用 Knowhow 原创脚本，通过 Windows SAPI 通用英语语音 Microsoft Zira Desktop 直接写出单声道、16,000 Hz、16 位 PCM WAV。每段对应一道听辨题。

## 人教初中英语九年级下册戏剧情节推断

这两段英语听力为 Knowhow 独立编写，使用 Windows SAPI 的 Microsoft Zira Desktop 通用语音直接生成。文件采用单声道 16 kHz、16 位 PCM。

- `english-pep9-lower-deer-listen-basic.wav` Nia agreed to keep the new mural covered until Friday. Then the show manager said that any group ready today could have a longer time on stage. Nia turned to her group and asked if they could show the mural a day early.

- `english-pep9-lower-deer-listen-transfer.wav` Ravi promised to deliver the club model by four, but the side door was locked. Students could use that door only if a teacher was with them. His science teacher called and offered to meet him by the door. Ravi picked up the model and walked towards it.

## R668 六年级英语学习访谈

两段原创访谈使用上文 LJSpeech (medium) 公有领域音色和 Piper 1.9.2 在本地合成。每段由同一声音朗读提问和回答，问答间留有停顿。录音格式为单声道 22,050 Hz、16 位 PCM。

- `english-r668-study-interview-basic.wav` How did you learn English last year? I listened to English songs after school. Now I read stories with my friends.

- `english-r668-study-interview-transfer.wav` Did you watch English films last summer? No, my brother did. I listened to short stories and repeated the words. This year, I watch films too.
