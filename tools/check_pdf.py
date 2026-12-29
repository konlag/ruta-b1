"""Check every Spanish prompt, choice, label and key against the pinned source PDF."""
import hashlib, json, re, subprocess, sys
from pathlib import Path
import fitz

def extract(path):
    assert hashlib.sha256(Path(path).read_bytes()).hexdigest() == '23922257b29b334f21cebef6b0472f67c61f25bc0d5363716d98ebb0713c7d8a'
    pdf = fitz.open(path)
    rows = []
    for page in pdf:
        lines = []
        for block in page.get_text('dict', flags=0)['blocks']:
            for line in block.get('lines', []):
                spans = line['spans']
                y = round(line['bbox'][1], 1)
                text = ''.join(s['text'] for s in spans).strip()
                # Page furniture, section titles and a stray glyph below the photo on p. 15.
                if not text or y < 60 or y > 775 or (page.number == 0 and y < 290):
                    continue
                if text.startswith(('CAPÍTULO ', 'ANEXO ')) or (page.number == 14 and text == '<'):
                    continue
                lines.append((y, text, spans[0]['color']))
        for j, (y, text, color) in enumerate(sorted(lines)):
            if re.match(r'^[ABCDc]\.', text):
                if color == 1360895:
                    rows[-1]['marked'].append(len(rows[-1]['parts'])-1)
                rows[-1]['parts'].append(text)
            elif not j or y-prev > 16:
                rows.append(dict(page=page.number+1, parts=[text], marked=[]))
            else:
                rows[-1]['parts'][-1] += ' '+text
            prev = y
    assert len(rows) == 460 and [i+1 for i,r in enumerate(rows) if len(r['marked'])!=1] == [385]
    return rows

def check(path):
    rows = extract(path)
    js = (Path(__file__).resolve().parents[1]/'web/archive.js').read_text()
    bank = [json.loads(s.rstrip(',')) for s in js.splitlines() if s.startswith('{')]
    assert len(bank) == len(rows)
    compact = lambda s: ''.join(s.split())
    for i, (x, row) in enumerate(zip(bank, rows),1):
        assert x['ref']==i and x['page']==row['page']
        assert x['key']==(row['marked'][0] if len(row['marked'])==1 else None)
        assert [x['q'][0]]+[a[0] for a in x['options']]==row['parts'], i
        assert all(pair[1].strip() for pair in [x['q']]+x['options'])
    # Independent comparison using Poppler. Ignore layout whitespace only.
    pages = subprocess.check_output(['pdftotext','-layout',path,'-']).decode().split('\f')
    for n,p in enumerate(pages[:153],1):
        if n==1:
            p=p.split('INTRODUCCIÓN')[1]
        body = re.sub(r'(?m)^(Dirección General Habilitación de Conductores y Transporte|\s*pág\. \d+|CAPÍTULO \d+|ANEXO .+|\s*<\s*$)','',p)
        assert compact(body)==compact(''.join(''.join(x['parts']) for x in rows if x['page']==n)),n
    print('PASS: 153 pages, 460 questions, 1311 options and original markings')
if __name__=='__main__':
    check(sys.argv[1])
