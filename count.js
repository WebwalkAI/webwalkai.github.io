// Counting on the two public pages: the page that plays a feed from a link, and the page where Webwalk
// can be had. It answers two questions: do links get opened, and does anybody then want the app.
//
// What is counted is that something happened ("a link was opened", "its last video was reached"), by a
// short fixed name. What is never sent: the link, the feed's name, any video, an address somebody typed,
// or anything that tells one visitor from another. There are no cookies and nothing is kept in the
// browser. Of the place a visitor came from, only the site's name is passed on, never the page.
//
// A count is a request for a one-dot picture from the counting service (GoatCounter). None of their
// code runs on our pages. Nothing is sent from the app, from a copy of the page on this computer, from
// a page shown inside another page, or from a browser that asks not to be followed.
window.COUNT = (() => {
  // Where counts go: Webwalk's account at GoatCounter. With this empty, nothing is sent.
  const AT = 'https://webwalk.goatcounter.com/count';
  const NAME = /^[a-z][a-z-]{1,39}$/;
  const asked = [];   // every count asked for on this page, sent or not (the checks read it)

  const host = location.hostname;
  const local = !host || /^(localhost$|127\.|10\.|192\.168\.|\[)/.test(host) || /\.(localhost|test)$/.test(host);
  const framed = (() => { try { return window.top !== window; } catch { return true; } })();
  const declined = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const live = () => /^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/.test(AT) && location.protocol === 'https:' && !local && !framed && !declined;

  // The site the visitor came from, as "https://t.co": its name, and nothing of the page there.
  function cameFrom() {
    try {
      const from = new URL(document.referrer);
      return from.hostname && from.hostname !== host ? `${from.protocol}//${from.hostname}`.slice(0, 100) : '';
    } catch { return ''; }
  }

  // The whole of what one count sends: its name, that it is an event and not a page, a few random
  // letters so that no cache answers in the service's place, and the site come from when there is one.
  function address(name, base = AT, from = '') {
    const said = new URLSearchParams({ p: name, e: 'true', rnd: Math.random().toString(36).slice(2, 10) });
    if (from) said.set('r', from);
    return `${base}?${said}`;
  }

  // Each name counts once for a page, however often the thing happens on it.
  function count(name, { from = false } = {}) {
    if (!NAME.test(name) || asked.includes(name)) return;
    asked.push(name);
    if (!live()) return;
    const dot = new Image();
    dot.referrerPolicy = 'origin';
    dot.src = address(name, AT, from ? cameFrom() : '');
  }

  return { count, address, asked, live };
})();
