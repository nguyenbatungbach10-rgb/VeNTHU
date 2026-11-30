#!/usr/bin/env python3
"""Turn NTHU's public course file (open_course_data.json, from the Registrar's
Curriculum Division) into the JSON that VeNTHU's Admin -> Data -> Import accepts.

Usage:  python3 scripts/nthu-courses-to-venthu.py open_course_data.json venthu_import.json [--scope english|all]

Get open_course_data.json from the Curriculum Division page (JSON格式下載):
https://curricul.site.nthu.edu.tw/p/406-1208-111356,r7883.php?Lang=zh-tw
Then paste the output into Admin -> Data -> Import. Importing again updates courses and keeps reviews.

Scope "english" (default): every undergraduate course (number below 5000) that has at
least one English-taught section, every IBP course, and every course listed as required or
elective for the International Bachelor Program (國際學士班). That is what IBP students take.
Scope "all": every course in the file.

Only public catalog facts are kept: course code, names, credits, teaching language,
prerequisites, and the instructors' names as the school publishes them.
"""
import html
import json
import re
import sys
from collections import Counter, defaultdict

# Course-code prefix -> department id in src/data/constants.js (DEPARTMENTS). Anything else -> "other".
# When you add a department there, add its prefix here too.
DEPT_MAP = {
    'ASTR': 'astr', 'BME': 'bme', 'BMES': 'bmes', 'CHE': 'che', 'CHEM': 'chem', 'CL': 'cl',
    'E': 'coe', 'EECS': 'eecs', 'IPMT': 'ipmt', 'CS': 'cs', 'KEE': 'kee', 'ECON': 'econ',
    'KIPE': 'kipe', 'KEL': 'kel', 'EE': 'ee', 'ESS': 'ess', 'KENI': 'keni', 'FL': 'fl',
    'GE': 'ge', 'GEC': 'ge', 'HSS': 'hss', 'IEEM': 'ieem', 'IBP': 'ibp', 'IMBA': 'imba',
    'KSS': 'kss', 'LANG': 'lang', 'LST': 'lst', 'LS': 'ls', 'MS': 'ms', 'MATH': 'math',
    'DMS': 'dms', 'PE': 'pe', 'PHYS': 'phys', 'PME': 'pme', 'QF': 'qf', 'ISS': 'iss',
    'KSPE': 'kspe', 'STAT': 'stat', 'AIA': 'aia', 'TE': 'teacher', 'TEE': 'teacher',
    'JITA': 'jita', 'TM': 'tm', 'THC': 'thc', 'IPTH': 'thc',
}
# Placeholders that are not a person.
NOT_A_PERSON = {'指導教授', 'TBA', '待聘', '未定'}
CODE_RE = re.compile(r'^(\d{5})(\S+)\s*(\d{4})(\d{2})$')
ID_RE = re.compile(r'^[a-z0-9-]{2,60}$')


def load(path):
    raw = open(path, 'rb').read()
    for encoding in ('utf-8-sig', 'utf-16'):
        try:
            return json.loads(raw.decode(encoding))
        except (UnicodeDecodeError, json.JSONDecodeError):
            continue
    raise SystemExit(f'Could not read {path} as UTF-8 or UTF-16 JSON')


def title_case(part):
    return '-'.join(w[:1].upper() + w[1:].lower() for w in part.split('-'))


def english_display(en):
    """'LEE, CHING-FU' -> 'Ching-Fu Lee'; 'YI-WEN LEE' -> 'Yi-Wen Lee'."""
    en = ' '.join(en.replace('　', ' ').split())
    if ',' in en:
        family, given = [p.strip() for p in en.split(',', 1)]
        en = f'{given} {family}' if given else family
    return ' '.join(title_case(w) for w in en.split(' '))


def slug(text):
    s = re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')
    return s[:60].strip('-')


