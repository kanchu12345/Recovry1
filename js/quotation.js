/**
 * Rescue 24 Sri Lanka — Configurable Quotation System
 * ---------------------------------------------------
 * IMPORTANT:
 * - No API keys are used or exposed in frontend code (OpenStreetMap + Leaflet + Browser GPS).
 * - Do NOT fabricate rates. Keep `approved: false` until the business owner enters
 *   and approves official LKR recovery rates below.
 * - Estimated quotations are always clearly distinguished from confirmed quotations.
 */

export const RESCUE24_PRICING_CONFIG = {
  // STATUS: AWAITING BUSINESS-APPROVED RATES
  // Set `approved: true` ONLY after filling verified LKR values below.
  approved: false,
  currency: 'LKR',
  roadDistanceFactor: 1.25, // Adjusts straight-line Haversine km to approximate road km
  estimateVariancePct: 0.12, // +/- 12% range for rough estimates

  // Base dispatch / call-out fee (LKR) — [CONFIRM]
  baseCallout: {
    'Flatbed Car Carrier': 0,
    '24/7 Breakdown Assistance': 0,
    'Tyre Service': 0,
    'Hybrid Battery Support': 0,
    'Jump Start & Doorstep': 0,
    'Accident / Winch Recovery': 0
  },

  // Per-kilometer rate (LKR / km) by vehicle type — [CONFIRM]
  perKmByVehicle: {
    'Sedan / Hatchback': 0,
    'SUV / 4x4': 0,
    'Van': 0,
    'Hybrid / EV': 0,
    'Luxury / Low-clearance': 0,
    'Motorbike': 0,
    'Light Commercial / Other': 0
  },

  // Additional handling surcharge (LKR) by vehicle condition — [CONFIRM]
  conditionSurcharge: {
    'Running': 0,
    'Not Running': 0,
    'Accident Damaged': 0,
    'Flood Affected': 0
  }
};

const WHATSAPP_NUMBER = '94773337916';

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calculateEstimate(approxRoadKm, service, vtype, condition) {
  if (!RESCUE24_PRICING_CONFIG.approved) return null;
  const base = RESCUE24_PRICING_CONFIG.baseCallout[service] || 0;
  const perKm = RESCUE24_PRICING_CONFIG.perKmByVehicle[vtype] || 0;
  const condFee = RESCUE24_PRICING_CONFIG.conditionSurcharge[condition] || 0;
  const km = approxRoadKm || 0;
  const subtotal = base + km * perKm + condFee;
  if (subtotal <= 0) return null;

  const variance = RESCUE24_PRICING_CONFIG.estimateVariancePct;
  const min = Math.round((subtotal * (1 - variance)) / 100) * 100;
  const max = Math.round((subtotal * (1 + variance)) / 100) * 100;
  return { min, max, currency: RESCUE24_PRICING_CONFIG.currency };
}

