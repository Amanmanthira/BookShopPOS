/* ---------- Modern 6-Theme Design System ---------- */
const THEMES = [
  { id: 'light', name: 'Aurora Modern', nameSi: 'ඕරෝරා ආලෝකය', desc: 'Clean Minimalist Light · SaaS & Apple Inspired', icon: '☀️', swatch: 'theme-swatch-light', bg: '#f4f6fc', brand: '#4f46e5' },
  { id: 'dark', name: 'Cyber Obsidian', nameSi: 'සයිබර් අඳුරු', desc: 'Titanium Dark & Neon Indigo Glow', icon: '🌙', swatch: 'theme-swatch-dark', bg: '#090d16', brand: '#6366f1' },
  { id: 'emerald', name: 'Midnight Emerald', nameSi: 'මිඩ්නයිට් එමරල්ඩ්', desc: 'Luxury Forest Green & Champagne Gold · Private Banking Style', icon: '🌲', swatch: 'theme-swatch-emerald', bg: '#041411', brand: '#10b981' },
  { id: 'purple', name: 'Velvet Nebula', nameSi: 'වෙල්වට් නෙබියුලා', desc: 'Cosmic Violet & Radiant Neon Magenta Glow', icon: '🔮', swatch: 'theme-swatch-purple', bg: '#0c0617', brand: '#a855f7' },
  { id: 'bookstore', name: 'Artisan Bookshop', nameSi: 'පොත්හල් තේමාව', desc: 'Warm Roasted Espresso Leather & Antique Amber · Cozy Library', icon: '📖', swatch: 'theme-swatch-bookstore', bg: '#16110d', brand: '#d97706' },
  { id: 'ocean', name: 'Nordic Arctic', nameSi: 'නෝර්ඩික් ආක්ටික්', desc: 'Deep Naval Marine & Glacier Cyan · High Contrast Precision', icon: '🌊', swatch: 'theme-swatch-ocean', bg: '#061220', brand: '#0ea5e9' }
];

function initTheme() {
  const saved = localStorage.getItem('kade_theme') || 'light';
  setTheme(saved);
}

function setTheme(theme) {
  const valid = THEMES.some(x => x.id === theme) ? theme : 'light';
  document.documentElement.setAttribute('data-theme', valid);
  try { localStorage.setItem('kade_theme', valid); } catch {}
  document.querySelectorAll('.theme-swatch-btn, .theme-switch-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === valid);
  });
}

function showThemeStudioModal() {
  const current = localStorage.getItem('kade_theme') || 'light';
  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🎨</span>
        <div>
          <h3 class="modal-title" style="margin:0;">${t('themeStudio')}</h3>
          <small class="muted">Select from 6 distinct modern themes with completely customized sidebar styles, gradients & aesthetics.</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div class="theme-gallery-grid">
      ${THEMES.map(th => {
        const isActive = th.id === current;
        return `
          <div class="theme-card-option ${isActive ? 'active' : ''}" data-theme-id="${th.id}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:20px;">${th.icon}</span>
                <b style="font-size:14.5px; color:var(--text-main);">${lang === 'si' ? th.nameSi : th.name}</b>
              </div>
              <span class="pill ${isActive ? 'ok' : 'info'}" style="font-size:9.5px; padding:2px 7px;">
                ${isActive ? 'CURRENT ACTIVE' : 'APPLY THEME'}
              </span>
            </div>

            <p style="font-size:11.5px; color:var(--text-muted); margin:0; line-height:1.4;">${th.desc}</p>

            <!-- Mini Visual Preview Pill showing theme colors -->
            <div class="theme-preview-pill" style="background:${th.bg}; border:1.5px solid ${th.brand};">
              <span style="color:${th.brand}; font-weight:800; font-size:12px;">BookShop POS</span>
              <span style="background:${th.brand}; color:#fff; padding:2px 8px; border-radius:6px; font-size:10px; font-weight:800;">PREVIEW</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `);

  m.querySelectorAll('.theme-card-option').forEach(card => {
    card.onclick = () => {
      const mode = card.dataset.themeId;
      setTheme(mode);
      const chosen = THEMES.find(x => x.id === mode);
      toast(`Theme applied: ${chosen?.name || mode}`);
      m.close();
    };
  });
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

document.addEventListener('click', e => {
  const swatch = e.target.closest('.theme-swatch-btn, .theme-switch-btn');
  if (swatch && swatch.dataset.mode) {
    setTheme(swatch.dataset.mode);
    const chosen = THEMES.find(x => x.id === swatch.dataset.mode);
    if (chosen) toast(`Theme: ${chosen.name}`);
    return;
  }
  const btnStudio = e.target.closest('#btnThemeStudio, .btn-open-themes');
  if (btnStudio) {
    showThemeStudioModal();
    return;
  }
});

initTheme();

