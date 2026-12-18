# baekdukim.com (The Andes) — 정적 사이트

- Astro 정적 사이트. 글: `src/content/posts/<slug>.md`(frontmatter + 본문 HTML/마크다운). 주소는 Ghost와 같은 `/<slug>/`.
- 배포: `C:\automation\run\site_deploy.ps1` 이 빌드해서 `gh-pages` 브랜치에 올린다(GitHub Pages, 무료).
- Ghost 유지 기간(~2027-03-16)에는 `tools/sync_ghost_rss.py` 가 Ghost 공개 RSS에서 새 글을 가져와 두 곳에 같은 글이 있게 한다.
- `src/config.ts` 의 `INDEX` 는 도메인을 이 사이트로 옮기는 날 true 로 바꾼다(그 전엔 검색엔진 색인 금지, canonical은 www.baekdukim.com).
- 예약 글: `date` 가 미래면 빌드에서 빠지고, 시간이 지난 뒤 다음 배포 때 공개된다.
