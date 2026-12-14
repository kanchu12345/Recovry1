import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCEMYrngUv-XLzOW8If7GUEd6wzqCKj_60",
  authDomain: "recovery-e7847.firebaseapp.com",
  projectId: "recovery-e7847",
  storageBucket: "recovery-e7847.firebasestorage.app",
  messagingSenderId: "592067112302",
  appId: "1:592067112302:web:c21e85170b436e24f3e57f",
  measurementId: "G-QZ5E6TEZ0G"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (_) { /* Analytics unavailable in local file:// or blocked context */ }
const db = getFirestore(app);

function getPageId() {
  const path = window.location.pathname;
  const idx = path.indexOf('/how-it-works/');
  if (idx !== -1) {
    return path.slice(idx + 1).replace(/\//g, '__');
  }
  const file = path.split('/').pop() || 'index.html';
  return file === '' ? 'index.html' : file;
}

async function applyLiveCmsOverrides() {
  try {
    const pageId = getPageId();
    const snap = await getDoc(doc(db, 'cms_pages', pageId));
    if (!snap.exists()) return;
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
  } catch (err) {
    console.warn('CMS sync skipped:', err.message);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyLiveCmsOverrides);
} else {
  applyLiveCmsOverrides();
}
