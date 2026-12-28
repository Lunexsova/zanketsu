/* ==========================================================================
   NEW TARGET HERO LIMOUSINE & CAR RENTAL — ULTRA-LUXURY INTERACTIVE ENGINE
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.HERO_DATA;
  if (!DATA) return;

  // Official 4-Color Google "G" Logo SVG
  const GOOGLE_G_SVG = `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  `;

  // --- Utilities ---
  // لكل لغة صفحاتها: العربي في المجلد الرئيسي والإنجليزي في EN
  const ASSETS = document.documentElement.dataset.assets || '';
  const PAGE_ROOT = document.documentElement.dataset.root || '';
  function getInitialLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  let currentLang = getInitialLang();
  let reviewsAutoplayTimer = null;

  function t(key) {
    return (DATA.i18n[currentLang] && DATA.i18n[currentLang][key]) || DATA.i18n.en[key] || key;
  }

  function formatNumber(num) {
    return Number(num).toLocaleString(currentLang === 'ar' ? 'ar-EG' : 'en-US');
  }

  function formatPrice(amount) {
    return currentLang === 'ar'
      ? `${formatNumber(amount)} ${t('egp')}`
      : `${t('egp')} ${formatNumber(amount)}`;
  }

  function safeImgUrl(path) {
    return encodeURI(ASSETS + path);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function getCurrentPageName() {
    const p = window.location.pathname.split('/').pop() || 'index.html';
    return p === '' ? 'index.html' : p;
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // --- Apply Language to Document (RTL for Arabic pages & footer; Header stays strictly LTR) ---
  function applyDocumentLang() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DATA.i18n[currentLang][key]) {
        el.textContent = DATA.i18n[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (DATA.i18n[currentLang][key]) {
        el.innerHTML = DATA.i18n[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (DATA.i18n[currentLang][key]) {
        el.setAttribute('placeholder', DATA.i18n[currentLang][key]);
      }
    });
  }

  // --- Top Scroll-Driven Laser Bar ---
  function initScrollLaserBar() {
    let bar = document.getElementById('scroll-laser-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'scroll-laser-bar';
      bar.className = 'scroll-progress-bar';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }

    if (!CSS.supports('animation-timeline: scroll()')) {
      const updateProgress = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.setProperty('--scroll-progress', pct.toFixed(4));
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }
  }

  // --- Header, Drawer, Footer & Multi-Color WhatsApp Concierge ---
  function renderChrome() {
    const page = getCurrentPageName();
    const navItems = [
      { href: `${PAGE_ROOT}index.html`, label: t('navHome'), match: ['index.html'] },
      { href: `${PAGE_ROOT}fleet.html`, label: t('navFleet'), match: ['fleet.html', 'car.html'] },
      { href: `${PAGE_ROOT}services.html`, label: t('navServices'), match: ['services.html'] },
      { href: `${PAGE_ROOT}blog.html`, label: t('navBlog'), match: ['blog.html'] },
      { href: `${PAGE_ROOT}about.html`, label: t('navAbout'), match: ['about.html'] },
      { href: `${PAGE_ROOT}contact.html`, label: t('navContact'), match: ['contact.html'] }
    ];

    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      const brandLabel = currentLang === 'ar' ? DATA.brand.nameAr : DATA.brand.nameEn;
      headerMount.innerHTML = `
        <header class="site-header" id="site-header" dir="ltr">
          <div class="gold-line" aria-hidden="true"></div>
          <div class="container header-inner">
            <a href="${PAGE_ROOT}index.html" class="brand-logo" aria-label="${escapeHtml(brandLabel)}">
              <img src="${safeImgUrl(DATA.brand.logo)}" alt="${escapeHtml(brandLabel)}" width="98" height="38">
            </a>

            <nav class="primary-nav" aria-label="${currentLang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}">
              ${navItems
                .map(
                  (item) => `
                <a href="${item.href}" class="nav-link" ${
                    item.match.includes(page) ? 'aria-current="page"' : ''
                  }>${escapeHtml(item.label)}</a>`
                )
                .join('')}
            </nav>

            <div class="header-actions">
              <button type="button" class="lang-switch" data-action="toggle-lang" aria-label="Switch language">
                <i class="fa-solid fa-globe" aria-hidden="true"></i>
                <span>${escapeHtml(t('langToggleLabel'))}</span>
              </button>
              <a href="${PAGE_ROOT}book.html" class="btn-gold-outline header-book-btn" ${page === 'book.html' ? 'aria-current="page"' : ''}>
                <span class="hdr-book-sheen" aria-hidden="true"></span>
                <span>${escapeHtml(t('navBook'))}</span>
                <i class="fa-solid fa-arrow-right hdr-book-arrow" aria-hidden="true"></i>
              </a>
            </div>

            <button
              type="button"
              class="mobile-menu-btn"
              id="drawer-open-btn"
              aria-label="${currentLang === 'ar' ? 'فتح القائمة' : 'Open menu'}"
              aria-expanded="false"
              aria-controls="mobile-nav-drawer"
            >
              <i class="fa-solid fa-bars" aria-hidden="true"></i>
            </button>
          </div>
        </header>

        <dialog class="nav-drawer" id="mobile-nav-drawer" aria-label="${
          currentLang === 'ar' ? 'قائمة التنقل' : 'Navigation menu'
        }">
          <div class="drawer-panel" id="drawer-panel">
            <div>
              <div class="drawer-top">
                <a href="${PAGE_ROOT}index.html" class="brand-logo">
                  <img src="${safeImgUrl(DATA.brand.logo)}" alt="${escapeHtml(brandLabel)}" width="130" height="52">
                </a>
                <button type="button" class="drawer-close" id="drawer-close-btn" aria-label="${
                  currentLang === 'ar' ? 'إغلاق القائمة' : 'Close menu'
                }">
                  <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
              </div>
              <nav class="drawer-links" aria-label="${currentLang === 'ar' ? 'قائمة الموبايل' : 'Mobile navigation'}">
                ${navItems
                  .map(
                    (item) => `
                  <a href="${item.href}" ${item.match.includes(page) ? 'aria-current="page"' : ''}>
                    <span>${escapeHtml(item.label)}</span>
                    <i class="fa-solid fa-chevron-right rtl-flip" aria-hidden="true"></i>
                  </a>`
                  )
                  .join('')}
              </nav>
            </div>
            <div class="drawer-footer">
              <button type="button" class="btn-ghost" data-action="toggle-lang" style="inline-size:100%">
                <i class="fa-solid fa-globe" aria-hidden="true"></i>
                <span>${escapeHtml(t('langToggleLabel'))}</span>
              </button>
              <a href="${PAGE_ROOT}book.html" class="btn-gold" style="inline-size:100%">
                <span>${escapeHtml(t('navBook'))}</span>
                <i class="fa-solid fa-arrow-right rtl-flip" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </dialog>
      `;

      wireHeaderEvents();
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      const address = currentLang === 'ar' ? DATA.brand.addressAr : DATA.brand.addressEn;
      const brandLabel = currentLang === 'ar' ? DATA.brand.nameAr : DATA.brand.nameEn;
      const waGreet =
        currentLang === 'ar'
          ? 'مرحباً هيرو ليموزين، أرغب في الاستفسار عن تأجير سيارة.'
          : 'Hello New Target Hero Limousine, I would like to enquire about renting a car.';

      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="gold-line" aria-hidden="true" style="block-size:1px"></div>
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="${PAGE_ROOT}index.html" class="brand-logo" style="margin-block-end:0.65rem">
                  <img src="${safeImgUrl(DATA.brand.logo)}" alt="${escapeHtml(brandLabel)}" loading="lazy" width="95" height="36">
                </a>
                <p style="font-size:0.78rem;color:var(--text-muted);margin-block-end:0.8rem;line-height:1.6">
                  ${escapeHtml(t('footerDesc'))}
                </p>
                <div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--text-muted)">
                  ${escapeHtml(t('acceptedPayments'))}
                </div>
                <div class="payment-badges">
                  <span class="pay-pill pay-pill--logo"><img src="${safeImgUrl('Img/pay/visa.webp')}" alt="Visa" loading="lazy" decoding="async" width="46" height="24"></span>
                  <span class="pay-pill pay-pill--logo"><img src="${safeImgUrl('Img/pay/mastercard.webp')}" alt="Mastercard" loading="lazy" decoding="async" width="40" height="24"></span>
                  <span class="pay-pill pay-pill--logo"><img src="${safeImgUrl('Img/pay/InstaPay.webp')}" alt="InstaPay" loading="lazy" decoding="async" width="60" height="24"></span>
                  <span class="pay-pill pay-pill--logo"><img src="${safeImgUrl('Img/pay/cash.webp')}" alt="Cash" loading="lazy" decoding="async" width="46" height="24"></span>
                </div>
              </div>

              <div class="footer-col">
                <h3 class="footer-heading">${escapeHtml(t('quickLinks'))}</h3>
                <ul class="footer-links">
                  <li><a href="${PAGE_ROOT}index.html">${escapeHtml(t('navHome'))}</a></li>
                  <li><a href="${PAGE_ROOT}fleet.html">${escapeHtml(t('navFleet'))}</a></li>
                  <li><a href="${PAGE_ROOT}services.html">${escapeHtml(t('navServices'))}</a></li>
                  <li><a href="${PAGE_ROOT}about.html">${escapeHtml(t('navAbout'))}</a></li>
                  <li><a href="${PAGE_ROOT}blog.html">${escapeHtml(t('navBlog'))}</a></li>
                  <li><a href="${PAGE_ROOT}contact.html">${escapeHtml(t('navContact'))}</a></li>
                  <li><a href="${PAGE_ROOT}book.html">${escapeHtml(t('navBook'))}</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h3 class="footer-heading">${escapeHtml(t('contactUs'))}</h3>
                <ul style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.78rem;color:var(--text-muted)">
                  <li style="display:flex;gap:0.6rem;align-items:flex-start">
                    <i class="fa-solid fa-phone" style="color:var(--gold);margin-block-start:0.2rem;font-size:0.75rem"></i>
                    <div dir="ltr" style="display:flex;flex-direction:column;gap:0.18rem">
                      <a href="tel:${DATA.brand.phonePrimaryRaw}" style="color:var(--text-secondary)">${DATA.brand.phonePrimary}</a>
                      <a href="tel:${DATA.brand.phoneSecondaryRaw}" style="color:var(--text-muted)">${DATA.brand.phoneSecondary}</a>
                      <a href="tel:${DATA.brand.phoneThirdRaw}" style="color:var(--text-muted)">${DATA.brand.phoneThird}</a>
                    </div>
                  </li>
                  <li style="display:flex;gap:0.6rem;align-items:flex-start">
                    <i class="fa-solid fa-envelope" style="color:var(--electric-blue);margin-block-start:0.2rem;font-size:0.75rem"></i>
                    <div dir="ltr" style="display:flex;flex-direction:column;gap:0.18rem">
                      <a href="mailto:${DATA.brand.emailPrimary}">${DATA.brand.emailPrimary}</a>
                    </div>
                  </li>
                  <li style="display:flex;gap:0.6rem;align-items:flex-start">
                    <i class="fa-solid fa-location-dot" style="color:var(--gold);margin-block-start:0.2rem;font-size:0.75rem"></i>
                    <span>${escapeHtml(address)}</span>
                  </li>
                </ul>
              </div>

              <div class="footer-col">
                <h3 class="footer-heading">${escapeHtml(t('hoursTitle'))}</h3>
                <div class="hours-box">
                  <div style="display:flex;align-items:center;gap:0.45rem;margin-block-end:0.4rem">
                    <span class="pulse-dot" aria-hidden="true"></span>
                    <span style="color:var(--success);font-size:0.66rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase">
                      ${escapeHtml(t('alwaysOpen'))}
                    </span>
                  </div>
                  <p style="font-size:0.76rem;color:var(--text-muted);line-height:1.55">${t('hoursText')}</p>
                  <p style="color:var(--gold-light);font-size:0.65rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;margin-block-start:0.55rem">
                    ${escapeHtml(currentLang === 'ar' ? DATA.brand.taglineAr : DATA.brand.taglineEn)}
                  </p>
                </div>
              </div>
            </div>

            <div style="padding-block:0.65rem;border-block-start:1px solid var(--border-subtle);font-size:0.71rem;color:var(--text-dim);display:flex;flex-wrap:wrap;gap:0.35rem 0.75rem;align-items:center">
              <strong style="color:var(--electric-blue);text-transform:uppercase;letter-spacing:0.12em">${escapeHtml(
                t('serviceAreasLabel')
              )}</strong>
              <span>${escapeHtml(t('serviceAreasList'))}</span>
            </div>

            <div class="footer-bottom">
              <div>© 2026 ${escapeHtml(brandLabel)} · ${escapeHtml(t('rights'))}</div>
              <div style="display:flex;gap:1.25rem;align-items:center">
                <a href="${buildWhatsAppUrl(waGreet)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style="color:var(--text-muted);font-size:1.1rem">
                  <i class="fa-brands fa-whatsapp"></i>
                </a>
                <a href="contact.html" aria-label="Facebook" style="color:var(--text-muted);font-size:1.05rem">
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a href="contact.html" aria-label="Instagram" style="color:var(--text-muted);font-size:1.1rem">
                  <i class="fa-brands fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </footer>

        <!-- Ultra-Luxury Automotive WhatsApp Concierge (Bottom-Right) -->
        <a
          href="${buildWhatsAppUrl(waGreet)}"
          target="_blank"
          rel="noopener noreferrer"
          class="whatsapp-float"
          aria-label="${currentLang === 'ar' ? 'تواصل مباشر عبر واتساب ٢٤/٧' : 'Chat on WhatsApp 24/7 VIP Concierge'}"
        >
          <span class="wa-sheen" aria-hidden="true"></span>
          <span class="wa-icon-orb" aria-hidden="true">
            <i class="fa-brands fa-whatsapp"></i>
          </span>
          <span class="wa-float-text">
            <span class="wa-float-top">
              <span class="wa-live-dot" aria-hidden="true"></span>
              <span>${currentLang === 'ar' ? 'كونسيرج ٢٤/٧' : 'CONCIERGE · 24/7'}</span>
            </span>
            <span class="wa-float-main">${currentLang === 'ar' ? 'واتساب VIP' : 'WhatsApp VIP'}</span>
          </span>
          <span class="wa-float-arrow" aria-hidden="true">
            <i class="fa-solid fa-chevron-right"></i>
          </span>
        </a>
      `;
    }
  }

  function wireHeaderEvents() {
    const header = document.getElementById('site-header');
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const drawer = document.getElementById('mobile-nav-drawer');
    const openBtn = document.getElementById('drawer-open-btn');
    const closeBtn = document.getElementById('drawer-close-btn');
    const panel = document.getElementById('drawer-panel');

    if (drawer && openBtn && closeBtn && panel) {
      openBtn.addEventListener('click', () => {
        drawer.showModal();
        openBtn.setAttribute('aria-expanded', 'true');
      });
      const closeDrawer = () => {
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      };
      closeBtn.addEventListener('click', closeDrawer);
      drawer.addEventListener('close', () => {
        openBtn.setAttribute('aria-expanded', 'false');
      });
      drawer.addEventListener('click', (e) => {
        if (!panel.contains(e.target)) {
          closeDrawer();
        }
      });
    }

    document.querySelectorAll('[data-action="toggle-lang"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const file = window.location.pathname.split('/').pop() || 'index.html';
        if (PAGE_ROOT) {
          window.location.href = (currentLang === 'en' ? '../ar/' : '../en/') + file;
          return;
        }
        const query = new URLSearchParams(window.location.search);
        query.delete('lang');
        const q = query.toString();
        const folder = currentLang === 'en' ? '../' : 'EN/';
        window.location.href = folder + file + (q ? '?' + q : '');
      });
    });
  }

  // --- Reusable Car Card HTML ---
  function createCarCardHtml(car, extraQuery) {
    const name = currentLang === 'ar' ? car.nameAr : car.nameEn;
    const trim = currentLang === 'ar' ? car.trimAr : car.trimEn;
    const trans = currentLang === 'ar' ? car.transmissionAr : car.transmissionEn;
    const fuel = currentLang === 'ar' ? car.fuelAr : car.fuelEn;

    let badgeClass = 'badge-economy';
    let badgeText = t('badgeEconomy');
    if (car.badge === 'luxury') {
      badgeClass = 'badge-luxury';
      badgeText = t('badgeLuxury');
    } else if (car.badge === 'suv') {
      badgeClass = 'badge-suv';
      badgeText = t('badgeSuv');
    }

    const qSuffix = extraQuery ? `&${extraQuery}` : '';
    const detailHref = `car.html?id=${encodeURIComponent(car.id)}`;
    const bookHref = `book.html?car=${encodeURIComponent(car.id)}${qSuffix}`;

    return `
      <article class="car-card spotlight-card reveal-item">
        <a href="${detailHref}" class="car-media" aria-label="${escapeHtml(name)}">
          <img src="${safeImgUrl(car.cover)}" style="object-position:${car.coverPos || 'center'}" alt="${escapeHtml(name)}" loading="lazy" width="640" height="400">
          <div class="car-badges">
            <span class="badge-category ${badgeClass}">${escapeHtml(badgeText)}</span>
            <span class="badge-year">${car.year}</span>
          </div>
        </a>
        <div class="car-body">
          <div class="car-header">
            <div>
              <h3 class="car-title"><a href="${detailHref}">${escapeHtml(name)}</a></h3>
              <span class="car-trim">${escapeHtml(trim)}</span>
            </div>
            <div class="car-price-block">
              <div class="car-price-label">${escapeHtml(t('startingFrom'))}</div>
              <div class="car-price-val">${escapeHtml(formatPrice(car.dailyEgp))}<span style="font-size:0.68rem;font-weight:400;color:var(--text-muted)">${escapeHtml(
      t('perDay')
    )}</span></div>
            </div>
          </div>

          <div class="car-divider" aria-hidden="true"></div>

          <div class="car-specs">
            <span class="car-spec-item"><i class="fa-solid fa-users" aria-hidden="true"></i> ${car.seats}</span>
            <span class="car-spec-item"><i class="fa-solid fa-bolt" aria-hidden="true"></i> ${escapeHtml(trans)}</span>
            <span class="car-spec-item"><i class="fa-solid fa-gas-pump" aria-hidden="true"></i> ${escapeHtml(fuel)}</span>
          </div>

          <div class="car-actions">
            <a href="${detailHref}" class="btn-card-details">
              <span>${escapeHtml(t('viewDetails'))}</span>
              <i class="fa-solid fa-arrow-right rtl-flip" aria-hidden="true"></i>
            </a>
            <a href="${bookHref}" class="btn-card-book">${escapeHtml(t('bookNow'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  // --- Geolocation Helper ---
  function wireGeolocationButton(btnId, inputId) {
    const btn = document.getElementById(btnId);
    const input = document.getElementById(inputId);
    if (!btn || !input) return;

    btn.onclick = () => {
      const labelEl = btn.querySelector('span');
      const origText = labelEl ? labelEl.textContent : '';
      if (!navigator.geolocation) {
        input.value = currentLang === 'ar' ? 'الشيخ زايد، الجيزة' : 'Sheikh Zayed, Giza';
        return;
      }
      if (labelEl) labelEl.textContent = t('locating');
      btn.disabled = true;

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const resp = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=${currentLang}`
            );
            if (resp.ok) {
              const data = await resp.json();
              const addr = data.address || {};
              const area = addr.suburb || addr.neighbourhood || addr.city_district || addr.city || 'Cairo';
              input.value = `${area}, ${addr.city || 'Cairo'}`;
            } else {
              input.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
            }
          } catch (_) {
            input.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          } finally {
            btn.disabled = false;
            if (labelEl) labelEl.textContent = origText;
          }
        },
        () => {
          input.value = currentLang === 'ar' ? 'الشيخ زايد · مطار سفنكس' : 'Sheikh Zayed · Sphinx Airport';
          btn.disabled = false;
          if (labelEl) labelEl.textContent = origText;
        },
        { timeout: 6000 }
      );
    };
  }

  // --- Default Dates Helper (Flexible daily rental starting from 1 day) ---
  function initDatePair(pickupId, returnId) {
    const pInput = document.getElementById(pickupId);
    const rInput = document.getElementById(returnId);
    if (!pInput || !rInput) return;

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const ret = new Date(tomorrow);
    ret.setDate(tomorrow.getDate() + 1);

    const fmt = (d) => d.toISOString().split('T')[0];
    pInput.min = fmt(today);
    if (!pInput.value) pInput.value = fmt(tomorrow);
    rInput.min = pInput.value;
    if (!rInput.value) rInput.value = fmt(ret);

    pInput.onchange = () => {
      rInput.min = pInput.value;
      if (rInput.value < pInput.value) {
        const nextD = new Date(pInput.value);
        nextD.setDate(nextD.getDate() + 1);
        rInput.value = fmt(nextD);
      }
    };
  }

  // --- Animated Google Reviews Carousel Slider ---
  function initGoogleReviewsCarousel() {
    const scroller = document.getElementById('home-reviews-scroller');
    const dotsMount = document.getElementById('reviews-carousel-dots');
    const prevBtn = document.getElementById('reviews-prev-btn');
    const nextBtn = document.getElementById('reviews-next-btn');
    const pauseBtn = document.getElementById('reviews-pause-btn');
    const googleBadgeMount = document.getElementById('google-header-logo');
    const statusRegion = document.getElementById('reviews-carousel-status');

    if (googleBadgeMount) {
      googleBadgeMount.innerHTML = GOOGLE_G_SVG;
    }

    if (!scroller) return;

    const reviewsSection = document.getElementById('google-reviews');
    if (reviewsSection) reviewsSection.hidden = !DATA.reviews.length;
    if (!DATA.reviews.length) return;

    if (reviewsAutoplayTimer) {
      clearInterval(reviewsAutoplayTimer);
      reviewsAutoplayTimer = null;
    }

    const totalSlides = DATA.reviews.length;
    const isAr = currentLang === 'ar';

    scroller.innerHTML = DATA.reviews
      .map((r, idx) => {
        const name = (isAr ? r.nameAr : r.nameEn) || (isAr ? 'عميل موثق' : 'Verified Client');
        const initials = r.initials || name.slice(0, 2).toUpperCase();
        const dateLabel = (isAr ? r.dateAr : r.dateEn) || (isAr ? 'تقييم موثق على جوجل' : 'Verified Google Review');
        const carLabel = (isAr ? r.carAr : r.carEn) || (isAr ? 'نيو تارجيت هيرو ليموزين' : 'New Target Hero Limousine');
        const text = isAr ? r.textAr : r.textEn;
        const starsCount = Math.min(5, Math.max(1, Number(r.rating) || 5));
        const starsHtml = Array.from({ length: starsCount }, () => '<i class="fa-solid fa-star" aria-hidden="true"></i>').join('');
        const slideLabel = isAr ? `${idx + 1} من ${totalSlides}` : `${idx + 1} of ${totalSlides}`;
        const avatarStyle = r.avatarBg ? ` style="--avatar-bg: ${escapeHtml(r.avatarBg)}"` : '';

        return `
          <li class="review-slide" role="group" aria-roledescription="slide" aria-label="${slideLabel}">
            <article class="review-card spotlight-card">
              <div class="review-card-top">
                <div class="reviewer-row">
                  <div class="reviewer-avatar"${avatarStyle} aria-hidden="true">${escapeHtml(initials)}</div>
                  <div>
                    <div class="reviewer-name">
                      <span>${escapeHtml(name)}</span>
                      <i class="fa-solid fa-circle-check verified-tick" aria-hidden="true"></i>
                    </div>
                    <div class="review-date">${escapeHtml(dateLabel)}</div>
                  </div>
                </div>
                <span class="google-mini-chip" aria-hidden="true">${GOOGLE_G_SVG}</span>
              </div>
              <div class="rating-stars" aria-label="${isAr ? `${starsCount} من 5 نجوم` : `${starsCount} out of 5 stars`}">
                ${starsHtml}
              </div>
              <p class="review-text">“${escapeHtml(text)}”</p>
              <div class="review-car-tag">
                <i class="fa-solid fa-car" aria-hidden="true"></i>
                <span>${escapeHtml(carLabel)}</span>
              </div>
            </article>
          </li>`;
      })
      .join('');

    const slides = Array.from(scroller.querySelectorAll('.review-slide'));
    let activeSlideIdx = 0;
    let settledSlideIdx = 0;
    let userInteracted = false;
    let isUserPaused = false;
    let isHoverPaused = false;
    let scrollRafId = null;
    let settleFallbackTimer = null;

    const MAX_DOTS = 6;
    const dotCount = Math.min(slides.length, MAX_DOTS);

    function getTargetSlideForDot(dotIdx) {
      if (dotCount <= 1 || slides.length <= 1) return 0;
      return Math.round((dotIdx * (slides.length - 1)) / (dotCount - 1));
    }

    function getDotForSlide(slideIdx) {
      if (dotCount <= 1 || slides.length <= 1) return 0;
      return Math.min(
        dotCount - 1,
        Math.max(0, Math.round((slideIdx * (dotCount - 1)) / (slides.length - 1)))
      );
    }

    if (dotsMount) {
      dotsMount.innerHTML = Array.from({ length: dotCount }, (_, i) => {
        const targetSlide = getTargetSlideForDot(i);
        return `
          <button
            type="button"
            class="carousel-dot ${i === 0 ? 'is-active' : ''}"
            data-slide-dot="${targetSlide}"
            ${i === 0 ? 'aria-current="true"' : ''}
            aria-label="${isAr ? `انتقل إلى المجموعة ${i + 1}` : `Go to review group ${i + 1}`}"
          ></button>`;
      }).join('');
    }

    function updateDots(idx) {
      if (idx === activeSlideIdx && dotsMount) return;
      activeSlideIdx = idx;
      if (!dotsMount) return;
      const activeDotIdx = getDotForSlide(idx);
      dotsMount.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        const isCurrent = i === activeDotIdx;
        dot.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    }

    function getNearestSlideIndex() {
      if (!slides.length) return 0;
      const scrollerRect = scroller.getBoundingClientRect();
      const isRtl = getComputedStyle(scroller).direction === 'rtl';
      const anchorEdge = isRtl ? scrollerRect.right : scrollerRect.left;
      let bestIdx = 0;
      let bestDist = Infinity;

      slides.forEach((slide, idx) => {
        const rect = slide.getBoundingClientRect();
        const edge = isRtl ? rect.right : rect.left;
        const dist = Math.abs(edge - anchorEdge);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function handleScrollSettled() {
      const idx = getNearestSlideIndex();
      updateDots(idx);
      if (userInteracted && idx !== settledSlideIdx) {
        settledSlideIdx = idx;
        if (statusRegion) {
          statusRegion.textContent = isAr
            ? `التقييم ${idx + 1} من ${slides.length}`
            : `Review ${idx + 1} of ${slides.length}`;
        }
      }
    }

    function scrollToSlide(targetIdx, isUserAction = true) {
      if (!slides.length) return;
      if (isUserAction) userInteracted = true;
      const wrapped = ((targetIdx % slides.length) + slides.length) % slides.length;
      const targetEl = slides[wrapped];
      if (!targetEl) return;

      const scrollerRect = scroller.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const isRtl = getComputedStyle(scroller).direction === 'rtl';
      const deltaX = isRtl
        ? targetRect.right - scrollerRect.right
        : targetRect.left - scrollerRect.left;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scroller.scrollBy({
        left: deltaX,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
      updateDots(wrapped);
    }

    function stepSlide(delta, isUserAction = true) {
      const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const currentAbs = Math.abs(scroller.scrollLeft);
      if (delta > 0 && currentAbs >= maxScroll - 24) {
        scrollToSlide(0, isUserAction);
      } else {
        scrollToSlide(activeSlideIdx + delta, isUserAction);
      }
    }

    const supportsScrollEnd = 'onscrollend' in window;
    scroller.addEventListener(
      'scroll',
      () => {
        if (!scrollRafId) {
          scrollRafId = window.requestAnimationFrame(() => {
            scrollRafId = null;
            updateDots(getNearestSlideIndex());
          });
        }
        if (!supportsScrollEnd) {
          clearTimeout(settleFallbackTimer);
          settleFallbackTimer = setTimeout(handleScrollSettled, 120);
        }
      },
      { passive: true }
    );

    if (supportsScrollEnd) {
      scroller.addEventListener('scrollend', handleScrollSettled, { passive: true });
    }

    scroller.addEventListener('pointerdown', () => {
      userInteracted = true;
    }, { passive: true });

    if (dotsMount) {
      dotsMount.querySelectorAll('[data-slide-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          scrollToSlide(Number(dot.getAttribute('data-slide-dot')), true);
        });
      });
    }

    if (prevBtn) prevBtn.onclick = () => stepSlide(-1, true);
    if (nextBtn) nextBtn.onclick = () => stepSlide(1, true);

    function syncPauseBtnUI() {
      if (!pauseBtn) return;
      if (isUserPaused) {
        pauseBtn.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i>';
        pauseBtn.setAttribute('aria-label', isAr ? 'تشغيل التحريك التلقائي' : 'Play reviews slider');
        pauseBtn.title = isAr ? 'تشغيل' : 'Play';
      } else {
        pauseBtn.innerHTML = '<i class="fa-solid fa-pause" aria-hidden="true"></i>';
        pauseBtn.setAttribute('aria-label', isAr ? 'إيقاف التحريك التلقائي' : 'Pause reviews slider');
        pauseBtn.title = isAr ? 'إيقاف مؤقت' : 'Pause';
      }
    }

    if (pauseBtn) {
      syncPauseBtnUI();
      pauseBtn.onclick = () => {
        isUserPaused = !isUserPaused;
        syncPauseBtnUI();
      };
    }

    const wrap = scroller.closest('.reviews-carousel-wrap') || scroller;
    wrap.onpointerenter = () => {
      isHoverPaused = true;
    };
    wrap.onpointerleave = () => {
      isHoverPaused = false;
    };
    wrap.onfocusin = () => {
      isHoverPaused = true;
    };
    wrap.onfocusout = () => {
      isHoverPaused = false;
    };

    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      reviewsAutoplayTimer = setInterval(() => {
        if (!isUserPaused && !isHoverPaused && !document.hidden) {
          stepSlide(1, false);
        }
      }, 3600);
    }
  }

  // --- Home Page Initializer ---
  let homeActiveTab = 'all';
  let splashStarted = false;

  function initHomePage() {
    // Splash screen duration: always stays 5 full seconds (5,000 ms) on page load/refresh
    const SPLASH_DURATION_MS = 5000;
    const splash = document.getElementById('splash-screen');
    if (splash && !splashStarted) {
      splashStarted = true;
      splash.classList.remove('is-hidden');
      document.body.classList.add('splash-active');
      setTimeout(() => {
        splash.classList.add('is-hidden');
        document.body.classList.remove('splash-active');
      }, SPLASH_DURATION_MS);
    }

    const hiddenCat = document.getElementById('search-category-input');
    document.querySelectorAll('[data-search-cat]').forEach((pill) => {
      pill.onclick = () => {
        document.querySelectorAll('[data-search-cat]').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        if (hiddenCat) hiddenCat.value = pill.getAttribute('data-search-cat');
      };
    });

    initDatePair('home-pickup-date', 'home-return-date');
    wireGeolocationButton('home-locate-btn', 'home-pickup-location');

    const homeFleetGrid = document.getElementById('home-fleet-grid');
    if (homeFleetGrid) {
      const renderHomeFleet = () => {
        let list = DATA.cars;
        if (homeActiveTab === 'all') {
          list = DATA.cars.filter((c) => c.featured).slice(0, 6);
        } else {
          list = DATA.cars.filter((c) => c.tags.includes(homeActiveTab)).slice(0, 6);
        }
        homeFleetGrid.innerHTML = list.map((c) => createCarCardHtml(c)).join('');
        initLuxuryMotionEffects();
      };

      document.querySelectorAll('[data-home-tab]').forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-home-tab') === homeActiveTab);
        tab.onclick = () => {
          homeActiveTab = tab.getAttribute('data-home-tab');
          document.querySelectorAll('[data-home-tab]').forEach((b) =>
            b.classList.toggle('is-active', b.getAttribute('data-home-tab') === homeActiveTab)
          );
          renderHomeFleet();
        };
      });

      renderHomeFleet();
    }

    renderServicesBlocks('home-service-photos', 'home-services-grid', false);
    renderFaqList('home-faq-list');
    initGoogleReviewsCarousel();
  }

  function renderServicesBlocks(photosMountId, cardsMountId, showBullets) {
    const photosEl = document.getElementById(photosMountId);
    if (photosEl) {
      photosEl.innerHTML = DATA.servicePhotos
        .map((sp) => {
          const title = currentLang === 'ar' ? sp.titleAr : sp.titleEn;
          const sub = currentLang === 'ar' ? sp.subAr : sp.subEn;
          return `
            <a href="book.html" class="service-photo-card reveal-item">
              <img src="${safeImgUrl(sp.img)}" alt="${escapeHtml(title)}" loading="lazy" width="750" height="500">
              <div class="service-photo-overlay">
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(sub)}</p>
              </div>
            </a>
          `;
        })
        .join('');
    }

    const cardsEl = document.getElementById(cardsMountId);
    if (cardsEl) {
      cardsEl.innerHTML = DATA.services
        .map((srv) => {
          const title = currentLang === 'ar' ? srv.titleAr : srv.titleEn;
          const desc = currentLang === 'ar' ? srv.descAr : srv.descEn;
          const bullets = currentLang === 'ar' ? srv.bulletsAr : srv.bulletsEn;
          return `
            <article class="service-card spotlight-card reveal-item">
              <div class="service-icon-box" aria-hidden="true">
                <i class="${srv.icon}"></i>
              </div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(desc)}</p>
              ${
                showBullets
                  ? `<ul class="service-bullets">${bullets
                      .map((b) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${escapeHtml(b)}</span></li>`)
                      .join('')}</ul>`
                  : ''
              }
            </article>
          `;
        })
        .join('');
    }
  }

  function renderFaqList(mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    mount.innerHTML = DATA.faqs
      .map((item, idx) => {
        const q = currentLang === 'ar' ? item.qAr : item.qEn;
        const a = currentLang === 'ar' ? item.aAr : item.aEn;
        const isOpen = idx === 0;
        return `
          <div class="faq-item reveal-item ${isOpen ? 'is-open' : ''}">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              aria-controls="faq-panel-${idx}"
            >
              <span class="faq-q-wrap">
                <span class="faq-num">${item.num}</span>
                <span class="faq-q-text">${escapeHtml(q)}</span>
              </span>
              <span class="faq-icon" aria-hidden="true"><i class="fa-solid fa-plus"></i></span>
            </button>
            <div class="faq-panel" id="faq-panel-${idx}" ${isOpen ? '' : 'hidden'}>
              ${escapeHtml(a)}
            </div>
          </div>
        `;
      })
      .join('');

    mount.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.faq-item');
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        parent.classList.toggle('is-open', !open);
        if (panel) panel.hidden = open;
      });
    });
  }

  // --- Fleet Page Initializer ---
  let fleetCategory = 'all';
  let fleetSort = 'newest';
  let fleetQuery = '';

  function initFleetPage() {
    const grid = document.getElementById('fleet-catalog-grid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('category') && ['all', 'luxury', 'suv', 'economy'].includes(params.get('category'))) {
      fleetCategory = params.get('category');
    }
    if (params.get('q')) {
      fleetQuery = params.get('q');
    }

    const carryParams = new URLSearchParams();
    ['location', 'pickup', 'return'].forEach((k) => {
      if (params.get(k)) carryParams.set(k, params.get(k));
    });
    const extraQuery = carryParams.toString();

    const searchInput = document.getElementById('fleet-search-input');
    const sortSelect = document.getElementById('fleet-sort-select');
    const countLabel = document.getElementById('fleet-count-label');

    if (searchInput) {
      searchInput.value = fleetQuery;
      searchInput.oninput = (e) => {
        fleetQuery = e.target.value.trim();
        updateCatalog();
      };
    }

    if (sortSelect) {
      sortSelect.value = fleetSort;
      sortSelect.onchange = (e) => {
        fleetSort = e.target.value;
        updateCatalog();
      };
    }

    function updateCatalog() {
      let items = DATA.cars.slice();
      if (fleetCategory !== 'all') {
        items = items.filter((c) => c.tags.includes(fleetCategory));
      }
      if (fleetQuery) {
        const q = fleetQuery.toLowerCase();
        items = items.filter(
          (c) =>
            c.nameEn.toLowerCase().includes(q) ||
            c.nameAr.includes(q) ||
            c.trimEn.toLowerCase().includes(q) ||
            c.trimAr.includes(q)
        );
      }

      if (fleetSort === 'low-high') {
        items.sort((a, b) => a.dailyEgp - b.dailyEgp);
      } else if (fleetSort === 'high-low') {
        items.sort((a, b) => b.dailyEgp - a.dailyEgp);
      } else {
        items.sort((a, b) => b.year - a.year || b.dailyEgp - a.dailyEgp);
      }

      if (countLabel) {
        countLabel.textContent =
          currentLang === 'ar' ? `عرض ${items.length} سيارة متاحة` : `Showing ${items.length} available vehicles`;
      }

      if (items.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;padding:3rem;text-align:center;color:var(--text-muted);border:1px solid var(--border-default);border-radius:var(--radius-md)">${
          currentLang === 'ar' ? 'لا توجد سيارات مطابقة للبحث الحالي.' : 'No vehicles match your current filter.'
        }</div>`;
      } else {
        grid.innerHTML = items.map((c) => createCarCardHtml(c, extraQuery)).join('');
        initLuxuryMotionEffects();
      }
    }

    document.querySelectorAll('[data-fleet-tab]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-fleet-tab') === fleetCategory);
      tab.onclick = () => {
        fleetCategory = tab.getAttribute('data-fleet-tab');
        document.querySelectorAll('[data-fleet-tab]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-fleet-tab') === fleetCategory)
        );
        updateCatalog();
      };
    });

    updateCatalog();
  }

  // --- Car Detail Page Initializer ---
  function initCarDetailPage() {
    const mount = document.getElementById('car-detail-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const carId = params.get('id');
    const car = DATA.cars.find((c) => c.id === carId) || DATA.cars[0];

    const name = currentLang === 'ar' ? car.nameAr : car.nameEn;
    const trim = currentLang === 'ar' ? car.trimAr : car.trimEn;
    const desc = currentLang === 'ar' ? car.descAr : car.descEn;
    const trans = currentLang === 'ar' ? car.transmissionAr : car.transmissionEn;
    const fuel = currentLang === 'ar' ? car.fuelAr : car.fuelEn;

    document.title = `${name} | ${currentLang === 'ar' ? DATA.brand.nameAr : DATA.brand.nameEn}`;

    let badgeClass = 'badge-economy';
    let badgeText = t('badgeEconomy');
    if (car.badge === 'luxury') {
      badgeClass = 'badge-luxury';
      badgeText = t('badgeLuxury');
    } else if (car.badge === 'suv') {
      badgeClass = 'badge-suv';
      badgeText = t('badgeSuv');
    }

    const includedList =
      currentLang === 'ar'
        ? [
            'تأمين شامل بالكامل',
            'متاح بسائق أو بدون سائق',
            'توصيل لمطار القاهرة والمنزل',
            'دعم فني وطوارئ ٢٤/٧',
            'تكييف هواء قوي ومفحوص',
            'سيارة بديلة عند الصيانة الدورية',
            'اتصال بلوتوث وشاشات ذكية'
          ]
        : [
            'Comprehensive insurance included',
            'Self-drive or professional chauffeur',
            'Cairo Airport & doorstep delivery',
            '24/7 roadside & WhatsApp support',
            'Sanitized cabin & ice-cold A/C',
            'Replacement vehicle guarantee',
            'Smart audio & Bluetooth connectivity'
          ];

    const waMsg =
      currentLang === 'ar'
        ? `مرحباً هيرو ليموزين، أرغب في حجز سيارة ${car.nameAr} (سعر اليوم: ${car.dailyEgp} ج.م / الشهر: ${car.monthlyEgp} ج.م).`
        : `Hello New Target Hero Limousine, I would like to book the ${car.nameEn} (Daily: EGP ${car.dailyEgp} / Monthly: EGP ${car.monthlyEgp}).`;

    const similar = DATA.cars.filter((c) => c.id !== car.id && c.badge === car.badge).slice(0, 3);
    const fallbackSimilar = similar.length >= 3 ? similar : DATA.cars.filter((c) => c.id !== car.id).slice(0, 3);

    mount.innerHTML = `
      ${
        car.hero
          ? `<section class="page-hero page-hero--photo car-photo" style="--hero-img:url('${new URL(safeImgUrl(car.hero), document.baseURI).href}')">`
          : `<section class="page-hero car-hero">
        <div class="car-hero-media" aria-hidden="true">
          <img src="${safeImgUrl(car.cover)}" style="object-position:${car.coverPos || 'center'}" alt="" fetchpriority="high">
        </div>`
      }
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">${escapeHtml(t('navHome'))}</a>
            <span>›</span>
            <a href="fleet.html">${escapeHtml(t('navFleet'))}</a>
            <span>›</span>
            <span style="color:var(--gold-light)">${escapeHtml(name)}</span>
          </nav>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;margin-block-end:0.65rem">
            <span class="badge-category ${badgeClass}">${escapeHtml(badgeText)}</span>
            <span class="badge-year">${car.year}</span>
          </div>
          <h1>${escapeHtml(name)}</h1>
          <p>${escapeHtml(trim)}</p>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="car-detail-layout">
            <div>
              <div class="car-slider" id="car-slider">
                <div class="car-slider-track" id="car-slider-track">
                  ${car.gallery
                    .map(
                      (img, i) => `
                    <button type="button" class="car-slide" data-lightbox-idx="${i}" aria-label="Zoom photo ${i + 1}">
                      <img src="${safeImgUrl(img)}" alt="${escapeHtml(name)} ${i + 1}" width="960" height="720" ${i ? 'loading="lazy"' : ''}>
                    </button>`
                    )
                    .join('')}
                </div>
                <button type="button" class="car-slider-arrow is-prev" id="slide-prev" aria-label="Previous photo"><span aria-hidden="true">‹</span></button>
                <button type="button" class="car-slider-arrow is-next" id="slide-next" aria-label="Next photo"><span aria-hidden="true">›</span></button>
                <span class="car-slider-count" id="slide-count">1 / ${car.gallery.length}</span>
              </div>

              <div class="detail-thumbs" role="group" aria-label="Vehicle photo thumbnails">
                ${car.gallery
                  .map(
                    (img, i) => `
                  <button type="button" class="detail-thumb-btn ${i === 0 ? 'is-active' : ''}" data-thumb-idx="${i}" aria-label="Photo ${
                      i + 1
                    }">
                    <img src="${safeImgUrl(img)}" alt="${escapeHtml(name)} ${i + 1}" width="160" height="110">
                  </button>`
                  )
                  .join('')}
              </div>

              <div class="specs-boxes">
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('seatsLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-users"></i> ${car.seats} ${escapeHtml(t('passengers'))}</div>
                </div>
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('transLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-gears"></i> ${escapeHtml(trans)}</div>
                </div>
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('fuelLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-gas-pump"></i> ${escapeHtml(fuel)}</div>
                </div>
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('doorsLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-car-side"></i> ${car.doors}</div>
                </div>
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('acLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-snowflake"></i> ${escapeHtml(t('yesAc'))}</div>
                </div>
                <div class="spec-tile">
                  <div class="spec-tile-label">${escapeHtml(t('insLabel'))}</div>
                  <div class="spec-tile-val"><i class="fa-solid fa-shield-halved"></i> ${escapeHtml(t('fullIns'))}</div>
                </div>
              </div>

              <div style="margin-block-end:2rem">
                <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-block-end:0.75rem">${escapeHtml(
                  t('aboutCar')
                )}</h2>
                <p style="color:var(--text-secondary);line-height:1.8">${escapeHtml(desc)}</p>
              </div>

              <div>
                <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-block-end:1rem">${escapeHtml(
                  t('whatsIncluded')
                )}</h2>
                <div class="included-grid">
                  ${includedList
                    .map(
                      (inc) => `
                    <div class="included-item">
                      <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
                      <span>${escapeHtml(inc)}</span>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <aside class="booking-sidebar-card">
              <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-block-end:0.25rem">${escapeHtml(
                t('bookThisCar')
              )}</h2>
              <p style="font-size:0.82rem;color:var(--text-muted)">${escapeHtml(t('confirmNextStep'))}</p>

              <div class="plan-calc-box" id="car-plan-calc">
                <div class="plan-toggle" role="tablist" aria-label="${currentLang === 'ar' ? 'نظام الإيجار' : 'Rental Plan'}">
                  <button type="button" class="plan-tab is-active" role="tab" aria-selected="true" data-plan-mode="daily">
                    ${currentLang === 'ar' ? 'يومي' : 'Daily'}
                  </button>
                  <button type="button" class="plan-tab" role="tab" aria-selected="false" data-plan-mode="monthly">
                    ${currentLang === 'ar' ? 'شهري' : 'Monthly'}
                  </button>
                </div>

                <div class="plan-stepper-row">
                  <span class="plan-stepper-label" id="plan-unit-label">
                    ${currentLang === 'ar' ? 'عدد الأيام' : 'Number of Days'}
                  </span>
                  <div class="duration-stepper">
                    <button type="button" class="stepper-btn" id="plan-qty-dec" aria-label="${currentLang === 'ar' ? 'تقليل' : 'Decrease'}">−</button>
                    <input type="number" class="stepper-input" id="plan-qty-input" value="1" min="1" max="365" inputmode="numeric" aria-label="${currentLang === 'ar' ? 'المدة' : 'Duration'}">
                    <button type="button" class="stepper-btn" id="plan-qty-inc" aria-label="${currentLang === 'ar' ? 'زيادة' : 'Increase'}">+</button>
                  </div>
                </div>

                <div class="plan-summary-box">
                  <div class="plan-summary-line">
                    <span id="plan-rate-label">${escapeHtml(t('dailyRate'))}</span>
                    <strong id="plan-rate-value">${escapeHtml(formatPrice(car.dailyEgp))}</strong>
                  </div>
                  <div class="plan-summary-total">
                    <span id="plan-total-label">${currentLang === 'ar' ? 'الإجمالي التقديري' : 'Estimated Total'}</span>
                    <strong id="plan-total-value">${escapeHtml(formatPrice(car.dailyEgp))}</strong>
                  </div>
                  <div class="plan-hint" id="plan-hint-text">
                    ${currentLang === 'ar' ? 'اختر عدد الأيام التي تريدها بحرية' : 'Choose any number of days freely'}
                  </div>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:0.75rem">
                <a href="book.html?car=${encodeURIComponent(car.id)}&amp;plan=daily&amp;days=1" id="plan-book-link" class="btn-gold" style="inline-size:100%">
                  <span>${escapeHtml(t('requestQuote'))}</span>
                  <i class="fa-solid fa-arrow-right rtl-flip" aria-hidden="true"></i>
                </a>
                <a href="${buildWhatsAppUrl(waMsg)}" id="plan-wa-link" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" style="inline-size:100%">
                  <i class="fa-brands fa-whatsapp" style="font-size:1.15rem" aria-hidden="true"></i>
                  <span>${escapeHtml(t('enquireWa'))}</span>
                </a>
              </div>

              <div class="policy-card">
                <div style="display:flex;align-items:center;gap:0.5rem;color:var(--text-heading);font-weight:600">
                  <i class="fa-solid fa-gauge-high" style="color:var(--gold)"></i>
                  <span>${currentLang === 'ar' ? 'سياسة الكيلومترات والإلغاء' : 'Mileage & Cancellation Policy'}</span>
                </div>
                <p>${
                  currentLang === 'ar'
                    ? 'إلغاء مجاني حتى ٢٤ ساعة قبل موعد الاستلام · توصيل سريع للمطار والفنادق.'
                    : 'Free cancellation up to 24 hours before pickup · Fast Cairo Airport & hotel delivery.'
                }</p>
              </div>
            </aside>
          </div>

          

          <section style="margin-block-start:3.75rem">
            <h2 style="font-family:var(--font-display);font-size:1.75rem;margin-block-end:1.5rem">${escapeHtml(
              t('similarHeading')
            )}</h2>
            <div class="fleet-grid">
              ${fallbackSimilar.map((c) => createCarCardHtml(c)).join('')}
            </div>
          </section>
        </div>
      </section>

      <dialog class="lightbox-dialog" id="car-lightbox" aria-label="Photo viewer">
        <div class="lightbox-inner">
          <div class="lightbox-toolbar">
            <span id="lightbox-counter" style="font-family:var(--font-mono);font-size:0.82rem;color:var(--gold-light)">1 / ${
              car.gallery.length
            }</span>
            <div style="display:flex;gap:0.5rem">
              <button type="button" class="drawer-close" id="lb-prev" aria-label="Previous photo"><i class="fa-solid fa-chevron-left rtl-flip"></i></button>
              <button type="button" class="drawer-close" id="lb-next" aria-label="Next photo"><i class="fa-solid fa-chevron-right rtl-flip"></i></button>
              <button type="button" class="drawer-close" id="lb-close" aria-label="Close viewer"><i class="fa-solid fa-xmark"></i></button>
            </div>
          </div>
          <img id="lightbox-img" src="${safeImgUrl(car.gallery[0])}" alt="${escapeHtml(name)}">
        </div>
      </dialog>
    `;

    let activeIdx = 0;
    const track = document.getElementById('car-slider-track');
    const slideCount = document.getElementById('slide-count');
    const lbDialog = document.getElementById('car-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCounter = document.getElementById('lightbox-counter');

    function markPhoto(idx) {
      activeIdx = idx;
      const counter = `${idx + 1} / ${car.gallery.length}`;
      if (lbImg) lbImg.src = safeImgUrl(car.gallery[idx]);
      if (lbCounter) lbCounter.textContent = counter;
      if (slideCount) slideCount.textContent = counter;
      mount.querySelectorAll('[data-thumb-idx]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.getAttribute('data-thumb-idx')) === idx);
      });
    }

    function setPhoto(idx) {
      const i = (idx + car.gallery.length) % car.gallery.length;
      markPhoto(i);
      const slide = track && track.children[i];
      // الفرق بين الموضعين يعمل مع اليمين واليسار
      if (slide) track.scrollBy({ left: slide.getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: 'smooth' });
    }

    let scrollTimer;
    if (track) {
      track.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const i = Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
          markPhoto(Math.min(i, car.gallery.length - 1));
        }, 120);
      }, { passive: true });
    }
    const slidePrev = document.getElementById('slide-prev');
    const slideNext = document.getElementById('slide-next');
    if (slidePrev) slidePrev.addEventListener('click', () => setPhoto(activeIdx - 1));
    if (slideNext) slideNext.addEventListener('click', () => setPhoto(activeIdx + 1));

    mount.querySelectorAll('[data-thumb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => setPhoto(Number(btn.getAttribute('data-thumb-idx'))));
    });

    const openLb = (idx) => {
      setPhoto(idx);
      if (lbDialog) lbDialog.showModal();
    };

    mount.querySelectorAll('[data-lightbox-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openLb(Number(btn.getAttribute('data-lightbox-idx'))));
    });

    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    const closeBtn = document.getElementById('lb-close');
    if (prevBtn) prevBtn.addEventListener('click', () => setPhoto(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setPhoto(activeIdx + 1));
    if (closeBtn && lbDialog) closeBtn.addEventListener('click', () => lbDialog.close());

    // Interactive Daily / Monthly Rental Calculator (Flexible: starts from 1 day or 1 month)
    let planMode = 'daily';
    let planQty = 1;
    const planTabs = mount.querySelectorAll('[data-plan-mode]');
    const qtyInput = document.getElementById('plan-qty-input');
    const decBtn = document.getElementById('plan-qty-dec');
    const incBtn = document.getElementById('plan-qty-inc');
    const unitLabel = document.getElementById('plan-unit-label');
    const rateLabel = document.getElementById('plan-rate-label');
    const rateVal = document.getElementById('plan-rate-value');
    const totalVal = document.getElementById('plan-total-value');
    const hintText = document.getElementById('plan-hint-text');
    const bookLink = document.getElementById('plan-book-link');
    const waLink = document.getElementById('plan-wa-link');

    function syncPlanCalc() {
      const isMonthly = planMode === 'monthly';
      const min = 1;
      const max = isMonthly ? 12 : 365;
      planQty = Math.min(max, Math.max(min, Number(planQty) || min));

      if (qtyInput) {
        qtyInput.min = String(min);
        qtyInput.max = String(max);
        qtyInput.value = String(planQty);
      }

      planTabs.forEach((tab) => {
        const active = tab.getAttribute('data-plan-mode') === planMode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const unitPrice = isMonthly ? car.monthlyEgp : car.dailyEgp;
      const total = unitPrice * planQty;

      if (unitLabel) {
        unitLabel.textContent = isMonthly
          ? currentLang === 'ar' ? 'عدد الأشهر' : 'Number of Months'
          : currentLang === 'ar' ? 'عدد الأيام' : 'Number of Days';
      }
      if (rateLabel) rateLabel.textContent = isMonthly ? t('monthlyRate') : t('dailyRate');
      if (rateVal) rateVal.textContent = `${formatPrice(unitPrice)}${isMonthly ? t('perMonth') : t('perDay')}`;
      if (totalVal) totalVal.textContent = formatPrice(total);
      if (hintText) {
        hintText.textContent = isMonthly
          ? currentLang === 'ar'
            ? `باقة شهرية مخفضة (${planQty} ${planQty === 1 ? 'شهر' : 'أشهر'})`
            : `Discounted monthly package (${planQty} ${planQty === 1 ? 'month' : 'months'})`
          : currentLang === 'ar'
            ? `${planQty} ${planQty === 1 ? 'يوم' : 'أيام'} × ${formatNumber(car.dailyEgp)} ج.م`
            : `${planQty} ${planQty === 1 ? 'day' : 'days'} × EGP ${formatNumber(car.dailyEgp)}`;
      }

      if (bookLink) {
        bookLink.href = isMonthly
          ? `book.html?car=${encodeURIComponent(car.id)}&plan=monthly&months=${planQty}`
          : `book.html?car=${encodeURIComponent(car.id)}&plan=daily&days=${planQty}`;
      }

      if (waLink) {
        const customWa =
          currentLang === 'ar'
            ? `مرحباً هيرو ليموزين، أرغب في حجز ${name}\nالنظام: ${isMonthly ? 'شهري' : 'يومي'}\nالمدة: ${planQty} ${
                isMonthly ? 'شهر' : 'يوم'
              }\nالإجمالي التقديري: ${formatPrice(total)}`
            : `Hello New Target Hero Limousine, I would like to book ${name}\nPlan: ${
                isMonthly ? 'Monthly' : 'Daily'
              }\nDuration: ${planQty} ${isMonthly ? 'month(s)' : 'day(s)'}\nEstimated Total: ${formatPrice(total)}`;
        waLink.href = buildWhatsAppUrl(customWa);
      }
    }

    planTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextMode = tab.getAttribute('data-plan-mode');
        if (nextMode !== planMode) {
          planMode = nextMode;
          planQty = 1;
          syncPlanCalc();
        }
      });
    });

    if (decBtn) decBtn.addEventListener('click', () => { planQty -= 1; syncPlanCalc(); });
    if (incBtn) incBtn.addEventListener('click', () => { planQty += 1; syncPlanCalc(); });
    if (qtyInput) {
      qtyInput.addEventListener('input', () => {
        planQty = parseInt(qtyInput.value, 10);
        if (!Number.isNaN(planQty) && planQty >= 1) syncPlanCalc();
      });
      qtyInput.addEventListener('blur', syncPlanCalc);
    }

    syncPlanCalc();
  }

  // --- Services Page Initializer (Services + Two 4-Step Hero Booking Workflows) ---
  function initServicesPage() {
    if (!document.getElementById('services-page-grid')) return;
    renderServicesBlocks('services-page-photos', 'services-page-grid', true);

    const renderStepCards = (steps, mountId) => {
      const el = document.getElementById(mountId);
      if (!el || !steps) return;
      el.innerHTML = steps
        .map((st) => {
          const title = currentLang === 'ar' ? st.titleAr : st.titleEn;
          const desc = currentLang === 'ar' ? st.descAr : st.descEn;
          return `
            <article class="timeline-card spotlight-card reveal-item">
              <div class="timeline-year">${st.num}.</div>
              <h3 style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;margin-block-end:0.45rem;color:var(--text-heading)">
                ${escapeHtml(title)}
              </h3>
              <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.65">${escapeHtml(desc)}</p>
            </article>
          `;
        })
        .join('');
    };

    if (DATA.bookingSteps) {
      renderStepCards(DATA.bookingSteps.selfDrive, 'self-drive-steps-grid');
      renderStepCards(DATA.bookingSteps.limousine, 'limousine-steps-grid');
    }
  }

  // --- Blog Page Initializer ---
  function initBlogPage() {
    const featMount = document.getElementById('blog-featured-mount');
    const gridMount = document.getElementById('blog-grid-mount');
    if (!featMount || !gridMount) return;

    const featured = DATA.blogs.find((b) => b.featured) || DATA.blogs[0];
    const others = DATA.blogs.filter((b) => b.id !== featured.id);

    const fTitle = currentLang === 'ar' ? featured.titleAr : featured.titleEn;
    const fExc = currentLang === 'ar' ? featured.excerptAr : featured.excerptEn;
    const fCat = currentLang === 'ar' ? featured.categoryAr : featured.categoryEn;

    const blogDir = currentLang === 'ar' ? 'blog/ar' : '../blog/en';

    const featAction = `<a href="${blogDir}/${featured.id}.html" class="btn-gold-outline">
              <span>${escapeHtml(t('readArticle'))}</span>
              <i class="fa-solid fa-arrow-right rtl-flip" aria-hidden="true"></i>
            </a>`;

    featMount.innerHTML = `
      <article class="blog-featured reveal-item">
        <img class="blog-featured-img" src="${safeImgUrl(featured.img)}" alt="${escapeHtml(fTitle)}" fetchpriority="high" width="800" height="500">
        <div class="blog-featured-body">
          <div class="blog-meta">
            <span>${escapeHtml(fCat)}</span>
            <span>·</span>
            <span>${featured.readMin} ${escapeHtml(t('minRead'))}</span>
          </div>
          <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,2.6vw,2.1rem);line-height:1.25;color:var(--text-heading)">
            ${escapeHtml(fTitle)}
          </h2>
          <p style="color:var(--text-secondary);line-height:1.7">${escapeHtml(fExc)}</p>
          <div>
            ${featAction}
          </div>
        </div>
      </article>
    `;

    gridMount.innerHTML = others
      .map((post) => {
        const title = currentLang === 'ar' ? post.titleAr : post.titleEn;
        const exc = currentLang === 'ar' ? post.excerptAr : post.excerptEn;
        const cat = currentLang === 'ar' ? post.categoryAr : post.categoryEn;
        const cardAction = `<a href="${blogDir}/${post.id}.html" class="link-arrow" style="margin-block-start:0.5rem">
                <span>${escapeHtml(t('readArticle'))}</span>
                <i class="fa-solid fa-arrow-right rtl-flip" aria-hidden="true"></i>
              </a>`;
        return `
          <article class="blog-card spotlight-card reveal-item">
            <img class="blog-card-img" src="${safeImgUrl(post.img)}" alt="${escapeHtml(title)}" loading="lazy" width="600" height="375">
            <div class="blog-card-body">
              <div class="blog-meta">
                <span>${escapeHtml(cat)}</span>
                <span>·</span>
                <span>${post.readMin} ${escapeHtml(t('minRead'))}</span>
              </div>
              <h2 style="font-family:var(--font-display);font-size:1.12rem;line-height:1.35;color:var(--text-heading)">
                ${escapeHtml(title)}
              </h2>
              <p style="font-size:0.88rem;color:var(--text-muted);line-height:1.65;flex:1">${escapeHtml(exc)}</p>
              ${cardAction}
            </div>
          </article>
        `;
      })
      .join('');

    const dialog = document.getElementById('article-reader-dialog');
    const dialogContent = document.getElementById('article-reader-content');
    const dialogClose = document.getElementById('article-reader-close');

    document.querySelectorAll('[data-open-article]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = DATA.blogs.find((b) => b.id === btn.getAttribute('data-open-article'));
        if (!post || !dialog || !dialogContent) return;
        const title = currentLang === 'ar' ? post.titleAr : post.titleEn;
        const body = currentLang === 'ar' ? post.bodyAr : post.bodyEn;
        const cat = currentLang === 'ar' ? post.categoryAr : post.categoryEn;
        dialogContent.innerHTML = `
          <div class="blog-meta" style="margin-block-end:0.65rem">${escapeHtml(cat)} · ${post.readMin} ${escapeHtml(
          t('minRead')
        )}</div>
          <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-block-end:1.15rem;color:var(--text-heading)">${escapeHtml(
            title
          )}</h2>
          <img src="${safeImgUrl(post.img)}" alt="${escapeHtml(
          title
        )}" style="border-radius:var(--radius-md);margin-block-end:1.35rem;aspect-ratio:16/9;inline-size:100%;object-fit:cover">
          <div style="color:var(--text-secondary);line-height:1.85;display:flex;flex-direction:column;gap:0.9rem">${body}</div>
          <div style="margin-block-start:1.75rem;padding-block-start:1.25rem;border-block-start:1px solid var(--border-default);display:flex;flex-wrap:wrap;gap:0.75rem">
            <a href="book.html" class="btn-gold">${escapeHtml(t('navBook'))}</a>
            <a href="fleet.html" class="btn-ghost">${escapeHtml(t('heroCtaSecondary'))}</a>
          </div>
        `;
        dialog.showModal();
      });
    });

    if (dialog && dialogClose) {
      dialogClose.onclick = () => dialog.close();
      dialog.onclick = (e) => {
        if (e.target === dialog) dialog.close();
      };
    }
  }

  // --- Form Validation Helper ---
  function attachAccessibleValidation(form) {
    const controls = Array.from(form.querySelectorAll('input[required], select[required], textarea[required]'));
    controls.forEach((ctrl) => {
      ctrl.addEventListener('blur', () => {
        if (ctrl.value !== '') {
          const invalid = !ctrl.checkValidity();
          ctrl.setAttribute('aria-invalid', invalid ? 'true' : 'false');
        }
      });
      ctrl.addEventListener('input', () => {
        if (ctrl.checkValidity()) {
          ctrl.setAttribute('aria-invalid', 'false');
        }
      });
    });
  }

  // --- Contact Page Initializer (Synced with newtarget-limousine.com/contact-us/) ---
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const carSelect = document.getElementById('contact-car-select');
    if (carSelect) {
      carSelect.innerHTML = `
        <option value="">${currentLang === 'ar' ? 'اختر نوع السيارة (اختياري)...' : 'Select vehicle (optional)...'}</option>
        ${DATA.cars
          .map((c) => {
            const lbl = currentLang === 'ar' ? c.nameAr : c.nameEn;
            return `<option value="${escapeHtml(lbl)}">${escapeHtml(lbl)}</option>`;
          })
          .join('')}
      `;
    }

    attachAccessibleValidation(form);

    form.onsubmit = (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) {
          firstInvalid.setAttribute('aria-invalid', 'true');
          firstInvalid.focus();
        }
        return;
      }

      const fd = new FormData(form);
      const name = fd.get('name');
      const phone = fd.get('phone');
      const serviceType = fd.get('service_type') || '';
      const carType = fd.get('car_type') || '';
      const msg = fd.get('message');
      const toast = document.getElementById('contact-status');
      const waMsg =
        currentLang === 'ar'
          ? `طلب تواصل / حجز — نيو تارجيت هيرو ليموزين:\n• الاسم: ${name}\n• الموبايل: ${phone}\n• نوع الخدمة: ${serviceType}\n${
              carType ? `• السيارة: ${carType}\n` : ''
            }• التفاصيل: ${msg}`
          : `New Inquiry / Booking — New Target Hero Limousine:\n• Name: ${name}\n• Mobile: ${phone}\n• Service: ${serviceType}\n${
              carType ? `• Vehicle: ${carType}\n` : ''
            }• Details: ${msg}`;

      if (toast) {
        toast.hidden = false;
        toast.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:0.65rem">
            <strong><i class="fa-solid fa-circle-check"></i> ${
              currentLang === 'ar'
                ? 'تم استلام طلبك بنجاح! سيتواصل معك فريق هيرو ليموزين فوراً.'
                : 'Thank you! Your request has been received and our 24/7 dispatch team will reply shortly.'
            }</strong>
            <div>
              <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" style="padding:0.55rem 1.1rem;min-block-size:40px">
                <i class="fa-brands fa-whatsapp"></i>
                <span>${currentLang === 'ar' ? 'أرسل الطلب مباشرة عبر واتساب 01115010501' : 'Send directly via WhatsApp 01115010501'}</span>
              </a>
            </div>
          </div>
        `;
      }
      form.reset();
    };
  }

  // --- Booking / Request Quote Page Initializer ---
  function initBookPage() {
    const form = document.getElementById('booking-quote-form');
    const select = document.getElementById('book-vehicle-select');
    if (!form || !select) return;

    const params = new URLSearchParams(window.location.search);
    const preCar = params.get('car') || '';
    const preLoc = params.get('location') || '';
    const prePickup = params.get('pickup') || '';
    const preReturn = params.get('return') || '';
    const prePlan = params.get('plan') || '';
    const preDays = parseInt(params.get('days') || '', 10);
    const preMonths = parseInt(params.get('months') || '', 10);

    select.innerHTML = `
      <option value="">${currentLang === 'ar' ? 'اختر السيارة المطلوبة...' : 'Choose a vehicle...'}</option>
      ${DATA.cars
        .map((c) => {
          const label =
            currentLang === 'ar'
              ? `${c.nameAr} — ${formatNumber(c.dailyEgp)} ج.م/يوم`
              : `${c.nameEn} — EGP ${formatNumber(c.dailyEgp)}/day`;
          return `<option value="${c.id}" ${c.id === preCar ? 'selected' : ''}>${escapeHtml(label)}</option>`;
        })
        .join('')}
    `;

    const locInput = document.getElementById('book-pickup-location');
    if (locInput && preLoc && !locInput.value) locInput.value = preLoc;

    const pDate = document.getElementById('book-pickup-date');
    const rDate = document.getElementById('book-return-date');
    if (pDate && prePickup) pDate.value = prePickup;
    if (rDate && preReturn) rDate.value = preReturn;

    initDatePair('book-pickup-date', 'book-return-date');

    // Apply plan duration from car details calculator if return date wasn't explicitly provided
    if (pDate && rDate && !preReturn && pDate.value) {
      let spanDays = 0;
      if (prePlan === 'monthly' && preMonths >= 1) {
        spanDays = preMonths * 30;
      } else if (prePlan === 'daily' && preDays >= 1) {
        spanDays = preDays;
      }
      if (spanDays > 0) {
        const startD = new Date(pDate.value);
        startD.setDate(startD.getDate() + spanDays);
        rDate.value = startD.toISOString().split('T')[0];
      }
    }

    wireGeolocationButton('book-locate-btn', 'book-pickup-location');

    const samePickup = document.getElementById('same-as-pickup');
    const dropWrap = document.getElementById('dropoff-field-wrap');
    if (samePickup && dropWrap) {
      const syncDrop = () => {
        dropWrap.hidden = samePickup.checked;
      };
      samePickup.onchange = syncDrop;
      syncDrop();
    }

    const samePhone = document.getElementById('same-as-phone');
    const waWrap = document.getElementById('whatsapp-field-wrap');
    if (samePhone && waWrap) {
      const syncWa = () => {
        waWrap.hidden = samePhone.checked;
      };
      samePhone.onchange = syncWa;
      syncWa();
    }

    const summaryBanner = document.getElementById('quote-live-banner');
    function updateLiveQuote() {
      if (!summaryBanner) return;
      const selectedCar = DATA.cars.find((c) => c.id === select.value);
      if (!selectedCar) {
        summaryBanner.hidden = true;
        return;
      }
      summaryBanner.hidden = false;
      const d1 = pDate && pDate.value ? new Date(pDate.value) : null;
      const d2 = rDate && rDate.value ? new Date(rDate.value) : null;
      let days = 1;
      if (d1 && d2 && d2 >= d1) {
        days = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
      }
      const isMonthly = days >= 30;
      const estTotal = isMonthly
        ? Math.round((selectedCar.monthlyEgp / 30) * days)
        : days * selectedCar.dailyEgp;

      const rateSummaryText = isMonthly
        ? `${formatPrice(selectedCar.monthlyEgp)}${t('perMonth')}`
        : `${formatPrice(selectedCar.dailyEgp)}${t('perDay')}`;

      const carTitle = currentLang === 'ar' ? selectedCar.nameAr : selectedCar.nameEn;
      summaryBanner.innerHTML = `
        <div class="quote-car-mini">
          <img src="${safeImgUrl(selectedCar.cover)}" alt="${escapeHtml(carTitle)}" width="84" height="56">
          <div>
            <div style="font-family:var(--font-display);font-weight:600;color:var(--text-heading)">${escapeHtml(carTitle)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted)">
              ${escapeHtml(rateSummaryText)}
            </div>
          </div>
        </div>
        <div style="text-align:end">
          <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--text-muted)">
            ${
              currentLang === 'ar'
                ? `التكلفة التقديرية (${days} أيام${isMonthly ? ' · باقة شهرية' : ''})`
                : `Estimated Total (${days} days${isMonthly ? ' · Monthly Rate' : ''})`
            }
          </div>
          <div style="font-family:var(--font-mono);font-size:1.35rem;font-weight:700;color:var(--gold-light)">
            ${escapeHtml(formatPrice(estTotal))}
          </div>
        </div>
      `;
    }

    select.addEventListener('change', updateLiveQuote);
    if (pDate) pDate.addEventListener('change', updateLiveQuote);
    if (rDate) rDate.addEventListener('change', updateLiveQuote);
    updateLiveQuote();

    attachAccessibleValidation(form);

    form.onsubmit = (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) {
          firstInvalid.setAttribute('aria-invalid', 'true');
          firstInvalid.focus();
        }
        return;
      }

      const fd = new FormData(form);
      const chosenCar = DATA.cars.find((c) => c.id === fd.get('vehicle'));
      const carLabel = chosenCar ? (currentLang === 'ar' ? chosenCar.nameAr : chosenCar.nameEn) : fd.get('vehicle');
      const driverMode =
        fd.get('driver_mode') === 'with_driver'
          ? currentLang === 'ar'
            ? 'بسائق محترف'
            : 'With Chauffeur'
          : currentLang === 'ar'
          ? 'قيادة ذاتية (بدون سائق)'
          : 'Self Drive';
      const fullPhone = `${fd.get('country_code') || '+20'} ${fd.get('phone')}`;
      const refCode = `HERO-${Math.floor(100000 + Math.random() * 900000)}`;

      const waSummary =
        currentLang === 'ar'
          ? `طلب حجز جديد (${refCode}) — هيرو ليموزين:\n• السيارة: ${carLabel}\n• النظام: ${driverMode}\n• الاستلام: ${fd.get(
              'pickup_location'
            )} (${fd.get('pickup_date')} ${fd.get('pickup_time')})\n• الإعادة: ${fd.get('return_date')} ${fd.get(
              'return_time'
            )}\n• الاسم: ${fd.get('full_name')}\n• الهاتف: ${fullPhone}`
          : `New Booking Request (${refCode}) — New Target Hero Limousine:\n• Vehicle: ${carLabel}\n• Mode: ${driverMode}\n• Pickup: ${fd.get(
              'pickup_location'
            )} (${fd.get('pickup_date')} ${fd.get('pickup_time')})\n• Return: ${fd.get('return_date')} ${fd.get(
              'return_time'
            )}\n• Name: ${fd.get('full_name')}\n• Phone: ${fullPhone}`;

      const statusEl = document.getElementById('booking-status');
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:0.75rem">
            <div style="font-size:1.05rem;font-weight:700;color:#ffffff">
              <i class="fa-solid fa-circle-check" style="color:var(--success)"></i>
              ${
                currentLang === 'ar'
                  ? `تم تسجيل طلب الحجز رقم ${refCode} بنجاح!`
                  : `Quote Request ${refCode} Registered Successfully!`
              }
            </div>
            <p style="font-size:0.88rem">
              ${
                currentLang === 'ar'
                  ? 'اضغط على الزر التالي لإرسال تفاصيل الحجز مباشرة إلى مسؤول الحجوزات عبر واتساب للتأكيد الفوري:'
                  : 'Click below to send your booking summary directly to our 24/7 dispatch desk on WhatsApp for instant confirmation:'
              }
            </p>
            <div>
              <a href="${buildWhatsAppUrl(waSummary)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
                <i class="fa-brands fa-whatsapp" style="font-size:1.2rem"></i>
                <span>${currentLang === 'ar' ? 'تأكيد الحجز الآن عبر واتساب' : 'Confirm Instantly via WhatsApp'}</span>
              </a>
            </div>
          </div>
        `;
        statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };
  }

  // --- Luxury Scroll-Reveal, Odometer Counters & 3D Spotlight Engine ---
  let revealObserver = null;
  let counterObserver = null;

  function initLuxuryMotionEffects() {
    // Auto-tag static structural blocks for smooth staggered reveal
    document
      .querySelectorAll('.stat-box, .timeline-card, .contact-tile, .form-card, .search-card')
      .forEach((el) => {
        el.classList.add('reveal-item', 'spotlight-card');
      });

    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
    }

    document.querySelectorAll('.reveal-item:not(.is-revealed)').forEach((el, i) => {
      const siblingIndex = Array.from(el.parentElement ? el.parentElement.children : []).indexOf(el);
      const delay = Math.min(360, Math.max(0, siblingIndex) * 70);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      revealObserver.observe(el);
    });

    // Odometer Number Counters
    if (!counterObserver) {
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            counterObserver.unobserve(el);
            const target = Number(el.getAttribute('data-count-to'));
            const suffix = el.getAttribute('data-count-suffix') || '';
            if (!target) return;

            const duration = 1400;
            const start = performance.now();
            const step = (now) => {
              const progress = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = `${Math.round(target * eased)}${suffix}`;
              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                el.textContent = `${target}${suffix}`;
              }
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.4 }
      );
    }

    document.querySelectorAll('[data-count-to]:not([data-counted])').forEach((el) => {
      el.setAttribute('data-counted', '1');
      counterObserver.observe(el);
    });
  }

  // --- Card Hover Spotlight Effect (Custom cursor dot removed) ---
  function initPointerEffects() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target && e.target.closest('.spotlight-card');
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
          card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
        }
      },
      { passive: true }
    );
  }

  // --- Master Render Orchestrator ---
  function renderAll() {
    applyDocumentLang();
    renderChrome();
    initHomePage();
    initFleetPage();
    initCarDetailPage();
    initServicesPage();
    initBlogPage();
    initContactPage();
    initBookPage();
    initLuxuryMotionEffects();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollLaserBar();
    renderAll();
    initPointerEffects();
  });
})();
