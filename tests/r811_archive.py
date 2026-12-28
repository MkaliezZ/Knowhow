"""Compare archived workbooks with the exact pre-erratum wording of Q21216."""
from hashlib import sha256
import json
from pathlib import Path


raw = (Path(__file__).resolve().parents[1] / 'handoff/R744/errata.json').read_bytes()
if sha256(raw.replace(b'\r\n', b'\n')).hexdigest() != 'ac30af9c63ec975c1674d3360664b92dc47f337656df2cbad2ca770bcfe141aa':
    raise ValueError('Unexpected change in published or corrected Q21216 wording')
ERRATUM = json.loads(raw)


def historical_question(question):
    if question['id'] != ERRATUM['question']:
        return question
    fields = ('prompt', 'feedback')
    if any(question[k] != ERRATUM['corrected'][k] for k in fields):
        raise ValueError('Unexpected current Q21216 question or solution')
    return {**question, **{k: ERRATUM['published'][k] for k in fields}}


def historical_edge(edge):
    if (edge['prerequisite'], edge['unlocks']) != (ERRATUM['from'], ERRATUM['to']):
        return edge
    if edge['strength'] != 'helpful' or edge['reason'] != ERRATUM['corrected']['reason']:
        raise ValueError('Unexpected current pressure and quadratic equation link')
    return {**edge, 'reason': ERRATUM['published']['reason']}
