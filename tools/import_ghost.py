"""Ghost export.json -> src/content/posts/*.md (+ about page). 본문은 Ghost HTML 그대로(손실 없음).
사용: python -X utf8 tools/import_ghost.py <export.json>
"""
import json, sys, os, re
src = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(src, encoding='utf-8'))['db'][0]['data']
tags = {t['id']: t['slug'] for t in d['tags']}
pt = {}
for r in d.get('posts_tags', []):
    pt.setdefault(r['post_id'], []).append((r.get('sort_order', 0), tags.get(r['tag_id'])))
def fix(s):
    return (s or '').replace('__GHOST_URL__/content/images/', '/images/').replace('__GHOST_URL__', '')
out = os.path.join(root, 'src', 'content', 'posts'); os.makedirs(out, exist_ok=True)
n = 0
for p in d['posts']:
    if p['status'] not in ('published', 'scheduled'):
        continue
    fm = {
        'title': p['title'],
        'date': p['published_at'],
        'updated': p['updated_at'],
        'excerpt': p.get('custom_excerpt') or (p.get('plaintext') or '')[:220].replace('\n', ' ').strip(),
        'tags': [t for _, t in sorted(pt.get(p['id'], [])) if t],
    }
    if p.get('feature_image'): fm['image'] = fix(p['feature_image'])
    body = fix(p.get('html'))
    lines = ['---'] + [f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fm.items()] + ['---', '', body, '']
    sub = 'pages' if p['type'] == 'page' else 'posts'
    dst = os.path.join(root, 'src', 'content', sub); os.makedirs(dst, exist_ok=True)
    open(os.path.join(dst, p['slug'] + '.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
    n += 1
print('written', n)
