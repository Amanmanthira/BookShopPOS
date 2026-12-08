/* ==========================================================================
   BIRTHDAY SURPRISE MODAL, 3 PM AFTERNOON BANNER & CELEBRATION HELPERS
   ========================================================================== */
let bdayCheckTimer = null;

function parseBirthMonthDay(birthDate) {
  if (!birthDate) return null;
  const s = birthDate instanceof Date ? birthDate.toISOString().slice(0, 10) : String(birthDate).slice(0, 10);
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  return { year: +m[1], month: +m[2], day: +m[3] };
}

function isTodayBirthday(birthDate) {
  const bd = parseBirthMonthDay(birthDate);
  if (!bd) return false;
  const now = new Date();
  return bd.month === (now.getMonth() + 1) && bd.day === now.getDate();
}

function daysUntilBirthday(birthDate) {
  const bd = parseBirthMonthDay(birthDate);
  if (!bd) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), bd.month - 1, bd.day);
  if (next < today) next = new Date(now.getFullYear() + 1, bd.month - 1, bd.day);
  return Math.round((next - today) / 86400000);
}

function getBirthdayHonorific(user) {
  const g = user?.gender || user?.Gender || '';
  if (g === 'Girl') return 'Birthday Girl';
  if (g === 'Boy') return 'Birthday Boy';
  return 'Birthday Star';
}

function getFirstName(user) {
  const full = (user?.fullName || user?.FullName || user?.username || 'Friend').trim();
  return full.split(/\s+/)[0] || 'Friend';
}

function spawnBirthdayConfetti(host, count = 48) {
  if (!host) return;
  const colors = ['#ff4d8d', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#fb7185'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'bday-confetti-piece';
    piece.style.left = (Math.random() * 100) + '%';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 2.2) + 's';
    piece.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
    piece.style.width = (7 + Math.random() * 7) + 'px';
    piece.style.height = (10 + Math.random() * 9) + 'px';
    piece.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;
    host.appendChild(piece);
  }
}

