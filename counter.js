/* Visitor counter: counts each new browser once, and shows the total on the Home page.
   Open the site once with ?me at the end of the address so your own device is never counted or re-counted. */
(function () {
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } };
  if (/[?&]me\b/.test(location.search)) set('owner', '1');
  if (location.hostname === 'localhost') return;
  const owner = get('owner') === '1';
  fetch('/api/views', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seen: owner ? 0 : get('seenRound'), owner })
  }).then((r) => r.json()).then((d) => {
    if (d.round) set('seenRound', d.round);
    if (!d.show) return;
    const p = document.createElement('p');
    p.id = 'views';
    p.textContent = d.count.toLocaleString() + (d.count === 1 ? ' visitor' : ' visitors');
    document.getElementById('home').appendChild(p);
  }).catch(() => { /* no counter is better than a broken page */ });
})();
