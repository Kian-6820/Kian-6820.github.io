#!/usr/bin/env python3
# Kiểm tra dữ liệu của website trước khi lên trang (chạy tự động bằng workflow "Kiểm tra dữ liệu").
# Chạy tay trên máy: python3 tools/check-data.py
#
# Lỗi (✗, workflow báo đỏ):
#   - file data/*.js không đúng cú pháp JSON bên trong window.X = {...} (Apps Script đọc bằng JSON.parse, dư một dấu phẩy là hỏng)
#   - file data/*.json không đọc được
#   - danh mục, lộ trình, bài giảng, slide, mission trỏ tới bài / slide không có file
#   - câu hỏi trong đề không có đáp án, mã bài trùng nhau trong danh mục
#   - slide gắn "mission" không có trong data/missions-<mã HS>.js
# Cảnh báo (⚠, không báo đỏ): đáp án thừa cho câu không có trong đề.
import glob, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)
errors, warns = [], []


def err(f, msg): errors.append((f, msg))
def warn(f, msg): warns.append((f, msg))


def load_js(f):
    t = open(f, encoding='utf-8').read()
    k = re.search(r'window\.[A-Za-z_$][\w$]*\s*=', t)
    if not k: raise ValueError('không thấy "window.X = {" trong file')
    body = t[t.index('{', k.end()):t.rindex('}') + 1]
    try:
        return json.loads(body)
    except json.JSONDecodeError as e:
        line = t[:t.index('{', k.end())].count('\n') + body[:e.pos].count('\n') + 1
        near = body[max(0, e.pos - 60):e.pos + 20].replace('\n', ' ')
        raise ValueError(f'dòng {line}: {e.msg} – gần: …{near}…')


# ---------- 1. Cú pháp ----------
D = {}
for f in sorted(glob.glob('data/*.js')):
    try: D[f] = load_js(f)
    except Exception as e: err(f, f'Sai cú pháp JSON: {e}')
for f in sorted(glob.glob('data/*.json')):
    try: json.load(open(f, encoding='utf-8'))
    except Exception as e: err(f, f'Sai cú pháp JSON: {e}')

ex = os.path.exists
quiz_f = lambda i: f'data/{i}.js'
lesson_f = lambda i: f'data/lesson-{i}.js'
slides_f = lambda i: f'data/slides-{i}.js'


def check_link(f, link, what):
    m = re.match(r'(lesson|quiz|slides|giaoan)\.html\?id=([\w-]+)', link or '')
    if not m: return
    kind, i = m.groups()
    path = {'lesson': lesson_f, 'quiz': quiz_f, 'slides': slides_f, 'giaoan': slides_f}[kind](i)
    if not ex(path): err(f, f'{what} trỏ tới {kind}.html?id={i} nhưng không có file {path}')


# ---------- 2. Danh mục ----------
C = D.get('data/catalog.js')
if C:
    seen = {}
    for x in C.get('list', []):
        i = x.get('id', '')
        # Một Unit có thể có cùng mã cho bài giảng (lesson-<mã>.js) và bài về nhà (<mã>.js): chỉ báo trùng khi trùng cả loại
        key = (i, 'lesson' if x.get('lesson') else 'quiz')
        if key in seen: err('data/catalog.js', f'Mã bài "{i}" bị trùng ({key[1]})')
        seen[key] = 1
        if x.get('lesson'):
            if not ex(lesson_f(i)): err('data/catalog.js', f'Bài giảng "{i}" không có file {lesson_f(i)}')
        elif x.get('sec') == 'Buổi học' and x.get('hide'):
            pass  # ghi chép buổi học cũ cho hóa đơn, không có file bài
        elif not ex(quiz_f(i)):
            err('data/catalog.js', f'Bài "{i}" không có file {quiz_f(i)}')
        if x.get('qid') and not ex(quiz_f(x['qid'])): err('data/catalog.js', f'Bài kiểm tra "{x["qid"]}" (của {i}) không có file')
        for u, _ in x.get('links', []) if isinstance(x.get('links'), list) else []: check_link('data/catalog.js', u, f'Link của {i}')
    for g in C.get('groups', []):
        for u, _ in g.get('links', []): check_link('data/catalog.js', u, f'Link thư mục {g.get("id")}')

