/**
 * Rescue 24 — Lightweight Deferred Firebase CMS & Analytics Loader
 * Uses Firestore Lite (one-time REST reads, zero persistent Listen/channel streams)
 * and defers initialization until after window load + idle so initial render/LCP is unaffected.
 */
const firebaseConfig = {
  apiKey: "AIzaSyCEMYrngUv-XLzOW8If7GUEd6wzqCKj_60",
  authDomain: "recovery-e7847.firebaseapp.com",
  projectId: "recovery-e7847",
  storageBucket: "recovery-e7847.firebasestorage.app",
  messagingSenderId: "592067112302",
  appId: "1:592067112302:web:c21e85170b436e24f3e57f",
  measurementId: "G-QZ5E6TEZ0G"
};

function getPageId() {
  const path = window.location.pathname;
  const idx = path.indexOf('/how-it-works/');
  if (idx !== -1) {
    return path.slice(idx + 1).replace(/\//g, '__');
  }
  const file = path.split('/').pop() || 'index.html';
  return file === '' ? 'index.html' : file;
}

async function runDeferredFirebaseCms() {
  try {
    const [{ initializeApp, getApps }, { getFirestore, doc, getDoc }] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore-lite.js")
    ]);

    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    const db = getFirestore(app);

    const pageId = getPageId();
    const snap = await getDoc(doc(db, 'cms_pages', pageId));
    if (snap.exists()) {
      const data = snap.data();
      const lang = document.documentElement.getAttribute('lang') === 'si' ? 'si' : 'en';

      if (data.edits && typeof data.edits === 'object') {
        for (const [selector, edit] of Object.entries(data.edits)) {
          const el = document.querySelector(selector);
          if (!el) continue;
          if (edit.type === 'img') {
            if (edit.mediaId) {
              const mSnap = await getDoc(doc(db, 'cms_media', edit.mediaId));
              if (mSnap.exists() && mSnap.data().dataUrl) el.src = mSnap.data().dataUrl;
            } else if (edit.src) {
              el.src = edit.src;
            }
            if (edit.alt !== undefined) el.alt = edit.alt;
          } else if (edit.type === 'icon') {
            if (edit.hidden) {
              el.style.display = 'none';
            } else {
              el.style.display = '';
              if (edit.bg) el.style.background = edit.bg;
              if (edit.color) el.style.color = edit.color;
              if (edit.mediaId) {
                const mSnap = await getDoc(doc(db, 'cms_media', edit.mediaId));
                if (mSnap.exists() && mSnap.data().dataUrl) {
                  el.innerHTML = `<img src="${mSnap.data().dataUrl}" alt="" style="width:24px;height:24px;object-fit:contain;" />`;
                }
              } else if (edit.svg) {
                el.innerHTML = edit.svg;
              }
            }
          } else {
            if (edit.en !== undefined) el.setAttribute('data-en', edit.en);
            if (edit.si !== undefined) el.setAttribute('data-si', edit.si);
            const textToShow = lang === 'si' && edit.si ? edit.si : edit.en;
            if (textToShow !== undefined) el.textContent = textToShow;
            if (edit.href && el.tagName === 'A') el.setAttribute('href', edit.href);
          }
        }
      }
    }

    // Load Analytics lazily after CMS sync completes
    try {
      const { getAnalytics } = await import("https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js");
      getAnalytics(app);
    } catch (_) { /* Analytics unavailable in local/blocked contexts */ }
  } catch (err) {
    console.warn('CMS sync skipped:', err.message);
  }
}

function scheduleCmsInit() {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => runDeferredFirebaseCms(), { timeout: 2500 });
  } else {
    setTimeout(runDeferredFirebaseCms, 1200);
  }
}

if (document.readyState === 'complete') {
  scheduleCmsInit();
} else {
  window.addEventListener('load', scheduleCmsInit, { once: true });
}
