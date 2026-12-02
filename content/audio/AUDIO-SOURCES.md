# English reservation listening clips

`english-reservation-01.wav` and `english-reservation-02.wav` are original synthetic recordings of scripts written for Knowhow. The scripts and recordings are distributed under Knowhow’s MIT license.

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
