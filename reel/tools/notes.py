"""Generate reel/src/notes.js (NOTES and TITLES, one entry per stop) from transcript.md.
Usage: python3 reel/tools/notes.py"""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
body = (root / 'transcript.md').read_text().split('---', 1)[1]
titles = re.findall(r'^## \d+\. (.*)$', body, flags=re.M)
parts = re.split(r'^## \d+\. .*$', body, flags=re.M)[1:]
notes = [[l.replace('**[pausa]**', '').strip() for l in p.strip().split('\n\n') if l.strip()] for p in parts]
(root / 'reel/src/notes.js').write_text(
    '// Generated from transcript.md by reel/tools/notes.py; do not edit by hand.\n'
    'export const TITLES = ' + json.dumps(titles, ensure_ascii=False, indent=2) + ';\n'
    'export const NOTES = ' + json.dumps(notes, ensure_ascii=False, indent=2) + ';\n')
print(f'{len(notes)} stops')