function showBirthdaySurpriseModal(user, isPreview = false) {
  const existing = document.getElementById('bdaySurpriseBackdrop');
  if (existing) existing.remove();

  const firstName = getFirstName(user);
  const honorific = getBirthdayHonorific(user);

  const backdrop = document.createElement('div');
  backdrop.id = 'bdaySurpriseBackdrop';
  backdrop.className = 'modal-backdrop bday-modal-backdrop';
  backdrop.innerHTML = `
    <div class="bday-confetti-layer" id="bdayConfettiLayer"></div>

    <div class="bday-floating-balloons" aria-hidden="true">
      <span class="bday-balloon b1">🎈</span>
      <span class="bday-balloon b2">🎉</span>
      <span class="bday-balloon b3">✨</span>
      <span class="bday-balloon b4">🎈</span>
      <span class="bday-balloon b5">🎁</span>
      <span class="bday-balloon b6">🌸</span>
    </div>

    <div class="bday-surprise-card" role="dialog" aria-modal="true">
      ${isPreview ? `<div class="bday-preview-tag">👁️ SUPER ADMIN PREVIEW</div>` : ''}

      <!-- Cute Animated Cake -->
      <div class="bday-cake-stage" aria-hidden="true">
        <div class="bday-candles">
          <span class="bday-candle"><i class="bday-flame"></i></span>
          <span class="bday-candle tall"><i class="bday-flame"></i></span>
          <span class="bday-candle"><i class="bday-flame"></i></span>
        </div>
        <div class="bday-cake-top"></div>
        <div class="bday-cake-mid"></div>
        <div class="bday-cake-base"></div>
        <div class="bday-cake-plate"></div>
      </div>

      <div class="bday-pill-tag">✨ SPECIAL BIRTHDAY WISH ✨</div>
      <h2 class="bday-hero-title">Happy Birthday, ${esc(firstName)}! 🎂</h2>
      <p class="bday-hero-sub">
        Cheers to our amazing <b>${esc(honorific)}</b>! May your day be filled with warm smiles, sweet cake, and wonderful moments.
      </p>

      <div class="bday-wish-quote">
        💖 From all of us at <b>Amectar BookShop POS</b> — have a magical &amp; blessed birthday!
      </div>

      <div class="bday-card-actions">
        <button type="button" class="btn bday-btn-wish" id="btnBdayBlowCandles">🕯️ Make a Wish &amp; Blow Candles</button>
        <button type="button" class="btn bday-btn-close" id="btnBdayClose">💖 Thank You!</button>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);
  spawnBirthdayConfetti(backdrop.querySelector('#bdayConfettiLayer'), 56);

  const closeModal = () => backdrop.remove();
  backdrop.querySelector('#btnBdayClose').onclick = closeModal;
  backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };

  const blowBtn = backdrop.querySelector('#btnBdayBlowCandles');
  blowBtn.onclick = () => {
    backdrop.querySelectorAll('.bday-flame').forEach(f => f.classList.add('blown'));
    blowBtn.textContent = '✨ Wish Sent! Happy Birthday! 🎉';
    blowBtn.disabled = true;
    spawnBirthdayConfetti(backdrop.querySelector('#bdayConfettiLayer'), 45);
    toast(`🎂 Happy Birthday, ${firstName}! Wishing you the very best!`);
  };
}

function showBirthdayAfternoonBanner(user, isPreview = false) {
  const mainContent = document.querySelector('.main-content');
  if (!mainContent) return;

  let bannerEl = document.getElementById('bdayAfternoonBanner');
  if (bannerEl) bannerEl.remove();

  const firstName = getFirstName(user);
  const honorific = getBirthdayHonorific(user);

  bannerEl = document.createElement('div');
  bannerEl.id = 'bdayAfternoonBanner';
  bannerEl.className = 'bday-afternoon-banner';
  bannerEl.innerHTML = `
    <div class="bday-banner-left">
      <span class="bday-banner-icon">🎂</span>
      <div class="bday-banner-text">
        <div class="bday-banner-title">
          Hi ${esc(honorific)} <b>${esc(firstName)}</b>! Did you cut the cake yet? 🍰✨
          ${isPreview ? `<span class="bday-banner-preview-pill">ADMIN PREVIEW</span>` : ''}
        </div>
        <div class="bday-banner-sub">Wishing you a super sweet afternoon on your special day!</div>
      </div>
    </div>
    <div class="bday-banner-actions">
      <button type="button" class="bday-banner-btn yes" id="btnBdayCakeYes">🍰 Yes, Cut It!</button>
      <button type="button" class="bday-banner-btn wait" id="btnBdayCakeWait">🎂 Still Waiting</button>
      <button type="button" class="bday-banner-close" id="btnBdayBannerDismiss" title="Dismiss">✕</button>
    </div>
  `;

  // Insert at the very top of .main-content so it stays visible above EVERY page (POS, Dashboard, etc.)
  mainContent.insertBefore(bannerEl, mainContent.firstChild);

  bannerEl.querySelector('#btnBdayCakeYes').onclick = () => {
    bannerEl.querySelector('.bday-banner-title').innerHTML = `🎉 Yay! Enjoy every slice, ${esc(firstName)}! 🍰💖`;
    bannerEl.querySelector('.bday-banner-sub').textContent = 'So happy to celebrate your birthday with you!';
    toast(`🍰 Happy Birthday ${firstName}! Enjoy the cake!`);
  };

  bannerEl.querySelector('#btnBdayCakeWait').onclick = () => {
    toast(`🎂 Better save a big slice soon, ${firstName}! 😄`);
  };

  bannerEl.querySelector('#btnBdayBannerDismiss').onclick = () => {
    if (!isPreview && user?.id) {
      const now = new Date();
      const key = `bday_banner_dismissed_${user.id}_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
      sessionStorage.setItem(key, '1');
    }
    bannerEl.remove();
  };
}

function checkBirthdayMoments() {
  if (!me || !me.birthDate || !isTodayBirthday(me.birthDate)) return;

  const now = new Date();
  const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  // 1. Morning / Login Surprise Modal (shown once per session on birthday)
  const modalKey = `bday_wished_${me.id}_${todayKey}`;
  if (!sessionStorage.getItem(modalKey)) {
    sessionStorage.setItem(modalKey, '1');
    setTimeout(() => showBirthdaySurpriseModal(me, false), 450);
  }

  // 2. Afternoon (3:00 PM / 15:00 onwards) Global System Banner across all pages
  const bannerKey = `bday_banner_dismissed_${me.id}_${todayKey}`;
  if (now.getHours() >= 15 && !sessionStorage.getItem(bannerKey) && !document.getElementById('bdayAfternoonBanner')) {
    showBirthdayAfternoonBanner(me, false);
  }
}

function initBirthdaySystem() {
  clearBirthdaySystem();
  if (!me) return;
  checkBirthdayMoments();
  bdayCheckTimer = setInterval(checkBirthdayMoments, 30 * 1000);
}

function clearBirthdaySystem() {
  if (bdayCheckTimer) {
    clearInterval(bdayCheckTimer);
    bdayCheckTimer = null;
  }
  document.getElementById('bdayAfternoonBanner')?.remove();
  document.getElementById('bdaySurpriseBackdrop')?.remove();
}
