document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');

  // 0. Inject Sticky Mobile Emergency CTA Bar (<= 768px)
  if (!document.querySelector('.mobile-sticky-cta')) {
    const bar = document.createElement('div');
    bar.className = 'mobile-sticky-cta';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Emergency 24/7 contact');
    bar.innerHTML = `
      <a href="tel:+94773337916" class="mobile-sticky-btn mobile-sticky-call">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span data-en="Call 24/7" data-si="දැන්ම අමතන්න">Call 24/7</span>
      </a>
      <a href="https://wa.me/94773337916" target="_blank" rel="noopener noreferrer" class="mobile-sticky-btn mobile-sticky-wa">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span data-en="WhatsApp" data-si="WhatsApp">WhatsApp</span>
      </a>
    `;
    document.body.appendChild(bar);
  }

  // 1. Language Switcher (EN | සිංහල)
  const langButtons = document.querySelectorAll('[data-lang-btn]');
  document.querySelectorAll('[data-en][data-si]').forEach((el) => {
    if (el.querySelector('.accent')) {
      el.dataset.origHtml = el.innerHTML;
    }
  });

  function applyLanguage(lang) {
    const safeLang = lang === 'si' ? 'si' : 'en';
    html.setAttribute('lang', safeLang);
    localStorage.setItem('r24_lang', safeLang);

    document.querySelectorAll('[data-en][data-si]').forEach((el) => {
      if (el.id === 'hero-title') return;
      if (safeLang === 'en' && el.dataset.origHtml) {
        el.innerHTML = el.dataset.origHtml;
        return;
      }
      const text = el.getAttribute(`data-${safeLang}`);
      if (text !== null) el.textContent = text;
    });

    if (typeof window.__r24SyncHero === 'function') window.__r24SyncHero();

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === safeLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }
  window.__r24ApplyLanguage = applyLanguage;

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = (urlLang === 'si' || urlLang === 'en') ? urlLang : (localStorage.getItem('r24_lang') || 'en');
  applyLanguage(savedLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  // 2. Sticky Header & Back-to-Top on Scroll
  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('visible', y > 400);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Drawer with Focus Trap & Accordion
  const hamburger = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  let lastFocused = null;

  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer() {
    if (!drawer || !backdrop || !hamburger) return;
    lastFocused = document.activeElement;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.classList.add('drawer-open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    const focusables = getFocusable(drawer);
    if (focusables.length) focusables[0].focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop || !hamburger) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.classList.remove('drawer-open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable(drawer);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Mobile Accordion
  const accBtn = document.getElementById('drawer-how-btn');
  const accPanel = document.getElementById('drawer-how-panel');
  if (accBtn && accPanel) {
    accBtn.addEventListener('click', () => {
      const expanded = accBtn.getAttribute('aria-expanded') === 'true';
      accBtn.setAttribute('aria-expanded', String(!expanded));
      accPanel.classList.toggle('open', !expanded);
    });
  }

  // 4. Smooth Scroll with Header Offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = (header ? header.offsetHeight : 0) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // 5. IntersectionObserver Reveal on Scroll (stagger 80ms)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 5) * 80}ms`;
      observer.observe(el);
    });
  }
});

