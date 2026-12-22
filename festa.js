/* ============================================================
   POP-UPS DAS CATEGORIAS (abrem pelos cards da página 2)
   Mesmo formato do portfólio: lista à esquerda, conteúdo à direita.
   Vídeo TV e Reels vêm do content.js. O telão da festa é o DECK abaixo:
   01 o vídeo · 02 o projeto · 03 na festa.
   Para mudar textos do telão, edite DECK. A versão em inglês fica no i18n.js.
   ============================================================ */
(() => {
  const MOHZ = '../../Projetos 2026/MOHZ/Vídeo festa/';
  const IMG = 'assets/festa/';
  const DECK = [
    {
      nav: 'O vídeo',
      video: { file: MOHZ + 'VERSAO FINAL/MOHZ_festa_telao_3072x1872.mp4', yt: 'm_WwuAmxBoc', poster: IMG + 'telao.webp', ar: 3072 / 1872 },
    },
    {
      nav: 'O projeto', kicker: '02 · O projeto',
      title: 'Cada cena é um ativo da Mohz.',
      text: 'O filme sai do app e segue um diamante rosa por dentro dos investimentos que a Mohz oferece. Veja o que cada elemento representa.',
      items: [
        { img: 'filme-14.webp', name: 'Ativos judiciais', seen: 'O martelo e o tribunal', text: 'Direito de receber valores que vêm de processos na Justiça.' },
        { img: 'filme-18.webp', name: 'Projetos imobiliários', seen: 'O prédio em construção', text: 'O investidor ajuda a financiar a obra.' },
        { img: 'filme-22.webp', name: 'Imóveis no exterior', seen: 'As torres em Miami', text: 'O mesmo tipo de projeto, fora do Brasil.' },
        { img: 'filme-30.webp', name: 'Crédito consignado', seen: 'O corredor de cédulas', text: 'Empréstimo com a parcela descontada direto do salário ou benefício.' },
        { img: 'filme-34.webp', name: 'Agro', seen: 'A plantação e o silo', text: 'O dinheiro ligado à produção do campo e à safra.' },
        { img: 'filme-54.webp', name: 'O diamante', seen: 'A pedra rosa na cidade', text: 'É o símbolo da Mohz e conduz o filme do começo ao fim.' },
      ],
    },
    {
      nav: 'Na festa', kicker: '03 · Na festa',
      title: 'O filme em ação, no telão.',
      text: 'Ele foi feito para o telão de LED do palco, na festa de fim de ano da Mohz. Estas são gravações do dia.',
      facts: [['Onde', 'Festa de fim de ano da Mohz'], ['Formato', 'Telão de LED do palco'], ['Duração', '1:23']],
      films: [
        { file: MOHZ + 'Na festa (gravações)/MOHZ_festa_ao_vivo_02_horizontal.mp4', yt: 'ba9OnmvVsfo', poster: IMG + 'na-festa-horizontal.webp', ar: 16 / 9, label: 'O palco, de lado' },
        { file: MOHZ + 'Na festa (gravações)/MOHZ_festa_ao_vivo_01_vertical.mp4', yt: 'uG2wORd_TQY', poster: IMG + 'na-festa-vertical.webp', ar: 9 / 16, label: 'Da pista' },
      ],
    },
  ];

  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  const poster = (v, big) => `<img src="${v.poster}" alt="" /><button type="button" class="fd-play${big ? ' fd-play--big' : ''}" aria-label="Assistir ao vídeo">${PLAY}${big ? '<span>Assistir ao vídeo</span>' : ''}</button>`;

  // monta o pop-up de uma categoria
  // quando: em que largura de tela esta versão abre (sem isso, abre em todas)
  const CELULAR = '(max-width: 900px)';
  const build = (name, title, DECK, quando) => {
  const videos = []; // todos os players, para parar ao trocar de parte ou fechar
  const frame = (v, big) => { videos.push(v); return `<div class="fd-frame" data-v="${videos.length - 1}">${poster(v, big)}</div>`; };
  const head = (s) => `<p class="fd-kicker">${s.kicker}</p><h3 class="fd-title">${s.title}</h3><p class="fd-text">${s.text}</p>`;

  // celular: controles do carrossel (setas e bolinhas)
  const ctrl = (n) => (n < 2 ? '' : `<div class="fd-ctrl"><button type="button" data-car="-1" aria-label="Anterior">←</button><span class="fd-dots">${'<i></i>'.repeat(n)}</span><button type="button" data-car="1" aria-label="Próximo">→</button></div>`);

  const slide = (s) => {
    if (s.video) return `<div class="fd-fit"><div class="fd-film" style="--ar:${s.video.ar}">${frame(s.video, true)}</div></div>`;
    if (s.items) {
      return `<div class="fd-head">${head(s)}</div><ul class="fd-items fd-car">${s.items.map((it) => `
        <li><img src="${IMG}${it.img}" alt="" /><b>${it.name}</b><small>${it.seen}</small><p>${it.text}</p></li>`).join('')}</ul>${ctrl(s.items.length)}`;
    }
    const sum = s.films.reduce((t, f) => t + f.ar, 0);
    const side = s.title ? `<div class="fd-head">${head(s)}<dl class="fd-facts">${s.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>` : '';
    return `${side}
      <div class="fd-fit fd-car${s.films.some((f) => f.ar > 1) && s.films.some((f) => f.ar < 1) ? ' fd-car--mix' : ''}" style="--sum:${sum}; --gaps:${s.films.length - 1}">${s.films.map((f) => `<div class="fd-film fd-film--row${f.ar > 1 ? ' fd-film--wide' : ''}" style="--ar:${f.ar}">${frame(f)}<p class="fd-cap">${f.label}</p></div>`).join('')}</div>${ctrl(s.films.length)}`;
  };

  const el = document.createElement('div');
  el.className = `fd${DECK.length < 2 ? ' fd--solo' : ''}`;
  el.hidden = true;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', title);
  el.innerHTML = `
    <header class="fd-top"><b>${title}</b><button type="button" class="fd-close" aria-label="Fechar">×</button></header>
    <div class="fd-body">
      <nav class="fd-nav">
        <ol>${DECK.map((s, i) => `<li><button type="button" data-go="${i}"><i>0${i + 1}</i><span>${s.nav}</span></button></li>`).join('')}</ol>
        <div class="fd-arrows"><button type="button" data-step="-1" aria-label="Slide anterior">←</button><button type="button" data-step="1" aria-label="Próximo slide">→</button></div>
      </nav>
      <div class="fd-stage">${DECK.map((s) => `<section class="fd-slide${s.video ? ' fd-slide--video' : ''}">${slide(s)}</section>`).join('')}</div>
    </div>`;
  document.body.appendChild(el);

  const slides = [...el.querySelectorAll('.fd-slide')];
  const navs = [...el.querySelectorAll('[data-go]')];
  const steps = [...el.querySelectorAll('[data-step]')];
  let cur = 0;
  let back = null;

  const stopAll = () => el.querySelectorAll('.fd-frame video, .fd-frame iframe').forEach((v) => {
    if (v.pause) v.pause();
    const f = v.parentElement;
    f.innerHTML = poster(videos[f.dataset.v], !!f.closest('.fd-slide--video'));
  });
  // carrossel do celular: marca a bolinha certa e para o vídeo quando a pessoa passa para outro
  const cars = [...el.querySelectorAll('.fd-car')].map((track) => {
    const box = track.nextElementSibling;
    if (!box || !box.matches('.fd-ctrl')) return null;
    const cards = [...track.children];
    const dots = [...box.querySelectorAll('i')];
    const [prev, next] = box.querySelectorAll('button');
    let at = 0;
    let moved = false; // só para o vídeo se foi a pessoa que passou (girar o celular não conta)
    const max = () => track.scrollWidth - track.clientWidth;
    const pos = (k) => { // primeiro encosta na esquerda, os do meio centralizam, o último encosta na direita
      const c = cards[k];
      const mid = c.offsetLeft - track.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
      return k === 0 ? 0 : k === cards.length - 1 ? max() : Math.max(0, Math.min(max(), mid));
    };
    const sync = () => {
      box.hidden = max() < 4;
      const x = track.scrollLeft;
      let k = 0;
      cards.forEach((_, j) => { if (Math.abs(pos(j) - x) < Math.abs(pos(k) - x)) k = j; });
      if (k !== at && moved) stopAll();
      at = k;
      dots.forEach((d, j) => d.classList.toggle('is-on', j === k));
      prev.disabled = k === 0;
      next.disabled = k === cards.length - 1;
    };
    const step = (d) => { moved = true; track.scrollTo({ left: pos(Math.max(0, Math.min(cards.length - 1, at + d))), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    ['touchstart', 'pointerdown', 'wheel'].forEach((t) => track.addEventListener(t, () => { moved = true; }, { passive: true }));
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', () => { moved = false; if (!el.hidden) sync(); });
    return { box, step, sync, reset: () => { moved = false; track.scrollLeft = 0; sync(); } };
  }).filter(Boolean);

  const go = (i) => {
    cur = Math.max(0, Math.min(DECK.length - 1, i));
    stopAll();
    slides.forEach((s, k) => { s.classList.toggle('is-on', k === cur); s.inert = k !== cur; });
    navs.forEach((b, k) => { b.classList.toggle('is-on', k === cur); if (k === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    steps[0].disabled = cur === 0;
    steps[1].disabled = cur === DECK.length - 1;
    cars.forEach((c) => c.reset());
  };
  const open = (from) => {
    back = from;
    el.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    go(0);
    el.querySelector('.fd-close').focus({ preventScroll: true });
  };
  const close = () => {
    stopAll();
    el.hidden = true;
    document.documentElement.style.overflow = '';
    if (back) back.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    const opener = e.target.closest(`[data-deck="${name}"]`);
    if (opener) { if (!quando || matchMedia(quando).matches) open(opener); return; }
    if (el.hidden || !el.contains(e.target)) return;
    if (e.target.closest('.fd-close')) { close(); return; }
    const nav = e.target.closest('[data-go]');
    if (nav) { go(Number(nav.dataset.go)); return; }
    const step = e.target.closest('[data-step]');
    if (step) { go(cur + Number(step.dataset.step)); return; }
    const car = e.target.closest('[data-car]');
    if (car) { cars.find((c) => c.box.contains(car)).step(Number(car.dataset.car)); return; }
    const f = e.target.closest('.fd-frame');
    if (f && !f.querySelector('video, iframe')) {
      stopAll();
      if (location.protocol !== 'file:') { // publicado: toca pelo YouTube
        const y = document.createElement('iframe');
        y.src = `https://www.youtube-nocookie.com/embed/${videos[f.dataset.v].yt}?autoplay=1&rel=0&playsinline=1`;
        y.title = 'Vídeo ampliado';
        y.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        y.referrerPolicy = 'strict-origin-when-cross-origin';
        y.allowFullscreen = true;
        f.replaceChildren(y);
        return;
      }
      const v = document.createElement('video');
      v.controls = true; v.autoplay = true; v.playsInline = true;
      v.src = encodeURI(videos[f.dataset.v].file);
      f.replaceChildren(v);
      v.focus({ preventScroll: true });
    }
  });
  // com a apresentação aberta, o teclado é dela (as setas não passam a página de trás)
  window.addEventListener('keydown', (e) => {
    if (el.hidden) return;
    e.stopPropagation();
    if (e.key === 'Escape') { close(); return; }
    if (e.target.closest && e.target.closest('video')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(cur - 1); }
  }, true);
  };

  build('festa', 'Telão da festa', DECK);
  const cats = ((window.STOX_CONTENT || {}).mohz || {}).categorias || [];
  cats.filter((c) => c.videos).forEach((c) => {
    const list = c.videos.map((v) => {
      const [w, h] = v.ratio.split('/').map(Number);
      return { file: v.file, yt: v.youtubeId, poster: v.cover, ar: w / h, label: v.label };
    });
    const juntos = [{ nav: c.titulo, films: list }];
    if (c.lado) { build(c.deck, c.titulo, juntos); return; }
    build(c.deck, c.titulo, list.map((video) => ({ nav: video.label, video })), '(min-width: 900.02px)');
    build(c.deck, c.titulo, juntos, CELULAR);
  });
})();
