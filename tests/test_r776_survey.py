"""The same local diagram is usable in both student and teacher directories."""
from pathlib import Path
import re
import shutil
import subprocess
import unittest


PAGE = Path(__file__).resolve().parents[1] / 'handoff/R776/survey.html'


class Survey(unittest.TestCase):
    def test_local_printable_activity(self):
        html = PAGE.read_text(encoding='utf-8')
        self.assertEqual(re.findall(r'href="([^"]*)"', html), ['index.html#V059'])
        self.assertNotRegex(html, r'<(?:script|img)[^>]+src=|fetch\(|data-key|答案|r776-v059|1180|1210|1530')
        for label in ('课堂模拟数据', '壁顶', '壁脚', '底部样点', '对侧坡点', '@media print', 'size:A4'):
            self.assertIn(label, html)

    def test_endpoints_and_distances(self):
        if not shutil.which('node') or subprocess.run(
                ['node', '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to include jsdom')
        subprocess.run(['node', '-e', JS, str(PAGE)], check=True, timeout=20)


JS = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict'),fs=require('node:fs');
const dom=new JSDOM(fs.readFileSync(process.argv[1],'utf8'),{runScripts:'dangerously'});
const w=dom.window,d=w.document,get=id=>d.getElementById(id),button=i=>get('points').children[i];
const data=[[50,1700],[250,1400],[550,1360],[950,1450]];
function mark(i){return get('marks').children[i]}
function press(i){mark(i).dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
assert.equal(get('marks').children.length,4);
for(let i=0;i<4;i++){
 const [x,h]=data[i];
 assert.equal(mark(i).getAttribute('transform'),'translate('+(45+.6*x)+' '+(49+.6*(1700-h))+')');
 for(let j=0;j<4;j++)if(i!==j){
   get('clear').click();press(i);assert.equal(get('height').textContent,'—');
   button(j).click();
   assert.equal(get('height').textContent,Math.abs(h-data[j][1])+' 米');
   assert.equal(get('width').textContent,Math.abs(x-data[j][0])+' 米');
   assert.equal(d.querySelectorAll('[aria-pressed=true]').length,4);
   assert.match(get('measure').getAttribute('d'),/^M.+H.+V/);
   press(j);assert.equal(get('measure').getAttribute('d'),'');
 }
}
get('clear').click();mark(0).dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter'}));
mark(1).dispatchEvent(new w.KeyboardEvent('keydown',{key:' '}));
assert.equal(get('height').textContent,'300 米');
button(2).click();assert.equal(get('height').textContent,'—');press(0);
assert.equal(get('height').textContent,'340 米');
let count=0;w.print=()=>count++;get('print').click();assert.equal(count,1);
get('clear').click();assert.equal(d.querySelectorAll('[aria-pressed=true]').length,0);w.close();
"""


if __name__ == '__main__':
    unittest.main()
