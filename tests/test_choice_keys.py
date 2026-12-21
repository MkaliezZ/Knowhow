"""A choice must remain unambiguous after the learner's answer is normalized."""
import unittest

from core_prompt_check import check_choice_key
from export_core_practice import question_rows


class ChoiceKeys(unittest.TestCase):
    def test_export_rejects_collapsed_word_boundaries(self):
        question = dict(id='word-break', type='choice', correct=2,
                        options=['Hap py children', 'Happychildren', 'Happy children'])
        with self.assertRaisesRegex(ValueError, 'Invalid choice key: word-break'):
            question_rows(question, 6, 'Word boundaries', '', '')

    def test_normalized_options_and_correct_index(self):
        for choices, correct in [
                (['A', 'Ａ'], 0), (['A', 'a'], 1), (['−1', '-1'], 0),
                (['First', ' \u3000'], 0), (['one'], 0), (['yes', 'no'], -1),
                (['yes', 'no'], 2), (['yes', 'no'], True)]:
            with self.subTest(options=choices, correct=correct), self.assertRaises(ValueError):
                check_choice_key(dict(id='invalid', type='choice', options=choices, correct=correct))

    def test_signs_and_phrasing_marks_remain_distinct(self):
        for options in [['＋1', '－1'], ['A little / yellow bird', 'A lit / tle yellow bird']]:
            check_choice_key(dict(id='valid', type='choice', options=options, correct=1))
        check_choice_key(dict(type='text'))
