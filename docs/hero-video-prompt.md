# 히어로 영상 프롬프트 (AQUAVEIL · 15초)

## 레퍼런스 분석 (TOUN28 브랜드 필름, 42초)
구조: ① 광활한 수면(빛줄기) → ② 소재 매크로 → ③ 투명 액체가 로고 위로 흐름 → ④ 액체 방울/유리 오브제 보케 → ⑤ 제품이 수중에서 회전·부유 + 기포 → ⑥ 물결 리본이 원을 그리며 휘감음 → ⑦ 기포 군집(버블 클러스터) → ⑧ 제품 정면 히어로샷 → ⑨ 흰 배경 로고 엔딩.
톤: 초록 → **하늘/아쿠아 블루로 치환**, 질감: 초근접 매크로, 투명 액체의 굴절, 미세 기포, 부드러운 빛줄기(god rays), 느리고 우아한 카메라 무빙.

## 영상 사양
- 길이 15초 (히어로는 10~20초 루프, 무음)
- 16:9, 1920×1080, 24fps, 슬로모션 느낌(느린 카메라)
- 모바일용 9:16 버전 별도 생성 권장
- **영상 안에 글자/로고 넣지 않기** (AI는 한글·영문 라벨이 깨짐 → 타이틀은 HTML이 올립니다)
- 제품 병은 AI가 매번 다르게 그리므로 **ChatGPT로 만든 병 이미지(`product-hero`)를 첫 프레임/참조 이미지로 넣는 Image-to-Video** 방식 강력 추천
- 첫 프레임과 마지막 프레임을 같은 수면 장면으로 맞추면 자연스러운 루프

## 마스터 프롬프트 (Veo / Sora / Runway / Kling / Luma 공통, 영문 권장)

```
Cinematic macro beauty film for a premium skincare ampoule. Palette: sky blue, aqua,
white and soft navy only — no green. Calm, fresh, cooling, hydrated mood.
Slow graceful camera moves, shallow depth of field, soft god rays through clear water,
crystal-clear liquid with realistic refraction, tiny floating bubbles, subtle caustic
light patterns. Photorealistic 3D product render quality, 24fps, slow motion.
No text, no logos, no people, no watermark.
```

## 샷 구성 (총 15초 · 샷별로 5~6초씩 3개 생성 후 편집으로 연결)

| # | 시간 | 내용 | 레퍼런스 대응 |
|---|---|---|---|
| 1 | 0–4s | 맑은 하늘색 수면, 햇빛 줄기, 잔물결. 카메라가 수면 위를 낮게 미끄러지다 물속으로 스르륵 잠김 | ① 수면 |
| 2 | 4–9s | 물속, 투명 물방울·기포가 떠오르고 물의 리본이 원형으로 휘감김. 그 중앙에 앰플 병이 천천히 회전하며 등장 | ⑤⑥ 회전·리본 |
| 3 | 9–13s | 병 주변 물결이 부드럽게 잠기며 병을 감싸는 "베일" 형태로 정리, 기포가 위로 흩어짐 | ⑦⑧ |
| 4 | 13–15s | 화면이 밝은 흰빛 블루로 페이드. 맑은 수면 한 장면으로 마무리(루프 시작점과 동일) | ⑨ 엔딩 |

### 샷 1 프롬프트
```
Low-angle glide over a crystal-clear sky-blue water surface at golden-white daylight,
gentle ripples, sparkling caustics, soft light rays. The camera slowly dips below the surface
into bright aqua water with tiny bubbles rising. Slow motion, cinematic, no text.
```
### 샷 2 프롬프트 (Image-to-Video: product-hero 첨부)
```
Underwater bright aqua scene. Using the provided bottle image exactly as the hero product,
keep the bottle design unchanged. The bottle floats upright and rotates slowly (about 30°).
A transparent ribbon of water swirls around it in a circular motion, bubbles drift upward,
soft god rays from above. Sky-blue and white tones, calm, refreshing. Slow motion, no text.
```
### 샷 3 프롬프트
```
Close-up of the same ampoule bottle. The swirling water gently settles and wraps around the
bottle like a translucent veil, then dissolves into fine bubbles rising. Light refracts through
the glass, a droplet slides down the shoulder. Soft cool light, calm, no text.
```
### 샷 4 프롬프트
```
Fade into a bright, almost white sky-blue water surface with a single slow ripple expanding
from the center, very minimal, clean, airy. No text.
```

## 네거티브 프롬프트 (지원하는 툴)
```
green tint, yellow, brown, gold, people, face, hands, text, letters, logo, watermark,
fast motion, shaky camera, harsh contrast, dirty water, bubbles bursting violently,
distorted bottle, extra bottles, glitch, low quality
```

## 후반 작업 / 웹 적용
1. 3개 클립을 DaVinci Resolve·CapCut에서 크로스디졸브(0.5s)로 연결, 컬러를 하늘~아쿠아로 통일
2. 맨 끝 프레임이 맨 앞 프레임과 이어지도록 편집(루프)
3. 용량 최적화 (ffmpeg 필요 시)
```bash
ffmpeg -i hero_master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 26 -preset slow -movflags +faststart assets/video/hero.mp4
ffmpeg -i hero_master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 -crf 34 -b:v 0 assets/video/hero.webm
```
4. `assets/video/hero.mp4`(+`hero.webm`)만 넣으면 히어로가 자동으로 영상 재생 (코드 수정 없음, 영상 로드 전엔 물결 이미지가 보임). 목표 용량 5MB 이하.