def parse_teachers(field):
    people = []
    for line in field.split('\n'):
        line = html.unescape(line).strip()
        if not line:
            continue
        zh, _, en = line.partition('\t')
        zh, en = zh.strip(), en.strip()
        if zh in NOT_A_PERSON or en.upper() in NOT_A_PERSON:
            continue
        people.append((zh, en))
    return people


def parse_prerequisites(field):
    """The file gives HTML like '擋修對象 : 全校 <br> 先修科目 : <BR><BR>微積分一-成績需D以上<BR>...'."""
    text = html.unescape(field or '')
    items = []
    for part in re.split(r'<br\s*/?>', text, flags=re.I):
        part = re.sub(r'<[^>]+>', '', part).strip()
        if not part or part.startswith('擋修對象') or part.startswith('先修科目'):
            continue
        items.append(part)
    return items


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    scope = 'all' if '--scope' in sys.argv and sys.argv[sys.argv.index('--scope') + 1] == 'all' else 'english'
    if '--scope' in sys.argv:
        args = [a for a in args if a not in ('english', 'all')]
    src, out = args[0], args[1]
    sections = load(src)

    by_course = defaultdict(list)
    for s in sections:
        if (s.get('停開註記') or '').strip():
            continue  # cancelled section
        m = CODE_RE.match(s['科號'].strip())
        if not m:
            continue
        _, dept, number, _ = m.groups()
        by_course[(dept, number)].append(s)

    def in_scope(dept, number, secs):
        if scope == 'all':
            return True
        if dept == 'IBP' or any('國際學士班' in (x.get('必選修說明') or '') for x in secs):
            return True
        return int(number) < 5000 and any(x['授課語言'] == '英' for x in secs)

    people = {}  # (zh, en) -> professor dict
    used_ids = set()
    courses = []
    for (dept, number), secs in sorted(by_course.items()):
        if not in_scope(dept, number, secs):
            continue
        first = secs[0]
        dept_id = DEPT_MAP.get(dept, 'other')
        langs = {x['授課語言'] for x in secs}
        language = 'en' if langs == {'英'} else 'zh' if langs == {'中'} else 'mixed'
        professor_ids = []
        for sec in secs:
            for zh, en in parse_teachers(sec['授課教師']):
                key = (zh, en.upper())
                if key not in people:
                    name = english_display(en) if en else zh
                    base = slug(english_display(en)) if en else ''
                    if not base or not ID_RE.match(base):
                        base = f'prof-{len(people) + 1}'
                    pid, n = base, 2
                    while pid in used_ids:
                        pid, n = f'{base}-{n}', n + 1
                    used_ids.add(pid)
                    people[key] = {'id': pid, 'name': name, 'nameZh': zh if en else '', 'title': '',
                                   '_depts': Counter()}
                prof = people[key]
                prof['_depts'][dept_id] += 1
                if prof['id'] not in professor_ids:
                    professor_ids.append(prof['id'])
        try:
            credits = int(float(first['學分數']))
        except ValueError:
            credits = 0
        courses.append({
            'id': f'{dept.lower()}-{number}',
            'code': f'{dept} {number}',
            'name': ' '.join(first['課程英文名稱'].split()) or first['課程中文名稱'],
            'nameZh': first['課程中文名稱'].strip(),
            'departmentId': dept_id,
            'credits': credits,
            'language': language,
            'level': int(number[0]) * 1000,
            'description': '',
            'prerequisites': parse_prerequisites(first.get('擋修說明')),
            'professorIds': professor_ids,
            'skills': [],
        })

    professors = []
    for prof in sorted(people.values(), key=lambda p: p['id']):
        depts = prof.pop('_depts')
        prof['departmentId'] = depts.most_common(1)[0][0] if depts else 'other'
        professors.append(prof)

    json.dump({'professors': professors, 'courses': courses}, open(out, 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    print(f'scope={scope}: {len(courses)} courses, {len(professors)} professors -> {out}')
    print('departments:', Counter(c['departmentId'] for c in courses).most_common())


if __name__ == '__main__':
    main()
