/* AQUAVEIL — calm interactions (reveal · count-up · parallax · compare · accordion · nav) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. 히어로 영상: 재생 가능해지면 포스터 위로 페이드 인, 끝나면 부드럽게 다시 시작 */
  const video = $('.hero__video');
  const hero = $('.hero');
  if (video) {
    const start = () => {
      video.classList.add('on');
      hero.classList.add('has-video');
      if (!reduce) video.play().catch(() => {});
    };
    video.addEventListener('canplay', start, { once: true });
    video.addEventListener('ended', () => {
      video.classList.add('fade');
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
        video.classList.remove('fade');
      }, 750);
    });
    video.load();
  }

  /* 1-2. 실제 이미지가 로드되면 임시(placeholder) 그래픽 숨기기 */
  $$('img[onerror]').forEach(img => {
    const mark = () => img.parentElement && img.parentElement.classList.add('has-img');
    if (img.complete && img.naturalWidth) mark(); else img.addEventListener('load', mark);
  });

  /* 2. 스크롤 리빌 + 카운트업 + 차트 */
  const fmt = (n, d) => n.toFixed(d);
  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const d = +(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + fmt(end, d) + suf; return; }
    const dur = 1600, t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + fmt(end * e, d) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      $$('[data-count]', el).forEach(countUp);
      if (el.dataset.count !== undefined) countUp(el);
      io.unobserve(el);
    });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  // reveal 밖에 있는 count 요소
  $$('[data-count]').forEach(el => { if (!el.closest('.reveal')) io.observe(el); });

  /* 3. 부드러운 패럴랙스 (제품 이미지) */
  const px = $$('[data-parallax]');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const vh = innerHeight;
      if (!reduce) px.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const k = parseFloat(el.dataset.parallax);
        el.style.transform = `translate3d(0,${((r.top + r.height / 2) - vh / 2) * -k}px,0)`;
      });
      // 히어로: 스크롤하면 문구가 은은하게 사라지며 아래 섹션으로 이어짐
      if (hero && !reduce) {
        const inner = $('.hero__inner', hero), p = Math.min(Math.max(scrollY / (vh * .55), 0), 1);
        inner.style.opacity = 1 - p;
        inner.style.transform = `translate3d(0,${p * -40}px,0)`;
      }
      // 네비: 내려갈 땐 숨기고 올릴 땐 보이기
      const y = scrollY;
      nav.classList.toggle('hide', y > lastY && y > 240);
      lastY = y; ticking = false;
    });
  };
  const nav = $('#nav'); let lastY = 0;
  addEventListener('scroll', onScroll, { passive: true });

  /* 4. 건강한 장벽 / 무너진 장벽 비교 슬라이더 */
  const cmp = $('#compare');
  if (cmp) {
    const range = $('.compare__range', cmp);
    const set = v => cmp.style.setProperty('--pos', v + '%');
    range.addEventListener('input', () => set(range.value));
    // 처음 보일 때 살짝 움직여 조작 가능함을 암시
    if (!reduce) new IntersectionObserver(([en], o) => {
      if (!en.isIntersecting) return; o.disconnect();
      let t0; const seq = t => {
        t0 ??= t; const p = Math.min((t - t0) / 2200, 1);
        const v = 50 + Math.sin(p * Math.PI * 2) * 16 * (1 - p);
        set(v); range.value = v;
        if (p < 1 && !cmp.dataset.touched) requestAnimationFrame(seq);
      };
      requestAnimationFrame(seq);
    }, { threshold: .6 }).observe(cmp);
    ['pointerdown', 'keydown'].forEach(e => range.addEventListener(e, () => cmp.dataset.touched = 1, { once: true }));
  }

  /* 5. 경고 단계: 오른쪽 리스트를 누르면 왼쪽 이미지가 부드럽게 바뀜 */
  const wl = $('#warnList'), wi = $('#warnImg');
  if (wl && wi) {
    const rows = $$('.wrow', wl), slides = $$('.warn__slide', wi);
    const setI = i => {
      rows.forEach((r, k) => { r.classList.toggle('is-open', k === i); $('button', r).setAttribute('aria-expanded', k === i); });
      slides.forEach((sl, k) => sl.classList.toggle('is-on', k === i));
      $('#warnTagNo').textContent = 'STAGE ' + (i + 1);
      $('#warnTagTx').textContent = $('b', rows[i]).textContent;
    };
    rows.forEach((r, i) => $('button', r).addEventListener('click', () => setI(i)));
  }

  /* 6. 앵커 이동 시 네비 가림 보정 */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t || a.getAttribute('href') === '#buy' && a.hasAttribute('onclick')) return;
    e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));
})();