# ---------- 3. Lộ trình ----------
for f, P in D.items():
    if not f.endswith('-plan.js'): continue
    for x in P.get('done', []) + P.get('sessions', []):
        if x.get('id') and not ex(lesson_f(x['id'])): err(f, f'Buổi "{x.get("k")}" trỏ tới bài giảng {x["id"]} không có file')
        check_link(f, x.get('link'), f'Buổi "{x.get("k")}"')

# ---------- 4. Bài giảng, slide, mission ----------
mission_ids = {}
for f, M in D.items():
    b = os.path.basename(f)
    if b.startswith('missions-'):
        sid = b[len('missions-'):-3]
        mission_ids[sid] = {m.get('id') for s in M.get('sessions', []) for m in s.get('missions', [])}
        for s in M.get('sessions', []):
            for m in s.get('missions', []):
                for a in m.get('auto') or []:
                    if a.get('quiz') and not ex(quiz_f(a['quiz'])): err(f, f'Mission "{m.get("id")}" tự chấm theo bài {a["quiz"]} không có file')

for f, L in D.items():
    b = os.path.basename(f)
    if b.startswith('lesson-'):
        for blk in L.get('blocks', []):
            if blk.get('quiz') and not ex(quiz_f(blk['quiz'])): err(f, f'Khối "{blk.get("k")}" trỏ tới bài {blk["quiz"]} không có file')
        s = L.get('slides')
        ids = [L.get('id')] if s == 1 else [a[0] for a in s] if isinstance(s, list) else []
        for i in ids:
            if i and not ex(slides_f(i)): err(f, f'Nút slide trỏ tới {i} nhưng không có file {slides_f(i)}')
    if b.startswith('slides-'):
        sid = 'nha' if b.startswith('slides-b1-') else 'tan' if b.startswith('slides-tan-') else None
        for k, sl in enumerate(L.get('slides', []), 1):
            check_link(f, sl.get('href'), f'Slide {k}')
            m = sl.get('mission')
            if m and sid in mission_ids and m not in mission_ids[sid]:
                err(f, f'Slide {k} gắn mission "{m}" không có trong data/missions-{sid}.js')


# ---------- 5. Đề: đủ đáp án ----------
def qs_of(s):  # giống qsOf trong quiz.html
    if s.get('type') == 'write': return []
    if s.get('type') == 'cloze':
        return [int(n) for n in re.findall(r'\{(\d+)\}', ' '.join(s.get('paras', [])))] + [i[0] for i in s.get('mcq', [])]
    return [i[0] for i in s.get('items', [])]


for f, Q in D.items():
    if 'sections' not in Q or 'key' not in Q: continue
    qs = []
    for s in Q['sections']:
        try: qs += [str(q) for q in qs_of(s)]
        except Exception as e: err(f, f'Phần "{s.get("k")}" sai cấu trúc: {e}')
    dup = sorted({q for q in qs if qs.count(q) > 1}, key=lambda v: int(v) if v.isdigit() else 0)
    if dup: err(f, f'Số câu bị trùng: {", ".join(dup[:10])}')
    miss = sorted(set(qs) - set(Q['key']), key=lambda v: int(v) if v.isdigit() else 0)
    if miss: err(f, f'Câu không có đáp án (không chấm được): {", ".join(miss[:15])}')
    extra = sorted(set(Q['key']) - set(qs), key=lambda v: int(v) if v.isdigit() else 0)
    if extra: warn(f, f'Đáp án thừa cho câu không có trong đề: {", ".join(extra[:15])}')

# ---------- Kết quả ----------
gh = os.environ.get('GITHUB_ACTIONS') == 'true'
for f, m in errors:
    print(f'::error file={f}::{m}' if gh else f'✗ {f}: {m}')
for f, m in warns:
    print(f'::warning file={f}::{m}' if gh else f'⚠ {f}: {m}')
n = len(glob.glob('data/*.js')) + len(glob.glob('data/*.json'))
if errors:
    print(f'\n✗ {len(errors)} lỗi trong dữ liệu ({n} file). Sửa các lỗi trên rồi đẩy lại.')
    sys.exit(1)
print(f'OK: {n} file dữ liệu đúng cú pháp, mọi liên kết có file, mọi câu hỏi có đáp án' + (f' ({len(warns)} cảnh báo).' if warns else '.'))
