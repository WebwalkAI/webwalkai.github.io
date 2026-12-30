// The small things every part of our own layer shares: the icons, the tooltips that explain them, a
// popup menu and a passing message. Used by the app window (app.html) and the feed inside it (index.html).
// Nothing here knows about chats or videos.
window.UI = (() => {
  'use strict';

  // Icons are drawn on a 24 by 24 grid as outlines. A part that should be filled in starts with "!".
  const ICONS = {
    plus: 'M12 5v14M5 12h14',
    panelLeft: 'M4 5h16v14H4zM9 5v14',
    panelRight: 'M4 5h16v14H4zM15 5v14',
    more: 'M6 12h.01M12 12h.01M18 12h.01',
    pencil: 'M4 20l1-4L16 5l3 3L8 19z',
    pin: 'M9 4h6l-1 6 3 3H7l3-3zM12 13v7',
    unpin: 'M9 4h6l-1 6 3 3H7l3-3zM12 13v7M4 4l16 16',
    share: 'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6',
    trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
    send: 'M5 12h13M12 6l6 6-6 6',
    undo: 'M8 8l-4 4 4 4M4 12h10a4 4 0 0 1 0 8h-3',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    refresh: 'M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4',
    signout: 'M10 5H5v14h5M14 8l4 4-4 4M18 12H9',
    close: 'M6 6l12 12M18 6L6 18',
    window: 'M4 5h16v14H4zM4 9h16M14 13l3-3M17 13v-3h-3',
    // The app's own mark: a round play button out for a walk. tools/make-icon.mjs draws the same figure.
    webwalk: '!M11.48 .95a7.8 7.8 0 1 0 0 15.6a7.8 7.8 0 1 0 0-15.6zM9.66 5.89q0-1.17 1.04-.57l4.29 2.55q.91.88 0 1.76l-4.29 2.55q-1.04.6-1.04-.57z|M9.4 15l-2.34 6.23 2.86.52M13.56 15l2.6 5.71 2.86-.78',
    play: '!M8 5v14l11-7z',
    pause: '!M7 5h4v14H7zM13 5h4v14h-4z',
    sound: '!M11 5L6 9H3v6h3l5 4z|M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
    muted: '!M11 5L6 9H3v6h3l5 4z|M16 9.5l5 5M21 9.5l-5 5',
    captions: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM7 11h4M13 11h4M7 14h6',
    globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18',
    fullscreen: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    screen: 'M3 5h18v12H3zM8 21h8M12 17v4M8 9.5v3M8 11h2.5M10.5 9.5v3M13.5 9.5v3h1a1.5 1.5 0 0 0 0-3z',   // picture quality: a screen that says HD
    pointer: 'M5 3l14 8-6 1.5L11.5 19z',
    like: 'M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1 5A2 2 0 0 1 17 20H7',
    dislike: 'M7 13V4H4v9zM7 13l4 7a2 2 0 0 0 2-2v-4h5a2 2 0 0 0 2-2.3l-1-5A2 2 0 0 0 17 4H7',
    update: 'M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14',   // a newer version, come down and ready
    up: 'M6 15l6-6 6 6',
    down: 'M6 9l6 6 6-6',
    deeper: 'M12 4v9M8 9.5l4 4 4-4M5 16l7 4 7-4',
    sideways: 'M4 8h11M12 5l3 3-3 3M20 16H9M12 13l-3 3 3 3',
    back: 'M9 7l-5 5 5 5M4 12h16',
    ad: 'M3 6h18v12H3zM7 15l2-6 2 6M7.7 13h2.6M14 9v6h1.5a3 3 0 0 0 0-6z',
    chart: 'M5 20V10M12 20V4M19 20v-7',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
    bookmark: 'M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z',
    history: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 8v4l3 2',
    link: 'M10.5 13.5a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1 1M13.5 10.5a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1-1',
    external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    // Where a video is from. Plain marks in the same line weight as the rest, each named in its tooltip.
    youtube: 'M5.5 6h13A2.5 2.5 0 0 1 21 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 15.5v-7A2.5 2.5 0 0 1 5.5 6z|!M10.2 9.3v5.4l4.7-2.7z',
    tiktok: 'M13 4v10.5a3.5 3.5 0 1 1-3.5-3.5M13 4c.4 2.7 2.2 4.4 4.8 4.7',
    facebook: 'M16.5 4h-1.8a3.2 3.2 0 0 0-3.2 3.2V20M8 11.5h7.5',
  };

  const NS = 'http://www.w3.org/2000/svg';
  function icon(name) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.dataset.name = name;
    for (const part of (ICONS[name] || '').split('|')) {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', part.replace(/^!/, ''));
      if (part.startsWith('!')) path.setAttribute('class', 'solid');
      svg.appendChild(path);
    }
    return svg;
  }

  // Puts the picture into every element that names one: <button data-icon="plus">.
  function hydrate(root = document) {
    for (const el of root.querySelectorAll('[data-icon]')) setIcon(el, el.dataset.icon);
  }
  function setIcon(el, name) {
    el.dataset.icon = name;
    const old = el.querySelector(':scope > svg');
    if (old && old.dataset.name === name) return;
    if (old) old.replaceWith(icon(name)); else el.prepend(icon(name));
  }

  // ---------- tooltips ----------
  // Any element with data-tip gets one: after a short wait under the mouse, at once on keyboard focus.
  // data-key adds the keyboard shortcut; data-tip-side says where it goes (below, unless told otherwise).

  let tipEl = null, tipFor = null, tipTimer = 0, tipSeenAt = 0;
  const tipBox = () => {
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.id = 'uiTip'; tipEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(tipEl); }
    return tipEl;
  };
  function showTip(el) {
    const text = el.dataset.tip;
    if (!text) return;
    const box = tipBox();
    box.textContent = text;
    if (el.dataset.key) { const k = document.createElement('kbd'); k.textContent = el.dataset.key; box.appendChild(k); }
    const r = el.getBoundingClientRect(), gap = 9;
    const w = box.offsetWidth, h = box.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    let side = el.dataset.tipSide || 'bottom';
    if (side === 'bottom' && r.bottom + gap + h > vh - 4) side = 'top';
    if (side === 'top' && r.top - gap - h < 4) side = 'bottom';
    if (side === 'left' && r.left - gap - w < 4) side = 'right';
    if (side === 'right' && r.right + gap + w > vw - 4) side = 'left';
    let x, y;
    if (side === 'left' || side === 'right') { x = side === 'left' ? r.left - gap - w : r.right + gap; y = r.top + r.height / 2 - h / 2; }
    else { x = r.left + r.width / 2 - w / 2; y = side === 'top' ? r.top - gap - h : r.bottom + gap; }
    box.style.transform = `translate(${Math.round(Math.max(4, Math.min(vw - w - 4, x)))}px, ${Math.round(Math.max(4, Math.min(vh - h - 4, y)))}px)`;
    box.classList.add('show');
    tipFor = el;
  }
  function hideTip() {
    clearTimeout(tipTimer);
    if (tipFor) tipSeenAt = performance.now();
    tipFor = null;
    if (tipEl) tipEl.classList.remove('show');
  }
  const tipTarget = e => (e.target instanceof Element ? e.target.closest('[data-tip]') : null);
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;   // a finger has no hover; the name is still read out to screen readers
    const el = tipTarget(e);
    if (el === tipFor) return;
    hideTip();
    if (!el) return;
    // Moving straight from one button to the next shows the next name without the wait.
    tipTimer = setTimeout(() => showTip(el), performance.now() - tipSeenAt < 400 ? 60 : 450);
  }, true);
  document.addEventListener('pointerout', e => { if (tipFor && !(e.relatedTarget instanceof Element && tipFor.contains(e.relatedTarget))) hideTip(); else if (!tipFor) clearTimeout(tipTimer); }, true);
  document.addEventListener('focusin', e => { const el = tipTarget(e); if (el && el.matches(':focus-visible')) { hideTip(); showTip(el); } }, true);
  document.addEventListener('focusout', hideTip, true);
  document.addEventListener('pointerdown', hideTip, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); }, true);
  document.addEventListener('scroll', hideTip, true);
  window.addEventListener('blur', hideTip);

  // ---------- a popup menu ----------
  // UI.menu(where, [{ icon, label, run, danger }]) where `where` is an element or { x, y }.

  let menuEl = null;
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  function menu(where, items) {
    closeMenu();
    hideTip();
    menuEl = document.createElement('div');
    menuEl.id = 'uiMenu';
    menuEl.setAttribute('role', 'menu');
    for (const item of items) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitem');
      if (item.danger) b.className = 'danger';
      b.append(icon(item.icon), item.label);
      b.addEventListener('click', () => { closeMenu(); item.run(); });
      menuEl.appendChild(b);
    }
    document.body.appendChild(menuEl);
    const w = menuEl.offsetWidth, h = menuEl.offsetHeight;
    let x, y;
    if (where instanceof Element) { const r = where.getBoundingClientRect(); x = r.right - w; y = r.bottom + 6; if (y + h > window.innerHeight - 6) y = r.top - 6 - h; }
    else { x = where.x; y = where.y; }
    menuEl.style.left = `${Math.max(6, Math.min(window.innerWidth - w - 6, x))}px`;
    menuEl.style.top = `${Math.max(6, Math.min(window.innerHeight - h - 6, y))}px`;
    menuEl.querySelector('button').focus({ preventScroll: true });
    menuEl.addEventListener('keydown', e => {
      const all = [...menuEl.querySelectorAll('button')], at = all.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); all[(at + 1) % all.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); all[(at - 1 + all.length) % all.length].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeMenu(); if (where instanceof Element) where.focus(); }
    });
  }
  document.addEventListener('pointerdown', e => { if (menuEl && !menuEl.contains(e.target)) closeMenu(); }, true);
  window.addEventListener('blur', closeMenu);
  window.addEventListener('resize', closeMenu);

  // ---------- a passing message, with one thing that can be done about it ----------
  // UI.toast('Deleted "Octopus"', { icon: 'undo', tip: 'Undo', run, ms: 6000, done }) -> { close }
  // `done` runs when the message goes away by itself (not when its button was used).

  let toastEl = null, toastTimer = 0, toastDone = null;
  function endToast(used) {
    clearTimeout(toastTimer);
    if (toastEl) toastEl.hidden = true;
    const done = toastDone;
    toastDone = null;
    if (done && !used) done();
  }
  function toast(text, { icon: name, tip, run, ms = 6000, done } = {}) {
    endToast(false);   // an earlier message that is still up is settled first
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.id = 'uiToast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = text;
    if (run) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ib flat';
      b.setAttribute('aria-label', tip);
      b.dataset.tip = tip;
      b.dataset.tipSide = 'top';
      b.appendChild(icon(name));
      b.addEventListener('click', () => { endToast(true); run(); });
      toastEl.appendChild(b);
    } else toastEl.style.paddingRight = '16px';
    toastEl.hidden = false;
    toastDone = done || null;
    toastTimer = setTimeout(() => endToast(false), ms);
    return { close: () => endToast(false) };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => hydrate()); else hydrate();
  return { icon, setIcon, hydrate, menu, closeMenu, toast, settleToast: () => endToast(false) };
})();
