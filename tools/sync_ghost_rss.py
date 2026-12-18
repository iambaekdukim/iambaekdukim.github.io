"""Ghost 공개 RSS(전문 포함)에서 새 글·수정된 글을 src/content/posts 로 가져온다. 키 없이 동작.
Ghost를 쓰는 동안(~2027-03) 두 곳에 같은 글이 올라가게 하는 장치. 바뀐 파일 수를 출력한다.
"""
import os, re, json, html as H, urllib.request, xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'src', 'content', 'posts')
req = urllib.request.Request('https://www.baekdukim.com/rss/', headers={'User-Agent': 'Mozilla/5.0 site-sync'})
xml = urllib.request.urlopen(req, timeout=60).read()
ns = {'content': 'http://purl.org/rss/1.0/modules/content/', 'dc': 'http://purl.org/dc/elements/1.1/'}
changed = 0
for it in ET.fromstring(xml).find('channel').findall('item'):
    link = it.findtext('link')
    m = re.match(r'https?://[^/]+/([^/]+)/?$', link or '')
    if not m: continue
    slug = m.group(1)
    html = it.findtext('content:encoded', namespaces=ns) or ''
    html = re.sub(r'https?://(www\.)?baekdukim\.com/content/images/', '/images/', html)
    html = re.sub(r'\?ref=baekdukim\.com(?=["#])', '', html)
    html = re.sub(r'(&amp;|&)ref=baekdukim\.com(?=["#])', '', html)  # Ghost RSS가 외부 링크에 붙이는 추적값 제거
    date = parsedate_to_datetime(it.findtext('pubDate')).astimezone().isoformat()
    tags = [c.text.strip().lower() for c in it.findall('category') if c.text]
    fm = {'title': it.findtext('title') or slug, 'date': date,
          'excerpt': (lambda e: e if len(e) <= 220 else e[:200].rsplit(' ', 1)[0] + '…')(H.unescape(re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', it.findtext('description') or ''))).strip()),
          'tags': tags}
    p = os.path.join(out, slug + '.md')
    if os.path.exists(p):
        old = open(p, encoding='utf-8').read()
        norm = lambda s: re.sub(r'\s+', ' ', H.unescape(s)).strip()
        if norm(old.split('\n---\n', 1)[-1]) == norm(html):
            continue
        # 본문이 바뀐 경우: 기존 frontmatter(날짜·요약)는 유지하고 본문만 교체
        head = old.split('\n---\n', 1)[0] + '\n---\n'
        open(p, 'w', encoding='utf-8', newline='\n').write(head + '\n' + html + '\n')
    else:
        lines = ['---'] + [f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fm.items()] + ['---', '', html, '']
        open(p, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
    changed += 1
    print('sync', slug)
print('changed', changed)
