# AQUAVEIL 이미지 생성 프롬프트 (ChatGPT 이미지 생성용)

> 사용법: 아래 순서대로 **같은 대화창**에서 생성하세요(스타일·병 디자인 일관성 유지).
> 1번(제품 기준 이미지)을 먼저 만들고, 마음에 드는 결과를 **이후 요청에 첨부**한 뒤
> "이 병과 완전히 같은 제품으로"라고 덧붙이면 병 모양이 흔들리지 않아요.
> 파일은 `assets/img/` 에 **아래 파일명 그대로** 넣으면 페이지가 자동으로 교체됩니다(코드 수정 불필요).

## 공통 스타일 (모든 프롬프트 앞에 붙이기)

```
Premium Korean skincare brand photography, clean and calm, sky-blue and aqua palette
(#eaf6fd, #8fd0f0, #2b8fd0, deep navy #0e5a8a accents), soft diffused daylight,
glossy transparent water, fresh and cooling mood, high-end 3D product render realism,
shallow depth of field, no text other than the specified label, no watermark.
```

## 제품 사양 (병 디자인 고정용)

```
A 30ml clear glass dropper ampoule bottle with a white rubber bulb and white collar.
Pale sky-blue translucent liquid inside. A clean white rectangular label on the lower
half that reads exactly:  "AQUAVEIL" (thin serif, letter-spaced) /
"BARRIER AMPOULE" (tiny sans) / "8H" (large bold navy sans).
```

---

## 1. `product-hero.png` — 히어로 제품컷 (투명 배경 PNG)
- 비율 3:4 세로, 1200×1600 이상, **투명 배경**
```
[공통 스타일] + [제품 사양]. The bottle stands upright, front view, slightly low angle.
A small crown-shaped water splash with floating droplets around the base only.
Fully transparent background (PNG with alpha), no surface, no shadow plate.
```
> 투명 배경이 안 나오면: "plain solid white background"로 생성 후 remove.bg / Photoshop / Canva 배경 제거.

## 2. `product-swirl.webp` — 솔루션 섹션 (물결에 감싸인 제품)
- 비율 4:5, 1200×1500
```
[공통 스타일] + [제품 사양]. The bottle floats at center, a ribbon of crystal-clear water
spirals around it like a veil, tiny bubbles, pale sky-blue gradient background with soft light rays.
Calm and airy, lots of negative space.
```

## 3·4. `barrier-healthy.webp` / `barrier-damaged.webp` — 피부 장벽 비교 슬라이더
- 비율 16:10, 1600×1000, **두 장 구도·확대율 동일**(같은 대화에서 연속 생성)
```
(healthy) Stylized 3D cross-section macro of healthy skin barrier: tightly stacked smooth
translucent blue cells (stratum corneum) sealed with glossy lipid layers, water droplets
safely held inside, cool aqua color, clean scientific-beauty look, no text.

(damaged) Same composition and camera, but the barrier is damaged: dry peach-pink cells
with wide cracks and gaps, curling flakes, tiny water droplets escaping upward through the
gaps, warm tone, no text.
```

## 5. `gel-texture.webp` — 제형컷
- 비율 1:1, 1200×1200
```
[공통 스타일]. Top-down macro of a clear watery gel swatch on a rippling water surface,
one smooth glossy drop with a soft spreading edge, tiny bubbles, light caustics,
sky-blue tone. No product, no text.
```

## 6. `product-detail.webp` — 구매 섹션 제품컷 (선택)
- 비율 3:4, 1200×1600
```
[공통 스타일] + [제품 사양]. Bottle on a pale blue acrylic podium, a few water droplets,
soft backlight through the glass, deep-aqua gradient background.
```

## 7. `og-image.jpg` — 공유 썸네일 (선택)
- 1200×630
```
[공통 스타일] + [제품 사양]. Bottle at right, left side empty calm water ripple for text. 
```

## 8. `hero-water.webp` — 히어로 포스터(16:9 고해상도판, 선택)
- 현재 임시로 업로드하신 물결 이미지를 쓰고 있어요(688×1186, 세로). 데스크톱에서 해상도가 아쉬우면 교체.
```
Top-down view of clear sky-blue water surface with gentle ripples, sunlight caustics, 
a few tiny bubbles, bright and cooling, 16:9, 2560×1440, no objects, no text.
```

### 체크리스트
| 파일 | 비율 | 필수 |
|---|---|---|
| product-hero.png | 3:4 (투명) | ✅ |
| product-swirl.webp | 4:5 | ✅ |
| barrier-healthy.webp / barrier-damaged.webp | 16:10 | ✅ |
| gel-texture.webp | 1:1 | ✅ |
| product-detail.webp | 3:4 | 선택 |
| og-image.jpg | 1.91:1 | 선택 |
| hero-water.webp | 16:9 | 선택 |

용량: 웹용 webp 변환 후 장당 300KB 이하 권장.