// ================= PART 2 INTERACTIVITY =================
document.addEventListener('DOMContentLoaded', () => {
  // 1) HERO 3-SLIDE FADE CAROUSEL (6s autoplay, pause on hover, dots/arrows, swipe)
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroTitle = document.getElementById('hero-title');
  const heroSection = document.getElementById('top');
  const heroPrev = document.getElementById('hero-prev');
  const heroNext = document.getElementById('hero-next');

  const heroHeadlines = [
    {
      en: 'Island-wide vehicle recovery &amp; <span class="accent">car carrier</span> in Sri Lanka',
      si: 'ශ්‍රී ලංකාව පුරා පැය 24 <span class="accent">වාහන ප්‍රවාහන</span> සහ ආපදා සේවාව'
    },
    {
      en: 'Broken down? We\'re <span class="accent">on the way</span>',
      si: 'වාහනය කැඩුණාද? අපි <span class="accent">දැන්ම එනවා</span>'
    },
    {
      en: 'Damage-free flatbed transport, <span class="accent">anywhere</span>',
      si: 'හානි රහිත ෆ්ලැට්බෙඩ් ප්‍රවාහනය, <span class="accent">ඕනෑම තැනකට</span>'
    }
  ];

  let heroIdx = 0;
  let heroTimer = null;

  function setHeroSlide(idx) {
    if (!heroSlides.length) return;
    heroIdx = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === heroIdx));
    heroDots.forEach((d, i) => d.classList.toggle('active', i === heroIdx));
    if (heroTitle && heroHeadlines[heroIdx]) {
      const lang = document.documentElement.getAttribute('lang') === 'si' ? 'si' : 'en';
      heroTitle.innerHTML = heroHeadlines[heroIdx][lang];
    }
  }
  window.__r24SyncHero = () => setHeroSlide(heroIdx);

  function startHeroTimer() {
    stopHeroTimer();
    heroTimer = setInterval(() => setHeroSlide(heroIdx + 1), 6000);
  }
  function stopHeroTimer() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (heroSlides.length) {
    heroDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        setHeroSlide(Number(dot.getAttribute('data-slide')));
        startHeroTimer();
      });
    });
    if (heroPrev) heroPrev.addEventListener('click', () => { setHeroSlide(heroIdx - 1); startHeroTimer(); });
    if (heroNext) heroNext.addEventListener('click', () => { setHeroSlide(heroIdx + 1); startHeroTimer(); });

    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopHeroTimer);
      heroSection.addEventListener('mouseleave', startHeroTimer);
      let touchStartX = 0;
      heroSection.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      heroSection.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          setHeroSlide(diff < 0 ? heroIdx + 1 : heroIdx - 1);
          startHeroTimer();
        }
      }, { passive: true });
    }
    startHeroTimer();
  }

  // 2) LEAFLET MAP PICKER + HAVERSINE DISTANCE + WHATSAPP QUOTE
  const mapModal = document.getElementById('map-modal');
  const mapClose = document.getElementById('map-modal-close');
  const useMyLocBtn = document.getElementById('use-my-loc-btn');
  const confirmMapBtn = document.getElementById('confirm-map-btn');
  const distOut = document.getElementById('distance-output');
  let mapInstance = null;
  let mapMarker = null;
  let activeMapTarget = null;
  let pickedCoords = { lat: 6.8335, lng: 79.898639 };

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function updateDistanceDisplay() {
    const pLat = parseFloat(document.getElementById('q-pickup-lat')?.value);
    const pLng = parseFloat(document.getElementById('q-pickup-lng')?.value);
    const dLat = parseFloat(document.getElementById('q-drop-lat')?.value);
    const dLng = parseFloat(document.getElementById('q-drop-lng')?.value);
    if (!isNaN(pLat) && !isNaN(pLng) && !isNaN(dLat) && !isNaN(dLng) && distOut) {
      const km = haversineKm(pLat, pLng, dLat, dLng);
      distOut.textContent = `approx. ${km} km, final price confirmed on WhatsApp`;
    }
  }

  function openMapModal(target) {
    if (!mapModal || typeof L === 'undefined') return;
    activeMapTarget = target;
    mapModal.classList.add('open');
    setTimeout(() => {
      if (!mapInstance) {
        mapInstance = L.map('leaflet-map').setView([pickedCoords.lat, pickedCoords.lng], 12);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(mapInstance);
        mapMarker = L.marker([pickedCoords.lat, pickedCoords.lng], { draggable: true }).addTo(mapInstance);
        mapInstance.on('click', (e) => {
          pickedCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
          mapMarker.setLatLng(e.latlng);
        });
        mapMarker.on('dragend', () => {
          const pos = mapMarker.getLatLng();
          pickedCoords = { lat: pos.lat, lng: pos.lng };
        });
      }
      mapInstance.invalidateSize();
    }, 120);
  }

  document.querySelectorAll('[data-map-target]').forEach((btn) => {
    btn.addEventListener('click', () => openMapModal(btn.getAttribute('data-map-target')));
  });
  if (mapClose) mapClose.addEventListener('click', () => mapModal.classList.remove('open'));
  if (useMyLocBtn) {
    useMyLocBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        useMyLocBtn.textContent = 'GPS not supported';
        return;
      }
      const origLabel = useMyLocBtn.textContent;
      useMyLocBtn.textContent = 'Locating...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          pickedCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          if (mapInstance && mapMarker) {
            mapInstance.setView([pickedCoords.lat, pickedCoords.lng], 15);
            mapMarker.setLatLng([pickedCoords.lat, pickedCoords.lng]);
          }
          useMyLocBtn.textContent = origLabel;
        },
        () => {
          useMyLocBtn.textContent = 'Permission denied — click map';
          setTimeout(() => { useMyLocBtn.textContent = origLabel; }, 3000);
        }
      );
    });
  }
  if (confirmMapBtn) {
    confirmMapBtn.addEventListener('click', () => {
      if (!activeMapTarget) return;
      const latStr = pickedCoords.lat.toFixed(6);
      const lngStr = pickedCoords.lng.toFixed(6);
      const url = `https://maps.google.com/?q=${latStr},${lngStr}`;
      document.getElementById(`q-${activeMapTarget}-lat`).value = latStr;
      document.getElementById(`q-${activeMapTarget}-lng`).value = lngStr;
      document.getElementById(`q-${activeMapTarget}-url`).value = url;
      const input = document.getElementById(`q-${activeMapTarget}`);
      if (input && !input.value.trim()) input.value = `Pinned (${latStr}, ${lngStr})`;
      updateDistanceDisplay();
      mapModal.classList.remove('open');
    });
  }

  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pickup = document.getElementById('q-pickup').value.trim();
      const drop = document.getElementById('q-drop').value.trim();
      const vmodel = document.getElementById('q-vmodel').value.trim();
      const name = document.getElementById('q-name').value.trim();
      const phone = document.getElementById('q-phone').value.trim();
      const service = document.getElementById('q-service').value;
      const vtype = document.getElementById('q-vtype').value;
      const pUrl = document.getElementById('q-pickup-url').value;
      const dUrl = document.getElementById('q-drop-url').value;

      const isSi = document.documentElement.getAttribute('lang') === 'si';
      const phoneOk = /^(?:07\d{8}|\+947\d{8}|947\d{8})$/.test(phone.replace(/[\s-]/g, ''));
      document.getElementById('err-pickup').textContent = pickup ? '' : (isSi ? 'වාහනය ගන්නා ස්ථානය අවශ්‍යයි.' : 'Pickup location is required.');
      document.getElementById('err-drop').textContent = drop ? '' : (isSi ? 'වාහනය බාරදෙන ස්ථානය අවශ්‍යයි.' : 'Drop-off location is required.');
      document.getElementById('err-vmodel').textContent = vmodel ? '' : (isSi ? 'වාහන මාදිලිය අවශ්‍යයි.' : 'Vehicle model is required.');
      document.getElementById('err-name').textContent = name ? '' : (isSi ? 'ඔබගේ නම අවශ්‍යයි.' : 'Your name is required.');
      document.getElementById('err-phone').textContent = phoneOk ? '' : (isSi ? 'නිවැරදි ශ්‍රී ලංකා දුරකථන අංකයක් ඇතුළත් කරන්න.' : 'Enter a valid Sri Lankan number (e.g. 077 333 7916).');

      if (!pickup || !drop || !vmodel || !name || !phoneOk) return;

      const btn = document.getElementById('quote-submit-btn');
      const origText = btn.textContent;
      btn.textContent = 'Opening WhatsApp...';
      btn.disabled = true;

      const msg = [
        'Hi Rescue 24, I need a quote:',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Vehicle: ${vtype} (${vmodel})`,
        `Pickup: ${pickup}${pUrl ? ' - ' + pUrl : ''}`,
        `Drop-off: ${drop}${dUrl ? ' - ' + dUrl : ''}`,
        distOut ? `Distance: ${distOut.textContent}` : ''
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/94773337916?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      setTimeout(() => {
        btn.textContent = origText;
        btn.disabled = false;
      }, 1200);
    });
  }

  // 3) SEAMLESS CONTINUOUS VIDEO PLAYER (1.mp4 -> 2.mp4 -> 3.mp4 as one video, zero black flash)
  const seamlessWrap = document.getElementById('seamless-video-wrap');
  if (seamlessWrap) {
    const clips = Array.from(seamlessWrap.querySelectorAll('.seamless-clip'));
    let currentClip = 0;
    let started = false;

    function ensureLoaded(idx) {
      const v = clips[idx];
      if (v && !v.getAttribute('src') && v.dataset.src) {
        v.src = v.dataset.src;
        v.load();
      }
    }

    function playClip(idx) {
      currentClip = idx % clips.length;
      const nextIdx = (currentClip + 1) % clips.length;
      ensureLoaded(currentClip);
      ensureLoaded(nextIdx); // Pre-buffer next clip while current plays
      clips.forEach((v, i) => {
        if (i === currentClip) {
          v.currentTime = 0;
          v.style.opacity = '1';
          v.play().catch(() => {});
        } else {
          v.style.opacity = '0';
          v.pause();
        }
      });
    }

    clips.forEach((v, i) => {
      v.addEventListener('ended', () => playClip(i + 1));
    });

    const startSeamless = () => {
      if (started) return;
      started = true;
      playClip(0);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          startSeamless();
          obs.disconnect();
        }
      }, { rootMargin: '250px' });
      obs.observe(seamlessWrap);
    } else {
      startSeamless();
    }
  }

  // 4) STATS STRIP (Single editable JS array + count-up once when visible)
  const RESCUE_STATS = [
    { value: 12, suffix: '+', en: 'Years Experience', si: 'වසර ගණනක පළපුරුද්ද' },
    { value: 2800, suffix: '+', en: 'Completed Recoveries', si: 'සම්පූර්ණ කළ සේවාවන්' },
    { value: 3700, suffix: '+', en: 'Happy Clients', si: 'සතුටුදායක පාරිභෝගිකයින්' },
    { value: 135, suffix: '+', en: 'Qualified Staff', si: 'පුහුණු කාර්මිකයින්' }
  ];

  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid) {
    const isSiInit = document.documentElement.getAttribute('lang') === 'si';
    statsGrid.innerHTML = RESCUE_STATS.map((s, i) => `
      <div>
        <div class="stat-num" data-target="${s.value}" data-suffix="${s.suffix}" id="stat-num-${i}">0${s.suffix}</div>
        <div class="stat-label" data-en="${s.en}" data-si="${s.si}">${isSiInit ? s.si : s.en}</div>
      </div>
    `).join('');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let statsAnimated = false;
    const renderFinalStats = () => {
      RESCUE_STATS.forEach((s, i) => {
        const el = document.getElementById(`stat-num-${i}`);
        if (el) el.textContent = s.value.toLocaleString() + s.suffix;
      });
    };

    if (reducedMotion || !('IntersectionObserver' in window)) {
      renderFinalStats();
    } else {
      const statsObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true;
          RESCUE_STATS.forEach((s, i) => {
            const el = document.getElementById(`stat-num-${i}`);
            const start = performance.now();
            const duration = 1200;
            function tick(now) {
              const p = Math.min((now - start) / duration, 1);
              const val = Math.floor(p * s.value);
              if (el) el.textContent = val.toLocaleString() + s.suffix;
              if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
          statsObs.disconnect();
        }
      }, { threshold: 0.3 });
      statsObs.observe(statsGrid);
    }
  }
});

// ================= PART 3 INTERACTIVITY =================
document.addEventListener('DOMContentLoaded', () => {
  // 1) CUSTOMER REVIEWS SLIDER (Autoplay + Swipe + Dots)
  const rTrack = document.getElementById('reviews-track');
  const rSlider = document.getElementById('reviews-slider');
  const rDots = document.querySelectorAll('#review-dots .r-dot');
  let rIdx = 0;
  let rTimer = null;

  function setReviewSlide(idx) {
    if (!rTrack || !rDots.length) return;
    rIdx = (idx + rDots.length) % rDots.length;
    rTrack.style.transform = `translateX(-${rIdx * 100}%)`;
    rDots.forEach((d, i) => d.classList.toggle('active', i === rIdx));
  }

  function startReviewTimer() {
    if (rTimer) clearInterval(rTimer);
    rTimer = setInterval(() => setReviewSlide(rIdx + 1), 5000);
  }

  if (rTrack && rDots.length) {
    rDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        setReviewSlide(Number(dot.getAttribute('data-r')));
        startReviewTimer();
      });
    });
    if (rSlider) {
      rSlider.addEventListener('mouseenter', () => rTimer && clearInterval(rTimer));
      rSlider.addEventListener('mouseleave', startReviewTimer);
      let rStartX = 0;
      rSlider.addEventListener('touchstart', (e) => { rStartX = e.changedTouches[0].screenX; }, { passive: true });
      rSlider.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - rStartX;
        if (Math.abs(diff) > 45) {
          setReviewSlide(diff < 0 ? rIdx + 1 : rIdx - 1);
          startReviewTimer();
        }
      }, { passive: true });
    }
    startReviewTimer();
  }

  // 2) ACCESSIBLE FAQ ACCORDION (One open at a time, smooth height)
  const faqBtns = document.querySelectorAll('#faq-list .faq-btn');
  faqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      faqBtns.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const p = other.nextElementSibling;
        if (p) p.style.maxHeight = null;
      });
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        const panel = btn.nextElementSibling;
        if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // 3) MODAL ESC, OVERLAY CLOSE & FOCUS TRAP (Map)
  const mapModal = document.getElementById('map-modal');

  function closeAllModals() {
    if (mapModal) mapModal.classList.remove('open');
  }

  if (mapModal) {
    mapModal.addEventListener('click', (e) => {
      if (e.target === mapModal) closeAllModals();
    });
    mapModal.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusables = Array.from(mapModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
});
