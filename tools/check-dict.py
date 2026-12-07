#!/usr/bin/env python3
"""Kiểm tra từ điển chung data/dict.js.

Liệt kê các từ trong bài giảng và slide chưa có phiên âm IPA trong data/dict.js:
  - khối "vocab" trong data/lesson-*.js (cột đầu của mỗi dòng)
  - nhóm có "ipa": 1 trong khối "vocabset" (cột đầu, các từ tách bằng " / ")
  - slide "word" trong data/slides-*.js (trường "w", trừ slide đã có "ipa" riêng)
  - dải từ vựng ở trang chủ: data/words.js (trường "w")
Kiểm tra thêm: data/dict.js đúng cú pháp JSON, khoá viết thường, IPA nằm trong / /.

Chạy:  python3 tools/check-dict.py          → in danh sách, thoát mã 1 nếu còn thiếu
       python3 tools/check-dict.py --mau    → in thêm dòng mẫu để dán vào data/dict.js
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GH = os.environ.get('GITHUB_ACTIONS') == 'true'


def load(path):
    s = open(path, encoding='utf-8').read()
    s = re.sub(r'^\s*//.*$', '', s, flags=re.M)  # bỏ dòng chú thích
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def key(w):
    return w.strip().lower().replace('’', "'").replace('‘', "'")


def main():
    errors = []
    try:
        d = load(os.path.join(ROOT, 'data/dict.js'))
    except Exception as e:  # noqa: BLE001
        print(f'data/dict.js không đọc được (sai cú pháp JSON?): {e}')
        return 1
    for k, v in d.items():
        if k != key(k):
            errors.append(f'data/dict.js: khoá "{k}" phải viết thường, dùng nháy thẳng \'')
        ipa = v.get('ipa', '')
        if not re.fullmatch(r'/[^/]+/', ipa):
            errors.append(f'data/dict.js: "{k}" thiếu "ipa" hoặc IPA không nằm trong / /')
        au = v.get('audio')
        if au and not os.path.isfile(os.path.join(ROOT, au)):
            errors.append(f'data/dict.js: "{k}" có "audio": "{au}" nhưng không thấy file này trong repo')

    need = {}  # từ → [nơi dùng]
    def add(w, where):
        w = w.strip()
        if w and key(w) not in d:
            need.setdefault(w, []).append(where)

    for f in sorted(glob.glob(os.path.join(ROOT, 'data/lesson-*.js'))):
        name = os.path.relpath(f, ROOT)
        for b in load(f).get('blocks', []):
            if b.get('type') == 'vocab':
                for it in b.get('items', []):
                    add(it[0], name)
            elif b.get('type') == 'vocabset':
                for g in b.get('groups', []):
                    if g.get('ipa'):
                        for r in g.get('rows', []):
                            for w in re.split(r'\s+/\s+', r[0]):
                                add(w, name)
    w = load(os.path.join(ROOT, 'data/words.js'))
    for g, items in w.items():
        for x in items:
            add(x if isinstance(x, str) else x.get('w', ''), f'data/words.js ({g})')
    for f in sorted(glob.glob(os.path.join(ROOT, 'data/slides-*.js'))):
        name = os.path.relpath(f, ROOT)
        for s in load(f).get('slides', []):
            if s.get('type') == 'word' and not s.get('ipa'):
                add(s.get('w', ''), name)

    for e in errors:
        print(('::error::' if GH else '') + e)
    if need:
        print(f'Còn {len(need)} từ chưa có phiên âm trong data/dict.js:')
        for w, wh in need.items():
            msg = f'  {w}  ({", ".join(sorted(set(wh)))})'
            print(msg)
            if GH:
                print(f'::error file={sorted(set(wh))[0]}::"{w}" chưa có trong data/dict.js')
        if '--mau' in sys.argv:
            print('\nDòng mẫu (điền IPA Anh–Anh và cấu tạo từ rồi dán vào data/dict.js):')
            for w in need:
                print(f' "{key(w)}": {{"ipa": "/…/", "form": ""}},')
    else:
        print(f'OK: mọi từ trong bài giảng, slide và trang chủ đều có phiên âm ({len(d)} từ trong data/dict.js).')
    return 1 if (need or errors) else 0


if __name__ == '__main__':
    sys.exit(main())
