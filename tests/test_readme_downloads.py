"""Keep the two download notices in sync even when main is ahead of the release."""
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
RELEASES = 'https://github.com/MkaliezZ/Knowhow/releases/'


class ReadmeDownloads(unittest.TestCase):
    def test_both_introductions_link_to_the_same_release_assets(self):
        notices = []
        for document in ('README.md', 'README.en.md'):
            intro = (ROOT / document).read_text(encoding='utf-8').split('\n## ', 1)[0]
            urls = re.findall(r'\]\((' + re.escape(RELEASES) + r'[^)]+)\)', intro)
            self.assertIn(RELEASES + 'latest', urls, document)
            notices.append(urls)
        self.assertCountEqual(*notices)
        tags = {url.split('/')[-2] for url in notices[0] if '/download/' in url}
        self.assertEqual(len(tags), 1)
        tag = tags.pop()
        files = [f'Knowhow-{tag}-{name}.zip' for name in
                 ('grades-1-9-offline', 'grades-1-9', 'handoff-offline', 'handoff')]
        files.append('SHA256SUMS.txt')
        self.assertCountEqual(notices[0], [RELEASES + 'latest'] +
                              [f'{RELEASES}download/{tag}/{name}' for name in files])