function initQuotationSystem() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  const $ = (id) => document.getElementById(id);
  const mapModal = $('map-modal');
  const mapClose = $('map-modal-close');
  const useMyLocBtn = $('use-my-loc-btn');
  const confirmMapBtn = $('confirm-map-btn');
  const quickGpsBtn = $('q-gps-btn');
  const distOut = $('distance-output');
  const estSummary = $('quote-estimate-summary');

  let mapInstance = null;
  let mapMarker = null;
  let activeMapTarget = null;
  let pickedCoords = { lat: 6.8335, lng: 79.898639 };
  let lastApproxRoadKm = null;

  function isSinhala() {
    return document.documentElement.getAttribute('lang') === 'si';
  }

  function updateEstimatePanel() {
    const pLat = parseFloat($('q-pickup-lat')?.value);
    const pLng = parseFloat($('q-pickup-lng')?.value);
    const dLat = parseFloat($('q-drop-lat')?.value);
    const dLng = parseFloat($('q-drop-lng')?.value);
    const service = $('q-service')?.value || '';
    const vtype = $('q-vtype')?.value || '';
    const condition = $('q-condition')?.value || '';

    if (!isNaN(pLat) && !isNaN(pLng) && !isNaN(dLat) && !isNaN(dLng)) {
      const straightKm = haversineKm(pLat, pLng, dLat, dLng);
      lastApproxRoadKm = Math.max(1, Math.round(straightKm * RESCUE24_PRICING_CONFIG.roadDistanceFactor));
      if (distOut) {
        distOut.textContent = isSinhala()
          ? `දළ මාර්ග දුර: ~${lastApproxRoadKm} km`
          : `Approx. road distance: ~${lastApproxRoadKm} km`;
      }
    } else {
      lastApproxRoadKm = null;
      if (distOut) {
        distOut.textContent = isSinhala()
          ? 'දළ දුර ගණනය කිරීමට සිතියමෙන් ස්ථාන දෙක තෝරන්න'
          : 'Pin both locations on map for approx. distance';
      }
    }

    if (!estSummary) return;
    const est = calculateEstimate(lastApproxRoadKm, service, vtype, condition);
    if (est) {
      estSummary.innerHTML = isSinhala()
        ? `<strong>දළ ඇස්තමේන්තුව (තහවුරු නොකළ): ${est.currency} ${est.min.toLocaleString()} &ndash; ${est.max.toLocaleString()}</strong><span>ස්ථාවර තහවුරු කළ මිල පිටත්වීමට පෙර WhatsApp හරහා ලිඛිතව ලබාදේ.</span>`
        : `<strong>Estimated Quotation (Unconfirmed): ${est.currency} ${est.min.toLocaleString()} &ndash; ${est.max.toLocaleString()}</strong><span>Confirmed fixed quotation is issued in writing on WhatsApp before dispatch.</span>`;
    } else {
      estSummary.innerHTML = isSinhala()
        ? `<strong>තහවුරු කළ ස්ථාවර මිල: WhatsApp හරහා ලබාදේ</strong><span>ව්‍යාපාරික අනුමත ගාස්තු සඳහා ඔබගේ විස්තර WhatsApp මගින් එවන්න — පිටත්වීමට පෙර ස්ථාවර මිල තහවුරු කෙරේ.</span>`
        : `<strong>Pricing Status: Awaiting business-approved online rates</strong><span>Estimated pricing is not yet enabled online. Submit below to receive your <b>confirmed fixed quotation</b> in writing on WhatsApp before we move.</span>`;
    }
  }

  // Lazy-load Leaflet CSS & JS only on demand (or when quote section nears viewport)
  let leafletLoadPromise = null;
  function loadLeafletAssets() {
    if (typeof window.L !== 'undefined') return Promise.resolve();
    if (leafletLoadPromise) return leafletLoadPromise;
    leafletLoadPromise = new Promise((resolve, reject) => {
      if (!document.querySelector('link[data-leaflet-css]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        link.setAttribute('data-leaflet-css', '1');
        document.head.appendChild(link);
      }
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Leaflet map library'));
      document.head.appendChild(script);
    });
    return leafletLoadPromise;
  }

  const quoteBox = $('quote-box');
  if (quoteBox && 'IntersectionObserver' in window) {
    const mapPrefetchObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadLeafletAssets().catch(() => {});
        mapPrefetchObs.disconnect();
      }
    }, { rootMargin: '200px' });
    mapPrefetchObs.observe(quoteBox);
  }

  // Open Leaflet map modal (zero API keys, dynamically loaded)
  async function openMapModal(target) {
    if (!mapModal) return;
    activeMapTarget = target;
    mapModal.classList.add('open');
    try {
      await loadLeafletAssets();
    } catch (_) {
      return;
    }
    setTimeout(() => {
      if (!mapInstance && typeof window.L !== 'undefined') {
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
      if (mapInstance) mapInstance.invalidateSize();
      if (mapClose) mapClose.focus();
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
      const orig = useMyLocBtn.textContent;
      useMyLocBtn.textContent = 'Locating...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          pickedCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          if (mapInstance && mapMarker) {
            mapInstance.setView([pickedCoords.lat, pickedCoords.lng], 15);
            mapMarker.setLatLng([pickedCoords.lat, pickedCoords.lng]);
          }
          useMyLocBtn.textContent = orig;
        },
        () => {
          useMyLocBtn.textContent = 'Permission denied — tap map';
          setTimeout(() => { useMyLocBtn.textContent = orig; }, 3000);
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
      $(`q-${activeMapTarget}-lat`).value = latStr;
      $(`q-${activeMapTarget}-lng`).value = lngStr;
      $(`q-${activeMapTarget}-url`).value = url;
      const input = $(`q-${activeMapTarget}`);
      if (input && !input.value.trim()) input.value = `Pinned (${latStr}, ${lngStr})`;
      if ($(`err-${activeMapTarget}`)) $(`err-${activeMapTarget}`).textContent = '';
      updateEstimatePanel();
      mapModal.classList.remove('open');
    });
  }

  // Direct "Use my GPS" shortcut for Pickup Location
  if (quickGpsBtn) {
    quickGpsBtn.addEventListener('click', () => {
      const errEl = $('err-pickup');
      if (!navigator.geolocation) {
        if (errEl) errEl.textContent = isSinhala() ? 'GPS සහාය නොදක්වයි.' : 'GPS is not supported on this device.';
        return;
      }
      const orig = quickGpsBtn.textContent;
      quickGpsBtn.textContent = isSinhala() ? 'සොයමින්...' : 'Locating...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const latStr = pos.coords.latitude.toFixed(6);
          const lngStr = pos.coords.longitude.toFixed(6);
          $('q-pickup-lat').value = latStr;
          $('q-pickup-lng').value = lngStr;
          $('q-pickup-url').value = `https://maps.google.com/?q=${latStr},${lngStr}`;
          if (!$('q-pickup').value.trim()) $('q-pickup').value = `GPS (${latStr}, ${lngStr})`;
          if (errEl) errEl.textContent = '';
          quickGpsBtn.textContent = isSinhala() ? 'GPS සම්බන්ධයි' : 'GPS attached';
          updateEstimatePanel();
        },
        () => {
          if (errEl) errEl.textContent = isSinhala() ? 'GPS අවසරය ප්‍රතික්ෂේප විය. කරුණාකර ස්ථානය ටයිප් කරන්න.' : 'Location permission denied. Type your pickup location or pick on map.';
          quickGpsBtn.textContent = orig;
        }
      );
    });
  }

  // Recompute estimate when selects change
  ['q-service', 'q-vtype', 'q-condition'].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('change', updateEstimatePanel);
    el.addEventListener('input', updateEstimatePanel);
  });

  // Update estimate text when language toggles
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => setTimeout(updateEstimatePanel, 20));
  });

  // Form validation & WhatsApp submission
  function validateField(id) {
    const si = isSinhala();
    const val = ($(id)?.value || '').trim();
    if (id === 'q-name') {
      $('err-name').textContent = val ? '' : (si ? 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.' : 'Customer name is required.');
      return Boolean(val);
    }
    if (id === 'q-phone') {
      const ok = /^(?:07\d{8}|\+947\d{8}|947\d{8})$/.test(val.replace(/[\s-]/g, ''));
      $('err-phone').textContent = ok ? '' : (si ? 'නිවැරදි ශ්‍රී ලංකා අංකයක් ඇතුළත් කරන්න (උදා: 077 333 7916).' : 'Enter a valid Sri Lankan mobile number (e.g. 077 333 7916).');
      return ok;
    }
    if (id === 'q-pickup') {
      $('err-pickup').textContent = val ? '' : (si ? 'වාහනය ගන්නා ස්ථානය අවශ්‍යයි.' : 'Pickup location is required.');
      return Boolean(val);
    }
    if (id === 'q-drop') {
      $('err-drop').textContent = val ? '' : (si ? 'වාහනය බාරදෙන ස්ථානය අවශ්‍යයි.' : 'Drop-off location is required.');
      return Boolean(val);
    }
    return true;
  }

  ['q-name', 'q-phone', 'q-pickup', 'q-drop'].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener('blur', () => validateField(id));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const validName = validateField('q-name');
    const validPhone = validateField('q-phone');
    const validPickup = validateField('q-pickup');
    const validDrop = validateField('q-drop');

    if (!validName || !validPhone || !validPickup || !validDrop) {
      const firstErr = form.querySelector('.q-error:not(:empty)');
      const field = firstErr?.closest('.q-group')?.querySelector('input, select, textarea');
      if (field) field.focus();
      return;
    }

    const name = $('q-name').value.trim();
    const phone = $('q-phone').value.trim();
    const pickup = $('q-pickup').value.trim();
    const drop = $('q-drop').value.trim();
    const vtype = $('q-vtype').value;
    const vmodel = ($('q-vmodel')?.value || '').trim();
    const condition = $('q-condition').value;
    const service = $('q-service').value;
    const notes = ($('q-notes')?.value || '').trim();
    const pUrl = $('q-pickup-url').value;
    const dUrl = $('q-drop-url').value;
    const est = calculateEstimate(lastApproxRoadKm, service, vtype, condition);

    const btn = $('quote-submit-btn');
    const origText = btn.textContent;
    btn.textContent = isSinhala() ? 'WhatsApp විවෘත වෙමින්...' : 'Opening WhatsApp...';
    btn.disabled = true;

    const lines = [
      'RESCUE 24 — QUOTATION REQUEST',
      `Customer Name: ${name}`,
      `Contact Number: ${phone}`,
      `Pickup Location: ${pickup}${pUrl ? ' (' + pUrl + ')' : ''}`,
      `Drop-off Location: ${drop}${dUrl ? ' (' + dUrl + ')' : ''}`,
      lastApproxRoadKm ? `Approx. Road Distance: ~${lastApproxRoadKm} km` : '',
      `Vehicle Type: ${vtype}${vmodel ? ' — ' + vmodel : ''}`,
      `Vehicle Condition: ${condition}`,
      `Recovery Service Required: ${service}`,
      notes ? `Additional Information: ${notes}` : '',
      est
        ? `Online Estimate (Unconfirmed): ${est.currency} ${est.min.toLocaleString()} - ${est.max.toLocaleString()}`
        : 'Quotation Status: Requesting confirmed fixed quotation'
    ].filter(Boolean);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      btn.textContent = origText;
      btn.disabled = false;
    }, 1200);
  });

  updateEstimatePanel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initQuotationSystem);
} else {
  initQuotationSystem();
}
