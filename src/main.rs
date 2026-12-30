mod api;
mod arts_standalone;
mod audio;
mod book_pages;
mod catalog;
mod diagnosis;
mod early_learning;
mod integrated_practice;
mod languages;
mod science_pages;
mod standards;
mod vocabulary;

use anyhow::{Result, bail, ensure};
use catalog::Catalog;
use std::env;
use std::path::Path;

#[tokio::main]
async fn main() -> Result<()> {
    let args: Vec<_> = env::args().skip(1).collect();
    let graph = Catalog::embedded()?;
    match args.as_slice() {
        [cmd] if cmd == "check" => {
            crate::book_pages::check_pairs(&graph)?;
            crate::book_pages::volumes::check(&graph)?;
            let requirements = standards::check(&graph)?;
            let (registered, cited, pending) = standards::science_review::check(&graph)?;
            let (early_topics, early_observations) = early_learning::check(&graph)?;
            let (arts_modules, arts_topics) = arts_standalone::check(&graph)?;
            let (language_topics, language_listening) = languages::check(&graph)?;
            let (european_topics, european_listening) = languages::check_european(&graph)?;
            let japanese_grade7 = languages::check_japanese_grade7(&graph)?;
            let japanese_grade8 = languages::check_japanese_grade8(&graph)?;
            let japanese_grade9 = languages::check_japanese_grade9(&graph)?;
            let japanese_senior_required1 = languages::check_japanese_senior_required1(&graph)?;
            let russian_grade7_upper = languages::check_russian_grade7_upper(&graph)?;
            let russian_grade7_lower = languages::check_russian_grade7_lower(&graph)?;
            let russian_grade8_upper = languages::check_russian_grade8_upper(&graph)?;
            let russian_grade8_lower = languages::check_russian_grade8_lower(&graph)?;
            let russian_grade9_upper = languages::check_russian_grade9_upper(&graph)?;
            let russian_senior_required1 = languages::check_russian_senior_required1(&graph)?;
            let russian_senior_required2 = languages::check_russian_senior_required2(&graph)?;
            let russian_senior_required3 = languages::check_russian_senior_required3(&graph)?;
            let russian_senior_selective1 = languages::check_russian_senior_selective1(&graph)?;
            let russian_senior_selective2 = languages::check_russian_senior_selective2(&graph)?;
            let russian_senior_selective3 = languages::check_russian_senior_selective3(&graph)?;
            let russian_senior_selective4 = languages::check_russian_senior_selective4(&graph)?;
            let chinese_teaching_guidance = standards::chinese_teaching_guidance()?;
            let [
                chinese_primary_grade1_upper,
                chinese_primary_grade1_lower,
                chinese_primary_grade2_upper,
                chinese_primary_grade2_lower,
                chinese_primary_grade3_upper,
                chinese_primary_grade3_lower,
                chinese_primary_grade4_upper,
                chinese_primary_grade4_lower_2019,
                chinese_primary_grade5_upper,
                chinese_primary_grade5_lower_2019,
                chinese_primary_grade6_upper,
                chinese_primary_grade6_lower_2019,
            ] = standards::chinese_primary_pep_textbooks(&graph)?;
            let [
                chinese_junior_grade7_upper,
                chinese_junior_grade7_lower,
                chinese_junior_grade8_upper,
                chinese_junior_grade8_lower,
                chinese_junior_grade9_upper,
                chinese_junior_grade9_lower_2018,
            ] = standards::chinese_junior_pep_textbooks(&graph)?;
            let [
                chinese_five_four_grade6_upper,
                chinese_five_four_grade6_lower,
                chinese_five_four_grade7_upper,
                chinese_five_four_grade7_lower,
                chinese_five_four_grade8_upper,
                chinese_five_four_grade8_lower,
                chinese_five_four_grade9_upper,
                chinese_five_four_grade9_lower_2019,
            ] = standards::chinese_five_four_pep_textbooks(&graph)?;
            let [
                chinese_required_upper,
                chinese_required_lower,
                chinese_selective_upper,
                chinese_selective_middle,
                chinese_selective_lower,
            ] = standards::chinese_senior_pep_textbooks(&graph)?;
            let vocabulary = vocabulary::audit(&graph)?;
            let english_pep_grade6_lower_2013 = standards::english_pep_grade6_lower_2013(&graph)?;
            let english_pep_grade6_lower_project =
                standards::english_pep_grade6_lower_project(&graph)?;
            let english_fltrp_primary_grade3_upper =
                standards::english_fltrp_primary_grade3_upper(&graph, &vocabulary)?;
            let english_fltrp_primary_grade3_lower =
                standards::english_fltrp_primary_grade3_lower(&graph, &vocabulary)?;
            let english_fltrp_primary_grade4_upper =
                standards::english_fltrp_primary_grade4_upper(&graph, &vocabulary)?;
            let english_fltrp_primary_grade4_lower =
                standards::english_fltrp_primary_grade4_lower(&graph, &vocabulary)?;
            let english_fltrp_primary_grade6_upper =
                standards::english_fltrp_primary_grade6_upper(&graph, &vocabulary)?;
            let english_fltrp_primary_grade6_upper_lexicon =
                standards::english_fltrp_primary_grade6_upper_lexicon(&graph)?;
            let english_fltrp_primary_grade5_upper =
                standards::english_fltrp_primary_grade5_upper(&graph, &vocabulary)?;
            let english_fltrp_primary_grade5_upper_lexicon =
                standards::english_fltrp_primary_grade5_upper_lexicon(&graph)?;
            let english_fltrp_primary_grade5_lower =
                standards::english_fltrp_primary_grade5_lower(&graph)?;
            let english_fltrp_primary_grade5_lower_appendices =
                standards::english_fltrp_primary_grade5_lower_appendices(&graph, &vocabulary)?;
            let english_yilin_primary_grade4_lower =
                standards::english_yilin_primary_grade4_lower(&graph)?;
            let english_yilin_primary_grade5_upper =
                standards::english_yilin_primary_grade5_upper(&graph)?;
            let english_yilin_primary_grade5_lower =
                standards::english_yilin_primary_grade5_lower(&graph)?;
            let english_yilin_primary_grade6_upper =
                standards::english_yilin_primary_grade6_upper(&graph)?;
            let english_yilin_primary_grade6_lower_2013 =
                standards::english_yilin_primary_grade6_lower_2013(&graph)?;
            let english_yilin_primary_grade4_upper =
                standards::english_yilin_primary_grade4_upper(&graph)?;
            let english_yilin_primary_grade3_upper =
                standards::english_yilin_primary_grade3_upper(&graph)?;
            let english_yilin_primary_grade3_lower =
                standards::english_yilin_primary_grade3_lower(&graph)?;
            let english_jijiao_grade3_upper = standards::english_jijiao_grade3_upper(&graph)?;
            let english_jijiao_grade3_lower = standards::english_jijiao_grade3_lower(&graph)?;
            let english_jijiao_grade4_upper = standards::english_jijiao_grade4_upper(&graph)?;
            let english_jijiao_grade4_lower = standards::english_jijiao_grade4_lower(&graph)?;
            let english_jijiao_grade5_upper = standards::english_jijiao_grade5_upper(&graph)?;
            let english_jijiao_grade6_upper = standards::english_jijiao_grade6_upper(&graph)?;
            let english_jijiao_grade7_upper = standards::english_jijiao_grade7_upper(&graph)?;
            let english_jijiao_grade7_lower = standards::english_jijiao_grade7_lower(&graph)?;
            let english_jijiao_grade8_upper = standards::english_jijiao_grade8_upper(&graph)?;
            let english_jijiao_grade8_lower = standards::english_jijiao_grade8_lower(&graph)?;
            let english_jijiao_grade9_upper = standards::english_jijiao_grade9_upper(&graph)?;
            let english_yilin_grade9_lower_2013 =
                standards::english_yilin_grade9_lower_2013(&graph)?;
            let english_yilin_grade9_upper =
                standards::english_yilin_grade9_upper_appendices(&graph)?;
            let english_yilin_workbook = standards::english_yilin_grade9_upper_workbook(&graph)?;
            let english_pep_grade8_upper_appendices =
                standards::english_pep_grade8_upper_appendices(&graph)?;
            let english_pep_grade8_lower_appendices =
                standards::english_pep_grade8_lower_appendices(&graph)?;
            let english_pep_grade8_lower_lexicon =
                standards::english_pep_grade8_lower_lexicon(&graph)?;
            let english_pep_grade8_upper_lexicon =
                standards::english_pep_grade8_upper_lexicon(&graph)?;
            let english_pep_grade9_upper = standards::english_pep_grade9_upper_appendices(&graph)?;
            let english_lujiao_grade8_upper = standards::english_lujiao_grade8_upper(&graph)?;
            let english_lujiao_grade9 = standards::english_lujiao_grade9(&graph)?;
            let english_shanghai_grade9_lower_2013 =
                standards::english_shanghai_grade9_lower_2013(&graph, &vocabulary)?;
            let english_fltrp_senior_required1 = standards::english_fltrp_senior_required1(&graph)?;
            let english_fltrp_senior_required2 = standards::english_fltrp_senior_required2(&graph)?;
            let english_fltrp_senior_required3 = standards::english_fltrp_senior_required3(&graph)?;
            let english_fltrp_senior_selective1 =
                standards::english_fltrp_senior_selective1(&graph)?;
            let english_fltrp_senior_selective2 =
                standards::english_fltrp_senior_selective2(&graph)?;
            let english_fltrp_senior_selective3 =
                standards::english_fltrp_senior_selective3(&graph)?;
            let english_fltrp_senior_selective4 =
                standards::english_fltrp_senior_selective4(&graph)?;
            graph.check_pep_primary_appendices()?;
            println!("目录、来源、题目答案和先修关系校验通过");
            println!("课标对照中的 {requirements} 项要求及示例均有诊断题或课堂准备题");
            println!(
                "科学全库已登记 {registered} 项原任务，{cited} 道原题有直接登记，暂缓 {pending} 项任务"
            );
            println!(
                "日语与俄语：{language_topics} 个初高中知识点及课堂任务，{language_listening} 道听辨题"
            );
            println!(
                "德语、法语与西班牙语：{european_topics} 个知识点及课堂任务，{european_listening} 道听辨题"
            );
            println!(
                "人教版七年级日语：{} 个教材栏目，{} 个练习入口，含 {} 个语法和交际附录分项及 {} 个词汇条目",
                japanese_grade7.sections,
                japanese_grade7.placements,
                japanese_grade7.grammar_and_communication,
                japanese_grade7.vocabulary
            );
            println!(
                "人教版七年级日语课内生词：{} 张词表，{} 个词项有课内原页",
                japanese_grade7.wordlists, japanese_grade7.wordlist_topics
            );
            println!(
                "人教版七年级日语录音附录和量规：{} 组共 {} 个题项，{} 张量规共 {} 个评价要素",
                japanese_grade7.recording_exercises,
                japanese_grade7.recording_items,
                japanese_grade7.rubric_tables,
                japanese_grade7.rubric_criteria
            );
            println!(
                "人教版八年级日语：{} 个教材栏目，{} 个选练入口，含 {} 个有课内与附录原页的词项",
                japanese_grade8.sections, japanese_grade8.placements, japanese_grade8.vocabulary
            );
            println!(
                "人教版八年级日语录音附录：{} 组共 {} 个选练分项",
                japanese_grade8.recording_exercises, japanese_grade8.recording_items
            );
            println!(
                "人教版八年级日语语法附录和量规：{} 个语法分项，{} 张量规共 {} 个评价要素",
                japanese_grade8.grammar_items,
                japanese_grade8.rubric_tables,
                japanese_grade8.rubric_criteria
            );
            println!(
                "人教版九年级日语：{} 个教材栏目、{} 个选练入口，{} 项语法讲解、{} 组练习及 {} 个听辨分项",
                japanese_grade9.sections,
                japanese_grade9.placements,
                japanese_grade9.grammar_items,
                japanese_grade9.exercise_groups,
                japanese_grade9.listening_items
            );
            println!(
                "人教版九年级日语课内生词：{} 张词表，{} 个词项有课内与附录原页",
                japanese_grade9.wordlists, japanese_grade9.vocabulary
            );
            println!(
                "人教版九年级日语录音附录：{} 组共 {} 个选练分项",
                japanese_grade9.recording_exercises, japanese_grade9.recording_items
            );
            println!(
                "人教版九年级日语语法附录和量规：{} 个语法分项，{} 张量规共 {} 个评价要素",
                japanese_grade9.appendix_grammar_items,
                japanese_grade9.rubric_tables,
                japanese_grade9.rubric_criteria
            );
            println!(
                "人教版高中日语必修第一册：{} 课、{} 个选练入口、{} 项语法、{} 组练习及 {} 组 {} 个课堂听辨分项",
                japanese_senior_required1.sections,
                japanese_senior_required1.placements,
                japanese_senior_required1.grammar_items,
                japanese_senior_required1.exercise_groups,
                japanese_senior_required1.listening_groups,
                japanese_senior_required1.listening_items
            );
            println!(
                "人教版高中日语必修第一册课内生词：{} 张词表、{} 个词项有课内原页",
                japanese_senior_required1.wordlists, japanese_senior_required1.vocabulary
            );
            println!(
                "人教版七年级上册俄语：七课正文与自测 {} 个课次选练入口、{} 个课次听辨入口、{} 个课内词项、{} 条常用表达",
                russian_grade7_upper.lesson_placements,
                russian_grade7_upper.lesson_listening,
                russian_grade7_upper.lesson_words,
                russian_grade7_upper.everyday_expressions
            );
            println!(
                "人教版七年级上册俄语：书后词汇表 {} 个词项、{} 个分组选练入口，语音附录 {} 个选练入口",
                russian_grade7_upper.glossary_words,
                russian_grade7_upper.glossary_placements,
                russian_grade7_upper.phonetics_items
            );
            println!(
                "人教版俄语七年级下册正文与自测：{} 个选练入口、{} 个听辨入口、{} 组编号活动、{} 项语法及注释、{} 个词项",
                russian_grade7_lower.placements,
                russian_grade7_lower.listening,
                russian_grade7_lower.exercises,
                russian_grade7_lower.grammar,
                russian_grade7_lower.words
            );
            println!(
                "人教版俄语七年级下册附录：书后词汇表 {} 个词项、{} 个附列副词、{} 个分组选练入口，数词表 {} 个选练入口",
                russian_grade7_lower.glossary_words,
                russian_grade7_lower.glossary_forms,
                russian_grade7_lower.glossary_placements,
                russian_grade7_lower.numerals
            );
            println!(
                "人教版俄语八年级上册：{} 个选练入口、{} 个听辨入口、{} 组活动及 {} 个编号小项、{} 项语法及提示、{} 个课内词项、{} 条惯用表达、{} 组作者与作品。书后词表 {} 个词头、{} 项附列形式及 {} 个选练入口",
                russian_grade8_upper.placements,
                russian_grade8_upper.listening,
                russian_grade8_upper.exercises,
                russian_grade8_upper.subitems,
                russian_grade8_upper.grammar,
                russian_grade8_upper.words,
                russian_grade8_upper.expressions,
                russian_grade8_upper.literary_works,
                russian_grade8_upper.glossary_words,
                russian_grade8_upper.glossary_forms,
                russian_grade8_upper.glossary_placements
            );
            println!(
                "人教版俄语八年级下册全册：{} 个选练入口（含 {} 个自测入口）、{} 个听辨入口、{} 组活动及 {} 个编号小项、{} 项语法及提示、{} 个课内词项（含 {} 个主题词项）、{} 个对照文学作品、{} 项音乐作品、{} 位文艺人物及 {} 部影片。书后词表 {} 个词头、{} 个附列形式、{} 个入口",
                russian_grade8_lower.placements,
                russian_grade8_lower.review_placements,
                russian_grade8_lower.listening,
                russian_grade8_lower.exercises,
                russian_grade8_lower.subitems,
                russian_grade8_lower.grammar,
                russian_grade8_lower.words,
                russian_grade8_lower.thematic_words,
                russian_grade8_lower.literary_works,
                russian_grade8_lower.musical_works,
                russian_grade8_lower.cultural_figures,
                russian_grade8_lower.films,
                russian_grade8_lower.glossary_words,
                russian_grade8_lower.glossary_forms,
                russian_grade8_lower.glossary_placements,
            );
            println!(
                "人教版俄语九年级上册全册有 {} 个选练入口、{} 个听辨入口、{} 组活动、{} 个编号小项、{} 项语法及提示、{} 个词项（含 {} 个主题词项）、{} 类交际用语、{} 位人物和 {} 部文学作品",
                russian_grade9_upper.placements,
                russian_grade9_upper.listening,
                russian_grade9_upper.exercises,
                russian_grade9_upper.subitems,
                russian_grade9_upper.grammar,
                russian_grade9_upper.words,
                russian_grade9_upper.thematic_words,
                russian_grade9_upper.expressions,
                russian_grade9_upper.cultural_figures,
                russian_grade9_upper.literary_works,
            );
            println!(
                "其中综合自测有 {} 个选练入口，书后词表有 {} 个词头、{} 个附列副词，对应 {} 个选练入口",
                russian_grade9_upper.review_placements,
                russian_grade9_upper.glossary_words,
                russian_grade9_upper.glossary_forms,
                russian_grade9_upper.glossary_placements,
            );
            println!(
                "人教版高中俄语必修第一册：{} 个选练入口、{} 个听辨入口、{} 组活动和 {} 个词项（含 {} 个选学词项）",
                russian_senior_required1.placements,
                russian_senior_required1.listening,
                russian_senior_required1.exercises,
                russian_senior_required1.words,
                russian_senior_required1.elective_words,
            );
            println!(
                "人教版高中俄语必修第一册书后词表：{} 条字母词表记录、{} 个附列词形、{} 条主题词表记录和 {} 个选练入口",
                russian_senior_required1.alphabetical_words,
                russian_senior_required1.alphabetical_forms,
                russian_senior_required1.thematic_entries,
                russian_senior_required1.appendix_placements,
            );
            println!(
                "人教版高中俄语必修第二册正文 {} 课：{} 个选练入口、{} 个听辨入口、{} 组活动和 {} 个词项",
                russian_senior_required2.lessons,
                russian_senior_required2.placements,
                russian_senior_required2.listening,
                russian_senior_required2.exercises,
                russian_senior_required2.words,
            );
            println!(
                "人教版高中俄语必修第二册附录：{} 个字母词表词头、{} 个附列词形、{} 条主题词表记录、{} 个数词和 {} 个选练入口",
                russian_senior_required2.alphabetical_words,
                russian_senior_required2.alphabetical_forms,
                russian_senior_required2.thematic_entries,
                russian_senior_required2.numeral_entries,
                russian_senior_required2.appendix_placements,
            );
            for (index, lesson) in russian_senior_required3.lessons.iter().enumerate() {
                println!(
                    "人教版高中俄语必修第三册第 {} 课：{} 个选练入口、{} 个听辨入口、{} 组活动及 {} 个词项（含 {} 个选学词项）",
                    index + 1,
                    lesson.placements,
                    lesson.listening,
                    lesson.exercises,
                    lesson.words,
                    lesson.elective_words,
                );
            }
            println!(
                "人教版高中俄语必修第三册附录：{} 个字母词表词头、{} 个附列词形、{} 条主题词表记录和 {} 个选练入口",
                russian_senior_required3.alphabetical_words,
                russian_senior_required3.alphabetical_forms,
                russian_senior_required3.thematic_entries,
                russian_senior_required3.appendix_placements,
            );
            for (index, lesson) in russian_senior_selective1.lessons.iter().enumerate() {
                println!(
                    "人教版高中俄语选择性必修第一册第 {} 课：{} 个选练入口、{} 个听辨入口、{} 组编号活动及 {} 个词项（含 {} 个选学词项）",
                    index + 1,
                    lesson.placements,
                    lesson.listening,
                    lesson.exercises,
                    lesson.words,
                    lesson.elective_words,
                );
            }
            println!(
                "人教版高中俄语选择性必修第一册附录：{} 个选练入口、{} 个字母词头、{} 个附列形式、{} 条主题词表记录",
                russian_senior_selective1.appendix_placements,
                russian_senior_selective1.alphabetical_words,
                russian_senior_selective1.alphabetical_forms,
                russian_senior_selective1.thematic_entries,
            );
            for (index, lesson) in russian_senior_selective2.lessons.iter().enumerate() {
                println!(
                    "人教版高中俄语选择性必修第二册第 {} 课：{} 个选练入口、{} 个听辨入口、{} 组编号活动及 {} 个词项（含 {} 个选学词项）",
                    index + 1,
                    lesson.placements,
                    lesson.listening,
                    lesson.exercises,
                    lesson.words,
                    lesson.elective_words,
                );
            }
            println!(
                "人教版高中俄语选择性必修第二册附录：{} 个选练入口、{} 个字母词头、{} 个附列形式、{} 条主题词表记录",
                russian_senior_selective2.appendix_placements,
                russian_senior_selective2.alphabetical_words,
                russian_senior_selective2.alphabetical_forms,
                russian_senior_selective2.thematic_entries,
            );
            for (title, lesson) in ["俄罗斯", "我们的祖国——中国", "太空旅行", "自测"]
                .iter()
                .zip(russian_senior_selective3.lessons)
            {
                println!(
                    "人教版高中俄语选择性必修第三册《{title}》共 {} 个入口、{} 个听辨入口、{} 组编号活动和 {} 个词头（含 {} 个选学词）",
                    lesson.placements,
                    lesson.listening,
                    lesson.exercises,
                    lesson.words,
                    lesson.elective_words
                );
            }
            println!(
                "人教版高中俄语选择性必修第三册附录共 {} 个入口、{} 个字母词头、{} 个附列形式和 {} 条主题词表记录",
                russian_senior_selective3.appendix_placements,
                russian_senior_selective3.alphabetical_words,
                russian_senior_selective3.alphabetical_forms,
                russian_senior_selective3.thematic_entries
            );
            for (title, lesson) in [
                "孩子与父母",
                "教师与学生",
                "人与人之间的关系",
                "自测（第 70–92 页）",
            ]
            .into_iter()
            .zip(russian_senior_selective4.lessons)
            {
                println!(
                    "人教版高中俄语选择性必修第四册《{title}》共 {} 个入口、{} 个听辨入口、{} 组编号活动和 {} 个词头（含 {} 项选学）",
                    lesson.placements,
                    lesson.listening,
                    lesson.exercises,
                    lesson.words,
                    lesson.elective_words
                );
            }
            println!(
                "人教版高中俄语选择性必修第四册附录共 {} 个入口、{} 个字母词头、{} 个附列形式和 {} 条主题词表记录",
                russian_senior_selective4.appendix_placements,
                russian_senior_selective4.alphabetical_words,
                russian_senior_selective4.alphabetical_forms,
                russian_senior_selective4.thematic_entries
            );
            println!(
                "普通高中独立音乐与美术：{arts_modules} 个模块，{arts_topics} 个知识点及课堂取证任务"
            );
            println!(
                "学前发展与幼小衔接：{early_topics} 项目标，{early_observations} 个自然活动观察入口"
            );
            println!(
                "义教语文 {chinese_teaching_guidance} 条任务群教学提示有活动、观察证据及学习内容定位"
            );
            println!(
                "统编小学语文一年级上册 {chinese_primary_grade1_upper} 个、下册 {chinese_primary_grade1_lower} 个教材入口通过原页、课标与双型题证核验"
            );
            println!(
                "统编小学语文二年级上册 {chinese_primary_grade2_upper} 个、下册 {chinese_primary_grade2_lower} 个教材入口通过原页、课标与双型题证核验"
            );
            println!(
                "统编小学语文三年级上册 {chinese_primary_grade3_upper} 个、下册 {chinese_primary_grade3_lower} 个教材入口通过原页、第二学段课标与双型题证核验"
            );
            println!(
                "统编小学语文四年级上册 {chinese_primary_grade4_upper} 个教材入口通过原页、第二学段课标与双型题证核验"
            );
            println!(
                "统编小学语文四年级下册（2019 年审定）{chinese_primary_grade4_lower_2019} 个教材入口通过原页、第二学段课标与双型题证核验"
            );
            println!(
                "统编小学语文五年级上册 {chinese_primary_grade5_upper} 个教材入口通过原页、第三学段课标与双型题证核验"
            );
            println!(
                "统编小学语文五年级下册（2019 年审定）{chinese_primary_grade5_lower_2019} 个教材入口通过原页、第三学段课标与双型题证核验"
            );
            println!(
                "统编小学语文六年级上册 {chinese_primary_grade6_upper} 个教材入口通过原页、第三学段课标与双型题证核验"
            );
            println!(
                "统编小学语文六年级下册（2019 年审定）{chinese_primary_grade6_lower_2019} 个教材入口通过原页、第三学段课标与双型题证核验"
            );
            println!(
                "统编五四学制初中语文六年级上册 {chinese_five_four_grade6_upper} 个、下册 {chinese_five_four_grade6_lower} 个教材入口通过原页、第三学段课标与双型题证核验"
            );
            println!(
                "统编五四学制初中语文七年级上册 {chinese_five_four_grade7_upper} 个、下册 {chinese_five_four_grade7_lower} 个教材入口通过原页、第三学段及第四学段衔接要求与双型题证核验"
            );
            println!(
                "统编五四学制初中语文八年级上册 {chinese_five_four_grade8_upper} 个、下册 {chinese_five_four_grade8_lower} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编五四学制初中语文九年级上册 {chinese_five_four_grade9_upper} 个、下册（2019 年审定）{chinese_five_four_grade9_lower_2019} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编初中语文七年级上册 {chinese_junior_grade7_upper} 个、下册 {chinese_junior_grade7_lower} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编初中语文八年级上册 {chinese_junior_grade8_upper} 个、下册 {chinese_junior_grade8_lower} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编初中语文九年级上册 {chinese_junior_grade9_upper} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编初中语文九年级下册（2018 年审定）{chinese_junior_grade9_lower_2018} 个教材入口通过原页、第四学段课标与双型题证核验"
            );
            println!(
                "统编高中语文必修上册 {chinese_required_upper} 个、必修下册 {chinese_required_lower} 个、选择性必修上册 {chinese_selective_upper} 个、选择性必修中册 {chinese_selective_middle} 个、选择性必修下册 {chinese_selective_lower} 个教材入口通过原页、课标与双型题证核验"
            );
            println!(
                "{} 个英语词项有诊断题定位，{} 项有专项题，其中 {} 项在同一知识点下兼有基础与迁移题",
                vocabulary.entries, vocabulary.assessed_terms, vocabulary.paired_terms
            );
            let appendix = &vocabulary.appendix_3;
            println!(
                "义教英语附录 3 按词可练的基础与迁移题组：二级 {}/{}，三级新增 {}/{}",
                appendix.primary.with_pair,
                appendix.primary.expected,
                appendix.junior_new.with_pair,
                appendix.junior_new.expected
            );
            ensure!(
                appendix.primary.with_pair == appendix.primary.expected
                    && appendix.junior_new.with_pair == appendix.junior_new.expected,
                "义教英语附录 3 的主词目仍缺可按词作答的基础题和迁移题"
            );
            let senior = &vocabulary.senior_appendix_2;
            println!(
                "高中英语附录 2 义教词汇复习：{}/{} 项有高中基础与迁移题",
                senior.review.with_pair, senior.review.expected
            );
            ensure!(
                senior.review.with_pair == senior.review.expected,
                "高中英语附录 2 的义教复习词目仍缺可按词作答的基础题和迁移题"
            );
            println!(
                "高中英语附录 2 按词可练的基础与迁移题组：必修 {}/{}，选择性必修 {}/{}",
                senior.required.with_pair,
                senior.required.expected,
                senior.selective_required.with_pair,
                senior.selective_required.expected
            );
            ensure!(
                senior.required.with_pair == senior.required.expected
                    && senior.selective_required.with_pair == senior.selective_required.expected,
                "高中英语附录 2 的必修或选择性必修词目仍缺可按词作答的基础题和迁移题"
            );
            println!(
                "高中英语附录 2 国家名称参考：{}/{} 行有基础与迁移题",
                senior.country_names.with_pair, senior.country_names.expected
            );
            ensure!(
                senior.country_names.with_pair == senior.country_names.expected,
                "高中英语附录 2 国家名称参考仍缺逐项诊断题"
            );
            let fltrp = &vocabulary.fltrp_upper_grade_7;
            println!(
                "外研版英语七上附录词汇：{}/{} 项有基础与迁移题",
                fltrp.with_pair, fltrp.expected
            );
            let lower = &vocabulary.fltrp_lower_grade_7;
            println!(
                "外研版英语七下附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项，不规则动词 {}/{} 项有基础与迁移题",
                lower.words.with_pair,
                lower.words.expected,
                lower.alphabetical_references,
                lower.verified_verbs.with_pair,
                lower.verified_verbs.expected
            );
            let upper_grade_8 = &vocabulary.fltrp_upper_grade_8;
            let upper_grade_8_verbs = &vocabulary.fltrp_upper_grade_8_verbs;
            println!(
                "外研版英语八上附录：词汇和专名 {}/{} 项，不规则动词 {}/{} 项有基础与迁移题",
                upper_grade_8.with_pair,
                upper_grade_8.expected,
                upper_grade_8_verbs.with_pair,
                upper_grade_8_verbs.expected
            );
            for (book, appendix) in [
                ("八下", &vocabulary.fltrp_lower_grade_8),
                ("九上", &vocabulary.fltrp_upper_grade_9),
            ] {
                println!(
                    "外研版英语{book}附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项，不规则动词 {}/{} 项",
                    appendix.lexicon.words.with_pair,
                    appendix.lexicon.words.expected,
                    appendix.lexicon.alphabetical_references,
                    appendix.verbs.with_pair,
                    appendix.verbs.expected,
                );
            }
            let words = &vocabulary.pep_upper_grade_3_words;
            println!(
                "人教版 PEP 三上附录：不同词项 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "人教版 PEP 三上附录：7 首歌曲、12 首歌谣、51 个常用表达条目及 26 个字母已核对"
            );
            let words = &vocabulary.pep_lower_grade_3_words;
            println!(
                "人教版 PEP 三下附录：不同词项 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!("人教版 PEP 三下附录：6 首歌曲、43 个常用表达条目及 5 组重音与语调练习已核对");
            let words = &vocabulary.pep_upper_grade_4_words;
            println!(
                "人教版 PEP 四上附录：不同词项 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!("人教版 PEP 四上附录：6 首歌曲及 40 个常用表达条目已核对");
            let words = &vocabulary.pep_lower_grade_4_words;
            println!(
                "人教版 PEP 四下附录：单元词项与数词 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!("人教版 PEP 四下附录：6 首歌曲、31 个常用表达条目及 5 项语音练习已核对");
            let words = &vocabulary.pep_upper_grade_5_words;
            println!(
                "人教版 PEP 五上附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!("人教版 PEP 五上附录：6 首歌曲及 38 个常用表达条目已核对");
            let words = &vocabulary.pep_lower_grade_5_words;
            println!(
                "人教版 PEP 五下附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!("人教版 PEP 五下附录：6 首歌曲、44 个常用表达条目及 7 项语音练习已核对");
            let verbs = &vocabulary.pep_upper_grade_6_verbs;
            let words = &vocabulary.pep_upper_grade_6_words;
            println!(
                "人教版 PEP 六上附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "人教版 PEP 六上附录：第 92 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.pep_lower_grade_6_2013_verbs;
            println!(
                "人教版 PEP 六下（2013 年审定）：{english_pep_grade6_lower_2013} 个教材入口，第 69 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            println!(
                "人教版 PEP 新版六下：{english_pep_grade6_lower_project} 个配套项目入口有课标、双型题证和课堂取证"
            );
            let words = &vocabulary.fltrp_primary_grade_3_upper_words;
            println!(
                "外研版小学三上：{english_fltrp_primary_grade3_upper} 个入口通过原页、现行课标与双型题证核验，{} 个单元词项与专名有双型题证，{} 个 A–Z 定位共享题组",
                words.words.with_pair, words.alphabetical_references,
            );
            let words = &vocabulary.fltrp_primary_grade_3_lower_words;
            println!(
                "外研版小学三下：{english_fltrp_primary_grade3_lower} 个入口通过原页和双型题证核验，{} 个单元词项与专名有双型题证，{} 个 A–Z 定位共享题组",
                words.words.with_pair, words.alphabetical_references,
            );
            let words = &vocabulary.fltrp_primary_grade_4_upper_words;
            println!(
                "外研版小学四上：{english_fltrp_primary_grade4_upper} 个入口通过原页、课标和双型题证核验，{} 个单元词项与专名有双型题证，{} 个 A–Z 定位共享题组",
                words.words.with_pair, words.alphabetical_references,
            );
            let words = &vocabulary.fltrp_primary_grade_4_lower_words;
            println!(
                "外研版小学四下：{english_fltrp_primary_grade4_lower} 个入口通过原页、课标和双型题证核验，{} 个单元词项与专名有双型题证，{} 个 A–Z 定位共享题组，5 个曾缺的正文页已由同版整册原件补齐",
                words.words.with_pair, words.alphabetical_references,
            );
            println!(
                "外研版小学六上：六单元、补充活动、剧本、专名及剧本词汇共 {english_fltrp_primary_grade6_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.fltrp_primary_grade_6_upper_words;
            println!(
                "外研版小学六上词表：第 96–102 页 {english_fltrp_primary_grade6_upper_lexicon} 个原页入口，{} 个词项有双型题证，共 {} 个 A–Z 定位",
                words.words.with_pair, words.alphabetical_references,
            );
            println!(
                "外研版小学五上：六单元、补充活动、剧本与两页词汇附录的 {english_fltrp_primary_grade5_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.fltrp_primary_grade_5_upper_words;
            println!(
                "外研版小学五上词表：第 94–98 页 {english_fltrp_primary_grade5_upper_lexicon} 个原页入口，{} 个词项有双型题证，共 {} 个 A–Z 定位",
                words.words.with_pair, words.alphabetical_references,
            );
            println!(
                "外研版小学五下：六单元、补充活动与剧本的 {english_fltrp_primary_grade5_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.fltrp_primary_grade_5_lower_words;
            println!(
                "外研版小学五下词汇附录：{english_fltrp_primary_grade5_lower_appendices} 个入口，第 94–99 页 {} 个词项与专名、{} 个 A–Z 定位及第 100 页剧本词汇均有双型题证",
                words.words.with_pair, words.alphabetical_references,
            );
            println!(
                "冀教版小学三上：全册 {english_jijiao_grade3_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_3_words;
            println!(
                "冀教版小学三上词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版小学三下：全册 {english_jijiao_grade3_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学四下：{english_yilin_primary_grade4_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学五上：{english_yilin_primary_grade5_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学五下（2013年审定）：{english_yilin_primary_grade5_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学六上：{english_yilin_primary_grade6_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学六下（2013年审定）：{english_yilin_primary_grade6_lower_2013} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学四上：{english_yilin_primary_grade4_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学三上：{english_yilin_primary_grade3_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "译林版小学三下：{english_yilin_primary_grade3_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_lower_grade_3_words;
            println!(
                "冀教版小学三下词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版小学四上：全册 {english_jijiao_grade4_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_4_words;
            println!(
                "冀教版小学四上词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版小学四下：全册 {english_jijiao_grade4_lower} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_lower_grade_4_words;
            println!(
                "冀教版小学四下词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版小学五上：全册 {english_jijiao_grade5_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_5_words;
            println!(
                "冀教版小学五上词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版小学六上：全册 {english_jijiao_grade6_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_6_words;
            println!(
                "冀教版小学六上词汇 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            println!(
                "冀教版七上的正文、总复习与附录共 {english_jijiao_grade7_upper} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_7_words;
            println!(
                "冀教版七上词汇及专名 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let primary_words = &vocabulary.jijiao_upper_grade_7_primary_words;
            println!(
                "冀教版七上小学复现词 {}/{} 项通过逐页及双型题证核验",
                primary_words.with_pair, primary_words.expected,
            );
            let verbs = &vocabulary.jijiao_upper_grade_7_verbs;
            println!(
                "冀教版七上第 151–153 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            println!(
                "冀教版七下全册 {english_jijiao_grade7_lower} 个入口通过原页、课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_lower_grade_7_words;
            println!(
                "冀教版七下词汇及专名 {}/{} 项有双型题证，A–Z 共 {} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.jijiao_lower_grade_7_verbs;
            println!(
                "冀教版七下第 161–162 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            println!(
                "冀教版八上：全册 {english_jijiao_grade8_upper} 个入口通过原页、课标与双型题证核验"
            );
            println!(
                "冀教版八下：全册 {english_jijiao_grade8_lower} 个入口通过原页、课标与双型题证核验"
            );
            println!(
                "冀教版九上：全册 {english_jijiao_grade9_upper} 个入口通过原页、课标与双型题证核验"
            );
            let words = &vocabulary.jijiao_upper_grade_9_words;
            println!(
                "冀教版九上：词汇和专名 {}/{} 项，A–Z 原页 {} 项共享题证",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.jijiao_upper_grade_9_verbs;
            println!(
                "冀教版九上第 141–142 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            let words = &vocabulary.jijiao_upper_grade_8_words;
            println!(
                "冀教版八上：分单元词表 {}/{} 个词项，A–Z 原页 {} 项共享题证",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.jijiao_upper_grade_8_verbs;
            println!(
                "冀教版八上：第 171–172 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            let words = &vocabulary.jijiao_lower_grade_8_words;
            println!(
                "冀教版八下：分单元词表 {}/{} 个词项，A–Z 原页 {} 项共享题证",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.jijiao_lower_grade_8_verbs;
            println!(
                "冀教版八下：第 169–170 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.yilin_lower_grade_9_2013_verbs;
            println!(
                "译林版九下（2013 年审定）：{english_yilin_grade9_lower_2013} 个教材入口，第 66–67 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.yilin_upper_grade_9_verbs;
            println!(
                "译林版九上（2026 年新版）：{english_yilin_grade9_upper} 个附录入口，第 154–155 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            println!(
                "译林版九上 Workbook：{english_yilin_workbook} 个分项入口通过原页、题号、配音和课堂证据校验"
            );
            println!(
                "人教版八上附录专项及正文补充：{english_pep_grade8_upper_appendices} 个入口通过原页、现行课标与双型题证核验"
            );
            let words = &vocabulary.pep_upper_grade_8_words;
            println!(
                "人教版八上词汇 {}/{} 项有双型题证，A–Z 共 {} 项，两份词表共 {english_pep_grade8_upper_lexicon} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.pep_upper_grade_8_verbs;
            println!(
                "人教版八上不规则过去式 {}/{} 项有双型题证",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.pep_lower_grade_8_verbs;
            println!(
                "人教版英语八下：{english_pep_grade8_lower_appendices} 个附录入口通过原页、课标与双型题证核验，第 137–141 页不规则动词 {}/{} 项通过三栏词形核验",
                verbs.with_pair, verbs.expected,
            );
            let words = &vocabulary.pep_lower_grade_8_words;
            println!(
                "人教版八下词汇 {}/{} 项有双型题证，A–Z 共 {} 项，两份词表共 {english_pep_grade8_lower_lexicon} 个原页入口",
                words.words.with_pair, words.words.expected, words.alphabetical_references,
            );
            let verbs = &vocabulary.pep_upper_grade_9_verbs;
            println!(
                "人教版英语九上：{english_pep_grade9_upper} 个附录分项入口，第 127–130 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.lujiao_upper_grade_8_verbs;
            println!(
                "鲁教人教五四学制英语八上：{english_lujiao_grade8_upper} 个教材入口，第 128–132 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            let verbs = &vocabulary.lujiao_grade_9_verbs;
            println!(
                "鲁教人教五四学制英语九年级全一册：{english_lujiao_grade9} 个教材入口，第 207–210 页不规则动词 {}/{} 项有基础与迁移题",
                verbs.with_pair, verbs.expected,
            );
            println!(
                "外研版高中英语必修第一册：{english_fltrp_senior_required1} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "外研版高中英语必修第二册：{english_fltrp_senior_required2} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "外研版高中英语必修第三册：{english_fltrp_senior_required3} 个教材入口通过原页、现行课标与双型题证核验，含 103 行不规则动词"
            );
            println!(
                "外研版高中英语选择性必修第一册：{english_fltrp_senior_selective1} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "外研版高中英语选择性必修第二册：{english_fltrp_senior_selective2} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "外研版高中英语选择性必修第三册：{english_fltrp_senior_selective3} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "外研版高中英语选择性必修第四册：{english_fltrp_senior_selective4} 个教材入口通过原页、现行课标与双型题证核验"
            );
            println!(
                "沪教版五四学制英语九下（2013年审定）：{english_shanghai_grade9_lower_2013} 个正文、项目及附录入口通过原页、现行课标与双型题证核验"
            );
            let verbs = &vocabulary.shanghai_lower_grade_9_2013_verbs;
            println!(
                "沪教版五四学制英语九下（2013年审定）：第 107–108 页不规则动词 {}/{} 项通过词形与双型题证核验",
                verbs.with_pair, verbs.expected,
            );
            let words = &vocabulary.pep_lower_grade_9_words;
            let verbs = &vocabulary.pep_lower_grade_9_verbs;
            println!(
                "人教版英语九下附录：全册词汇和专名 {}/{} 项，A–Z 原页 {} 项，全册不规则动词 {}/{} 项",
                words.words.with_pair,
                words.words.expected,
                words.alphabetical_references,
                verbs.with_pair,
                verbs.expected,
            );
            for (volume, appendix) in [
                ("六年级上册", &vocabulary.fltrp_54_upper_grade_6),
                ("六年级下册", &vocabulary.fltrp_54_lower_grade_6),
                ("七年级上册", &vocabulary.fltrp_54_upper_grade_7),
                ("七年级下册", &vocabulary.fltrp_54_lower_grade_7),
                ("八年级上册", &vocabulary.fltrp_54_upper_grade_8),
                ("九年级全一册", &vocabulary.fltrp_54_grade_9),
            ] {
                println!(
                    "外研版五四学制英语{volume}附录：词汇和专名 {}/{} 项，A–Z 原页 {} 项",
                    appendix.words.with_pair,
                    appendix.words.expected,
                    appendix.alphabetical_references
                );
            }
            for (volume, verbs) in [
                ("七年级上册", &vocabulary.fltrp_54_upper_grade_7_verbs),
                ("七年级下册", &vocabulary.fltrp_54_lower_grade_7_verbs),
                ("八年级上册", &vocabulary.fltrp_54_upper_grade_8_verbs),
            ] {
                println!(
                    "外研版五四学制英语{volume}附录：不规则动词 {}/{} 项有基础与迁移题",
                    verbs.with_pair, verbs.expected
                );
            }
            for (volume, label, reference) in [
                (
                    "六上",
                    "专名、术语、数词与日历",
                    &vocabulary.shanghai_54_upper_grade_6_reference,
                ),
                (
                    "六下",
                    "专名、术语、数词和日历",
                    &vocabulary.shanghai_54_lower_grade_6_reference,
                ),
                (
                    "七上",
                    "专名、术语、数词与日历",
                    &vocabulary.shanghai_54_upper_grade_7_reference,
                ),
                (
                    "七下",
                    "专名、术语和数词",
                    &vocabulary.shanghai_54_lower_grade_7_reference,
                ),
                (
                    "八上",
                    "专名、术语和数词",
                    &vocabulary.shanghai_54_upper_grade_8_reference,
                ),
                (
                    "八下",
                    "专名、术语和数词",
                    &vocabulary.shanghai_54_lower_grade_8_reference,
                ),
                (
                    "九上",
                    "专名、术语和数词",
                    &vocabulary.shanghai_54_upper_grade_9_reference,
                ),
            ] {
                println!(
                    "沪教版五四学制英语{volume}附录：{label} {}/{} 项有基础与迁移题",
                    reference.with_pair, reference.expected
                );
            }
            for (volume, lexicon) in [
                ("六上", &vocabulary.shanghai_54_upper_grade_6_words),
                ("六下", &vocabulary.shanghai_54_lower_grade_6_words),
                ("七上", &vocabulary.shanghai_54_upper_grade_7_words),
                ("七下", &vocabulary.shanghai_54_lower_grade_7_words),
                ("八上", &vocabulary.shanghai_54_upper_grade_8_words),
                ("八下", &vocabulary.shanghai_54_lower_grade_8_words),
                ("九上", &vocabulary.shanghai_54_upper_grade_9_words),
            ] {
                println!(
                    "沪教版五四学制英语{volume}附录：词表与 A–Z {} 个词项，A–Z 原页 {} 项",
                    lexicon.words.with_pair, lexicon.alphabetical_references
                );
            }
            for (volume, verbs) in [
                ("六下", &vocabulary.shanghai_54_lower_grade_6_verbs),
                ("七下", &vocabulary.shanghai_54_lower_grade_7_verbs),
            ]
            .into_iter()
            .chain(
                vocabulary
                    .shanghai_54_additional_verb_appendices
                    .iter()
                    .map(|(&volume, report)| (volume, report)),
            ) {
                println!(
                    "沪教版五四学制英语{volume}附录：不规则动词 {}/{} 项有基础与迁移题",
                    verbs.with_pair, verbs.expected
                );
            }
            for ((source, scope), counts) in standards::english_tables(&graph)? {
                let school = if source == "en-comp-2025" {
                    "义教英语"
                } else {
                    "高中英语"
                };
                let label = match scope {
                    standards::EnglishScope::Content if source == "en-comp-2025" => "表8–20",
                    standards::EnglishScope::Content => "表3–12",
                    standards::EnglishScope::Themes => "主题表",
                    standards::EnglishScope::Grammar if source == "en-comp-2025" => "附录4语法项目",
                    standards::EnglishScope::Grammar => "附录3语法项目",
                    standards::EnglishScope::Pronunciation => "附录2语音项目",
                    standards::EnglishScope::CoreFeatures => "附录1核心素养学段特征",
                    standards::EnglishScope::TeachingCases if source == "en-comp-2025" => {
                        "附录5教学案例"
                    }
                    standards::EnglishScope::TeachingCases => "附录4教学案例",
                    standards::EnglishScope::Objectives => "目标与素养",
                    standards::EnglishScope::Quality => "学业质量",
                    standards::EnglishScope::Preparatory => "预备级参考活动",
                };
                let total = counts.with_questions + counts.observation_only + counts.pending;
                println!(
                    "{school}{label}共 {total} 项，{} 项有诊断题（其中 {} 项兼有基础与迁移题），{} 项单列过程取证，{} 项待核",
                    counts.with_questions,
                    counts.both_kinds,
                    counts.observation_only,
                    counts.pending
                );
            }
        }
        [cmd] if cmd == "vocabulary" => {
            println!(
                "{}",
                serde_json::to_string_pretty(&vocabulary::audit(&graph)?)?
            );
        }
        [cmd, flag, filters @ ..]
            if cmd == "coverage" && flag == "--by-volume" && filters.len() <= 2 =>
        {
            let subject = filters.first().map(String::as_str);
            if let Some(name) = subject {
                ensure!(
                    graph.topics.values().any(|t| t.subject == name),
                    "未知学科 {name}"
                );
            }
            let grade = filters
                .get(1)
                .map(|value| -> Result<u8> {
                    value
                        .parse::<u8>()
                        .ok()
                        .filter(|&g| g <= 12)
                        .ok_or_else(|| anyhow::anyhow!("未知年级 {value}，请输入 0 至 12 的整数"))
                })
                .transpose()?;
            println!(
                "{}",
                serde_json::to_string_pretty(&graph.volume_coverage(subject, grade))?
            );
        }
        [cmd, flags @ ..] if cmd == "coverage" && (flags.is_empty() || flags == ["--enforce"]) => {
            let coverage = graph.coverage();
            println!("{}", serde_json::to_string_pretty(&coverage)?);
            if !flags.is_empty() {
                coverage.enforce()?;
            }
        }
        [cmd, params @ ..] if cmd == "serve" && params.len() <= 2 => {
            let db = params
                .first()
                .map_or("jenny-learning.sqlite3", String::as_str);
            let port = params.get(1).map_or(Ok(18123), |port| port.parse())?;
            let listener =
                tokio::net::TcpListener::bind((std::net::Ipv4Addr::LOCALHOST, port)).await?;
            let router = api::router(graph, Path::new(db))?;
            println!("Jenny 学习库 http://{}", listener.local_addr()?);
            axum::serve(listener, router)
                .with_graceful_shutdown(async {
                    let _ = tokio::signal::ctrl_c().await;
                })
                .await?;
        }
        _ => {
            bail!(
                "用法：jenny-knowledge check | coverage [--enforce | --by-volume [学科 [年级]]] | vocabulary | serve [数据库文件] [端口]"
            )
        }
    }
    Ok(())
}
