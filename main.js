/* ============================================================
   CAFE TERRACE — MAIN.JS
   レンダリング・インタラクション
   ============================================================ */

'use strict';

/* ── Scroll Reveal ──────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

const observeAll = () =>
  document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

requestAnimationFrame(observeAll);
window.addEventListener('cafe:rendered', observeAll);

/* ── Header scroll ──────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('header')
    .classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Hamburger ──────────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  }));
})();

/* ── Smooth scroll ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  });
});

/* ── CONCEPT ────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('conceptGrid');
  if (!grid) return;
  CONCEPT_DATA.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = `concept-card scroll-reveal delay-${i + 1}`;
    card.innerHTML = `
      <div class="concept-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    `;
    grid.appendChild(card);
  });
  window.dispatchEvent(new Event('cafe:rendered'));
})();

/* ── MENU ───────────────────────────────────────────────────── */
(function () {
  const tabsEl = document.getElementById('menuTabs');
  const gridEl = document.getElementById('menuGrid');
  if (!tabsEl || !gridEl) return;

  const categories = Object.keys(MENU_DATA);
  let active = categories[0];

  const badgeMap = {
    new:     '<span class="menu-badge badge-new">NEW</span>',
    popular: '<span class="menu-badge badge-popular">人気</span>',
    season:  '<span class="menu-badge badge-season">季節</span>'
  };

  const renderTabs = () => {
    tabsEl.innerHTML = '';
    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `menu-tab-btn ${cat === active ? 'active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => { active = cat; renderAll(); });
      tabsEl.appendChild(btn);
    });
  };

  const renderGrid = () => {
    gridEl.innerHTML = '';
    (MENU_DATA[active] || []).forEach((item, i) => {
      const card = document.createElement('div');
      card.className = `menu-card scroll-reveal delay-${(i % 3) + 1}`;
      card.innerHTML = `
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-card-body">
          <h3>${item.name}${item.badge ? badgeMap[item.badge] || '' : ''}</h3>
          <p>${item.desc}</p>
          <span class="menu-price">${item.price}</span>
        </div>
      `;
      gridEl.appendChild(card);
    });
    window.dispatchEvent(new Event('cafe:rendered'));
  };

  const renderAll = () => { renderTabs(); renderGrid(); };
  renderAll();
})();

/* ── GALLERY ────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  GALLERY_DATA.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = `gallery-item scroll-reveal delay-${(i % 4) + 1}${item.large ? ' large' : ''}`;
    el.innerHTML = `
      <img src="${item.img}" alt="${item.alt}" loading="lazy" />
      <div class="gallery-item-overlay"></div>
    `;
    grid.appendChild(el);
  });
  window.dispatchEvent(new Event('cafe:rendered'));
})();

/* ── NEWS ───────────────────────────────────────────────────── */
(function () {
  const list = document.getElementById('newsList');
  if (!list) return;
  NEWS_DATA.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = `news-item scroll-reveal delay-${(i % 3) + 1}`;
    el.innerHTML = `
      <span class="news-date">${item.date}</span>
      <span class="news-tag ${item.tagClass}">${item.tag}</span>
      <span class="news-title">${item.title}</span>
    `;
    list.appendChild(el);
  });
  window.dispatchEvent(new Event('cafe:rendered'));
})();

/* ── ACCESS ─────────────────────────────────────────────────── */
(function () {
  const el = document.getElementById('accessInfo');
  if (!el) return;
  const s = SHOP_DATA;

  const hoursRows = s.hours.map(h =>
    `<div class="access-row">
       <span class="access-label">${h.day}</span>
       <span class="access-val">${h.time}</span>
     </div>`
  ).join('');

  el.innerHTML = `
    <h3 class="access-info-title">店舗情報</h3>
    <div class="access-row">
      <span class="access-label">住所</span>
      <span class="access-val">${s.address}</span>
    </div>
    <div class="access-row">
      <span class="access-label">TEL</span>
      <span class="access-val"><a href="tel:${s.tel.replace(/-/g,'')}">${s.tel}</a></span>
    </div>
    ${hoursRows}
    <div class="access-row">
      <span class="access-label">定休日</span>
      <span class="access-val">${s.closed}</span>
    </div>
    <div class="access-row">
      <span class="access-label">アクセス</span>
      <span class="access-val">${s.access}</span>
    </div>
    <div class="access-row">
      <span class="access-label">駐車場</span>
      <span class="access-val">${s.parking}</span>
    </div>
  `;
})();

/* ── FOOTER SNS & INFO ──────────────────────────────────────── */
(function () {
  const snsEl = document.getElementById('footerSns');
  const infoEl = document.getElementById('footerInfo');
  if (!snsEl || !infoEl) return;

  const sns = SHOP_DATA.sns;
  const snsLinks = [
    { key: 'instagram', label: 'Instagram', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' },
    { key: 'twitter',   label: 'X / Twitter', svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
    { key: 'facebook',  label: 'Facebook', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>' },
    { key: 'youtube',   label: 'YouTube', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 001.95-1.97A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>' }
  ];

  snsLinks.forEach(({ key, label, svg }) => {
    if (!sns[key]) return;
    const a = document.createElement('a');
    a.href = sns[key];
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'sns-btn';
    a.setAttribute('aria-label', label);
    a.innerHTML = svg;
    snsEl.appendChild(a);
  });

  const s = SHOP_DATA;
  const hoursText = s.hours.map(h => `${h.day} ${h.time}`).join('<br>');
  infoEl.innerHTML = `
    <div class="footer-info-title">STORE INFO</div>
    <div class="footer-info-row">
      <span class="footer-info-label">住所</span>
      <span>${s.address}</span>
    </div>
    <div class="footer-info-row">
      <span class="footer-info-label">営業時間</span>
      <span>${hoursText}</span>
    </div>
    <div class="footer-info-row">
      <span class="footer-info-label">定休日</span>
      <span>${s.closed}</span>
    </div>
    <div class="footer-info-row">
      <span class="footer-info-label">TEL</span>
      <span><a href="tel:${s.tel.replace(/-/g,'')}" style="color:inherit">${s.tel}</a></span>
    </div>
  `;
})();
