/* ==========================================================================
   BIN KỸ NĂNG — Superdesign Navigation, Icons & Core Helpers
   ========================================================================== */

(function () {
  const ICONS = {
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    radio: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><circle cx="12" cy="12" r="2"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    flag: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    swap: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    grid: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    table: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    key: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>',
    columns: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
    copy: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    paste: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
    expand: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    stop: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
    replay: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    shuffle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    trash: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  const NAV_GROUPS = [
    {
      title: 'Truyền tin',
      items: [
        { label: 'Morse Code', icon: 'radio', href: 'morse.html', pages: ['morse.html', 'learn.html'] },
        { label: 'Semaphore', icon: 'flag', href: 'semaphore.html', pages: ['semaphore.html', 'challenge_sem.html', 'learn_sem.html'] }
      ]
    },
    {
      title: 'Mật thư — Thay thế',
      items: [
        { label: 'Mật thư thay thế', icon: 'swap', href: 'index.html', pages: ['index.html'] },
        { label: 'Nha Trang', icon: 'key', href: 'nhatrang.html', pages: ['nhatrang.html'] },
        { label: 'Bảng - Hàng - Cột', icon: 'table', href: 'mt_bang_hang_cot.html', pages: ['mt_bang_hang_cot.html'] },
        { label: 'Tọa độ', icon: 'grid', href: 'mt_toa_do.html', pages: ['mt_toa_do.html'] }
      ]
    },
    {
      title: 'Mật thư — Ẩn giấu',
      items: [
        { label: 'Cam Ranh', icon: 'columns', href: 'camranh.html', pages: ['camranh.html'] }
      ]
    },
    {
      title: 'Mật thư — Dời chỗ',
      items: [
        { label: 'Đang cập nhật...', icon: 'columns', href: '#doi-cho', pages: [] }
      ]
    }
  ];

  const PILL_LINKS = [
    { label: 'Mật thư', href: 'index.html', pages: ['index.html', 'mt_toa_do.html', 'mt_bang_hang_cot.html', 'nhatrang.html', 'camranh.html'] },
    { label: 'Morse', href: 'morse.html', pages: ['morse.html', 'learn.html'] },
    { label: 'Semaphore', href: 'semaphore.html', pages: ['semaphore.html', 'challenge_sem.html', 'learn_sem.html'] }
  ];

  const SUBNAV = {
    morse: [
      { path: 'morse.html', label: 'Luyện tập & Phát' },
      { path: 'learn.html', label: 'Tra cứu đối xứng' }
    ],
    semaphore: [
      { path: 'semaphore.html', label: 'Luyện tập cờ' },
      { path: 'challenge_sem.html', label: 'Thử thách giải mã' },
      { path: 'learn_sem.html', label: 'Tra cứu tư thế' }
    ],
    matthuCategories: [
      {
        id: 'thaythe',
        label: 'Thay thế',
        defaultPath: 'index.html',
        items: [
          { path: 'index.html', label: 'Mật thư thay thế' },
          { path: 'nhatrang.html', label: 'Nha Trang' },
          { path: 'mt_bang_hang_cot.html', label: 'Bảng - Hàng - Cột' },
          { path: 'mt_toa_do.html', label: 'Tọa độ' }
        ]
      },
      {
        id: 'angiau',
        label: 'Ẩn giấu',
        defaultPath: 'camranh.html',
        items: [
          { path: 'camranh.html', label: 'Cam Ranh' }
        ]
      },
      {
        id: 'doicho',
        label: 'Dời chỗ',
        defaultPath: null,
        items: []
      }
    ]
  };

  function getCurrentPage() {
    const seg = window.location.pathname.split('/').pop();
    return seg && seg.length > 0 ? seg : 'index.html';
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  function buildSuperdesignShell() {
    const currentPath = getCurrentPage();
    const oldTopbar = document.querySelector('header.topbar');
    const titleEl = oldTopbar?.querySelector('.page-title');
    const badgeEl = oldTopbar?.querySelector('.page-badge');
    const titleText = titleEl?.textContent || 'Bin Kỹ Năng';
    const badgeText = badgeEl?.textContent || 'CIPHER_CORE';

    const mainEl = document.querySelector('main.main-content');
    const container = document.querySelector('.container');

    // 1. Sticky Top Nav
    if (oldTopbar && mainEl) {
      const navWrap = document.createElement('div');
      navWrap.className = 'sd-nav-wrap';
      navWrap.innerHTML = `
        <nav class="sd-nav" aria-label="Điều hướng chính">
          <a href="index.html" class="sd-brand">
            <span class="sd-brand-logo"><img src="logo.png" alt="Bin Kỹ Năng" width="28" height="28"></span>
            <span class="sd-brand-text">bin kỹ năng</span>
          </a>
          <div class="sd-nav-pill">
            ${PILL_LINKS.map((l) => `<a href="${l.href}" class="sd-nav-link ${l.pages.includes(currentPath) ? 'active' : ''}">${l.label}</a>`).join('')}
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <a href="challenge_sem.html" class="sd-nav-cta">Thử thách</a>
            <button type="button" class="icon-btn mobile-menu-btn" id="menuToggle" aria-label="Mở menu">${ICONS.menu}</button>
          </div>
        </nav>
      `;

      // 2. Atmospheric Hero Header (preserves badgeEl node!)
      const heroShell = document.createElement('section');
      heroShell.className = 'sd-hero-shell';
      heroShell.innerHTML = `
        <div class="sd-hero-grid" aria-hidden="true"></div>
        <div class="sd-hero-glow" aria-hidden="true"></div>
      `;

      const heroInner = document.createElement('div');
      heroInner.className = 'sd-hero-inner';

      const leftCol = document.createElement('div');
      leftCol.innerHTML = `
        <div class="sd-badge"><span class="sd-badge-tag">New</span><span>Superdesign Cipher Suite</span></div>
        <h1 class="sd-hero-title">${titleText}</h1>
        <p class="sd-hero-sub"><span>Giải mã &amp; truyền tin tức thì trên Desktop và Mobile</span><span class="typing-cursor" aria-hidden="true"></span></p>
      `;
      heroInner.appendChild(leftCol);

      if (badgeEl) {
        badgeEl.className = 'sd-status-pill';
        badgeEl.textContent = badgeText;
        heroInner.appendChild(badgeEl);
      }

      heroShell.appendChild(heroInner);
      oldTopbar.remove();
      mainEl.prepend(heroShell);
      mainEl.prepend(navWrap);
    }

    // 3. Apply Vibe Input Box glow to cards containing a textarea
    document.querySelectorAll('.card').forEach((card) => {
      if (card.querySelector('textarea')) {
        card.classList.add('vibe-card');
      }
    });

    // 4. Atmospheric Dark Footer
    if (mainEl && !document.querySelector('.sd-footer')) {
      const footer = document.createElement('footer');
      footer.className = 'sd-footer';
      footer.innerHTML = `
        <div class="sd-footer-inner">
          <span class="sd-footer-brand">bin kỹ năng</span>
          <span>Modern Atmospheric • Offline Ready</span>
        </div>
      `;
      mainEl.appendChild(footer);
    }

    // 5. Mobile Drawer (#sidebar-container)
    const sidebarEl = document.getElementById('sidebar-container');
    if (sidebarEl) {
      let html = `
        <a href="index.html" class="sd-brand" style="margin-bottom:16px;">
          <span class="sd-brand-logo"><img src="logo.png" alt="Bin Kỹ Năng" width="28" height="28"></span>
          <span class="sd-brand-text">bin kỹ năng</span>
        </a>
      `;
      NAV_GROUPS.forEach((g) => {
        html += `<div class="drawer-group-title">${g.title}</div>`;
        g.items.forEach((it) => {
          html += `<a href="${it.href}" class="drawer-link ${it.pages.includes(currentPath) ? 'active' : ''}">${ICONS[it.icon]}<span>${it.label}</span></a>`;
        });
      });
      sidebarEl.innerHTML = html;
    }

    // 6. Subnav pills (supports 2-level Mật thư categories: Thay thế / Ẩn giấu / Dời chỗ)
    const subnavEl = document.getElementById('subnav-container');
    if (subnavEl) {
      const key = subnavEl.getAttribute('data-subnav');
      if (key === 'matthu') {
        const cats = SUBNAV.matthuCategories;
        const activeCat = cats.find((c) => c.items.some((it) => it.path === currentPath)) || cats[0];
        subnavEl.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div class="subnav-pills" role="tablist" aria-label="Phân loại mật thư">
              ${cats.map((c) => {
                const isAct = c.id === activeCat.id;
                if (c.defaultPath) {
                  return `<a href="${c.defaultPath}" class="subnav-pill ${isAct ? 'active' : ''}">${c.label}</a>`;
                }
                return `<button type="button" class="subnav-pill" data-cat-empty="${c.label}">${c.label}</button>`;
              }).join('')}
            </div>
            <div class="subnav-pills" role="tablist" aria-label="Công cụ trong nhóm">
              ${activeCat.items.map((it) => `<a href="${it.path}" class="subnav-pill ${it.path === currentPath ? 'active' : ''}">${it.label}</a>`).join('')}
            </div>
          </div>
        `;
        subnavEl.querySelectorAll('[data-cat-empty]').forEach((btn) => {
          btn.addEventListener('click', () => showToast(`Nhóm "${btn.dataset.catEmpty}" đang được cập nhật`));
        });
      } else {
        const items = SUBNAV[key];
        if (items) {
          subnavEl.innerHTML = `
            <div class="subnav-pills" role="tablist" aria-label="Chuyển nhanh chế độ">
              ${items.map((it) => `<a href="${it.path}" class="subnav-pill ${it.path === currentPath ? 'active' : ''}">${it.label}</a>`).join('')}
            </div>
          `;
        }
      }
    }

    // 7. Drawer toggle
    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    if (menuToggle && menuOverlay) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.toggle('menu-open');
      });
      menuOverlay.addEventListener('click', () => document.body.classList.remove('menu-open'));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.body.classList.remove('menu-open'); });
    }
  }

  const TELEX_CHAR_MAP = {
    'à':'a','á':'a','ả':'a','ã':'a','ạ':'a',
    'ằ':'aw','ắ':'aw','ẳ':'aw','ẵ':'aw','ặ':'aw',
    'ầ':'aa','ấ':'aa','ẩ':'aa','ẫ':'aa','ậ':'aa',
    'è':'e','é':'e','ẻ':'e','ẽ':'e','ẹ':'e',
    'ề':'ee','ế':'ee','ể':'ee','ễ':'ee','ệ':'ee',
    'ì':'i','í':'i','ỉ':'i','ĩ':'i','ị':'i',
    'ò':'o','ó':'o','ỏ':'o','õ':'o','ọ':'o',
    'ồ':'oo','ố':'oo','ổ':'oo','ỗ':'oo','ộ':'oo',
    'ờ':'ow','ớ':'ow','ở':'ow','ỡ':'ow','ợ':'ow',
    'ù':'u','ú':'u','ủ':'u','ũ':'u','ụ':'u',
    'ừ':'uw','ứ':'uw','ử':'uw','ữ':'uw','ự':'uw',
    'ỳ':'y','ý':'y','ỷ':'y','ỹ':'y','ỵ':'y',
    'đ':'dd','â':'aa','ă':'aw','ê':'ee','ô':'oo','ơ':'ow','ư':'uw'
  };

  const TELEX_TONE_MAP = {
    'á':'s','à':'f','ả':'r','ã':'x','ạ':'j',
    'ắ':'s','ằ':'f','ẳ':'r','ẵ':'x','ặ':'j',
    'ấ':'s','ầ':'f','ẩ':'r','ẫ':'x','ậ':'j',
    'é':'s','è':'f','ẻ':'r','ẽ':'x','ẹ':'j',
    'ế':'s','ề':'f','ể':'r','ễ':'x','ệ':'j',
    'í':'s','ì':'f','ỉ':'r','ĩ':'x','ị':'j',
    'ó':'s','ò':'f','ỏ':'r','õ':'x','ọ':'j',
    'ố':'s','ồ':'f','ổ':'r','ỗ':'x','ộ':'j',
    'ớ':'s','ờ':'f','ở':'r','ỡ':'x','ợ':'j',
    'ú':'s','ù':'f','ủ':'r','ũ':'x','ụ':'j',
    'ứ':'s','ừ':'f','ử':'r','ữ':'x','ự':'j',
    'ý':'s','ỳ':'f','ỷ':'r','ỹ':'x','ỵ':'j'
  };

  function toTelex(str) {
    if (!str) return '';
    const cleanStr = str.toLowerCase().replace(/[^a-z0-9àáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵđâăêôơư\s]/g, '');
    return cleanStr.split(/\s+/).map((word) => {
      let out = '', tones = '';
      for (const ch of word) {
        out += TELEX_CHAR_MAP[ch] || ch;
        if (TELEX_TONE_MAP[ch]) tones += TELEX_TONE_MAP[ch];
      }
      return (out + tones).toUpperCase().replace(/[^A-Z0-9]/g, '');
    }).filter(Boolean).join(' ');
  }

  function toTelexArray(str, includeNumbers = false) {
    if (!str || !str.trim()) return [];
    const result = [];
    const words = str.trim().toLowerCase().split(/\s+/);
    const pattern = includeNumbers ? /[a-z0-9]/ : /[a-z]/;
    words.forEach((word, idx) => {
      const chars = [];
      let tones = '';
      for (const ch of word) {
        if (TELEX_CHAR_MAP[ch]) chars.push(...TELEX_CHAR_MAP[ch].split(''));
        else if (pattern.test(ch)) chars.push(ch);
        if (TELEX_TONE_MAP[ch]) tones += TELEX_TONE_MAP[ch];
      }
      result.push(...chars, ...tones.split(''));
      if (idx < words.length - 1) result.push('SPACE');
    });
    return result;
  }

  function removeVietnameseAccents(str) {
    if (!str) return '';
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('appToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'appToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  async function copyText(text) {
    if (!text || text === '-') { showToast('Chưa có nội dung'); return; }
    try { await navigator.clipboard.writeText(text); showToast('Đã sao chép!'); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      showToast('Đã sao chép!');
    }
  }

  async function pasteToInput(inputEl) {
    if (!inputEl) return;
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip) { showToast('Bộ nhớ tạm trống'); return; }
      inputEl.value = clip;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.focus();
      showToast('Đã dán!');
    } catch { inputEl.focus(); showToast('Nhấn Ctrl+V / Cmd+V'); }
  }

  let cachedWordPool = null;
  async function fetchRandomWords(count = 5) {
    if (!cachedWordPool) {
      const res = await fetch('random.txt');
      const raw = await res.text();
      const normalized = raw.normalize('NFC').replace(/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?“”‘’"'\r\n\t«»„“]/g, ' ');
      cachedWordPool = normalized.split(/\s+/).map((w) => w.trim()).filter((w) => w.length >= 2);
    }
    if (!cachedWordPool.length) return '';
    const out = [];
    for (let i = 0; i < count; i++) out.push(cachedWordPool[Math.floor(Math.random() * cachedWordPool.length)]);
    return out.join(' ').toLowerCase();
  }

  let semaPreloaded = false;
  function preloadSemaphoreImages() {
    if (semaPreloaded) return;
    semaPreloaded = true;
    const names = ['ss', 'start', 'cancle', 'number', ...'abcdefghijklmnopqrstuvwxyz'.split('')];
    const run = () => names.forEach((n) => { const img = new Image(); img.src = `img_semaphore/${n}.png`; });
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1500 });
    else setTimeout(run, 300);
  }

  function bindModal() {
    const modal = document.getElementById('infoModal');
    const closeBtn = document.getElementById('btnCloseModal') || document.getElementById('btnClose');
    if (!modal) return;
    const close = () => modal.classList.add('hidden');
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  function openModal(text, title) {
    const modal = document.getElementById('infoModal');
    const body = document.getElementById('modalBody');
    const titleEl = document.getElementById('modalTitle');
    if (!modal || !body) return;
    if (titleEl && title) titleEl.textContent = title;
    body.textContent = text || '(Trống)';
    modal.classList.remove('hidden');
  }

  window.BinApp = {
    ICONS, toTelex, toTelexArray, removeVietnameseAccents,
    showToast, copyText, pasteToInput, fetchRandomWords, preloadSemaphoreImages, openModal
  };

  document.addEventListener('DOMContentLoaded', () => {
    buildSuperdesignShell();
    hydrateIcons();
    bindModal();
  });
})();
