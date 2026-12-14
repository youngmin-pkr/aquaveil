# AQUAVEIL — 8시간 수분 잠금 배리어 앰플 (가상 브랜드 랜딩페이지)

정적 페이지(HTML/CSS/JS). 빌드 없이 `index.html`을 열면 됩니다.

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## 이미지 / 영상 교체
- 이미지: `assets/img/` 에 파일명 그대로 넣기 → 자동 교체 (목록·프롬프트: `docs/image-prompts.md`)
- 히어로 영상: `assets/video/hero.mp4` (프롬프트: `docs/hero-video-prompt.md`)

## 구조
`index.html` · `css/style.css`(색/폰트는 `:root` 변수) · `js/main.js`(인터랙션)
인터랙션: 스크롤 리빌, 카운트업, 제품 패럴랙스, 장벽 비교 슬라이더, 단계 아코디언, 차트 성장, 네비 자동 숨김 (`prefers-reduced-motion` 대응)

본 페이지의 브랜드·수치는 포트폴리오용 가상 정보입니다.
