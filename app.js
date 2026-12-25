(function () {
  const D = window.SITE_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const chips = (a) => `<div class="chips">${a.map((x) => `<span>${x}</span>`).join('')}</div>`;

  /* ---------- images: auto-detect /images/<id>-1.ext, -2, -3 ... ---------- */
  const DIR = D.imageDir || 'images/';
  const EXTS = D.imageExts || ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'avif'];
  const MAXIMG = D.imageMax || 12;
  const probe = (url) => new Promise((res) => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = url; });
  const ALLEXTS = EXTS.concat(EXTS.map((e) => e.toUpperCase()));
  async function findImage(name) {
    const hits = await Promise.all(ALLEXTS.map((e) => probe(DIR + name + '.' + e)));
    const i = hits.indexOf(true);
    return i < 0 ? null : DIR + name + '.' + ALLEXTS[i];
  }
  // tolerates up to 2 missing numbers in a row (e.g. -1, -3, -4 still works)
  async function loadImages(id) {
    const out = [];
    let miss = 0;
    for (let n = 1; n <= MAXIMG && miss < 3; n++) {
      const u = await findImage(id + '-' + n);
      if (u) { out.push(u); miss = 0; } else miss++;
    }
    return out;
  }

  /* ---------- content ---------- */
  const WCOL = ['#f7c948', '#b79be0', '#f6a56b'];
  const slug = (t) => 'skill-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const roles = D.roles.map((r) => ({
    sec: 'roles', id: r.id, color: r.color, warm: !!r.warm, meta: r.dates,
    title: r.company || r.title, sub: r.company ? r.title : r.org,            // organisation leads, role underneath
    where: r.company && r.org && r.org !== r.company && r.org !== r.title ? r.org : '', venues: r.venues || [],
    short: r.short || r.org,
    list: r.points, listLabel: r.pointsLabel !== undefined ? r.pointsLabel : 'Achievements', chips: r.skills || [], chipsLabel: 'Skills', tags: r.tags || [], imgs: [], sites: r.sites || []
  }));
  const work = D.work.map((w, n) => ({
    sec: 'work', id: w.id, kind: w.kind, color: WCOL[n % 3], meta: w.kind + ' · ' + w.tag, title: w.title,
    desc: w.desc, chips: w.stack || [], chipsLabel: 'Built with', tags: w.stack || [], imgs: [],
    roleIds: w.roles || [], under: w.under || [], workIds: [],
    url: w.url, protect: w.protect, thumb: w.thumb, thumbFit: w.thumbFit, shot: w.shot,
    link: w.protect ? `<a class="pill solid" href="#" data-protect="${w.protect}">${w.cta || 'Request download ↓'}</a>`
      : w.url ? `<a class="pill solid" href="${w.url}" target="_blank" rel="noopener">${w.cta || 'Visit site ↗'}</a>` : ''
  }));
  const caps = D.capabilities.map((c, n) => ({
    sec: 'skills', id: slug(c.t), color: WCOL[n % 3], meta: 'Capability', title: c.t, desc: c.d, chips: [], tags: [], imgs: [],
    roleIds: c.roles || [], workIds: c.work || [], under: c.under || [], isCap: true
  }));
  const tools = D.toolkit.map((c, n) => ({
    sec: 'skills', id: slug(c.t), color: WCOL[n % 3], meta: 'Tool / skill', title: c.t, chips: [], tags: [], imgs: [],
    roleIds: c.roles || [], workIds: c.work || [], under: c.under || []
  }));
  const skills = caps.concat(tools);
  const SEC = {
    roles: { all: roles, shown: roles, track: $('#roles-track') },
    work: { all: work, shown: work, track: $('#work-track') },
    skills: { all: skills, shown: skills }
  };
  const byId = (sec, id) => SEC[sec].all.find((x) => x.id === id);
  const pick = (sec, ids) => ids.map((i) => byId(sec, i)).filter(Boolean);

  // one clickable chip per linked item (opens its pop-up)
  const lc = (x) => `<button class="lnk" data-open="${x.sec}:${x.id}">${x.short || x.title}</button>`;
  const plain = (a) => a.map((p) => `<span>${p}</span>`).join('');

  // the cross-links between roles, projects/tools and skills
  function groups(it) {
    const g = [], add = (label, items, p = []) => { if (items.length || p.length) g.push({ label, items, p }); };
    if (it.sec === 'roles') {
      add('Tools & projects built here', work.filter((w) => w.roleIds.includes(it.id)));
      add('Capabilities & skills it feeds', skills.filter((x) => x.roleIds.includes(it.id)));
    } else if (it.sec === 'work') {
      add('Built under', pick('roles', it.roleIds), it.under);
      add('Capabilities & skills used', skills.filter((x) => x.workIds.includes(it.id)));
    } else if (it.sec === 'skills') {
      add('Derived from roles', pick('roles', it.roleIds), it.under);
      add('Seen in projects & tools', pick('work', it.workIds));
    }
    return g;
  }

  /* ---------- project thumbnails ----------
     order: explicit thumb (file in /images or https URL) -> own images/<id>-1 -> automatic screenshot of the live url -> title tile */
  const SHOT_THUM = (u) => 'https://image.thum.io/get/width/700/crop/440/noanimate/' + u;
  const SHOT_MSHOT = (u) => 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(u) + '?w=700&h=440';
  const thumbList = (it) => {
    const out = [];
    if (it.thumb) out.push(/^https?:/.test(it.thumb) ? it.thumb : DIR + it.thumb);
    if (it.imgs && it.imgs[0]) out.push(it.imgs[0]);
    if (it.url) out.push(...(it.shot === 'mshots' ? [SHOT_MSHOT(it.url), SHOT_THUM(it.url)] : [SHOT_THUM(it.url), SHOT_MSHOT(it.url)]));
    return out;
  };
  const thumbHTML = (it) => {
    const list = thumbList(it);
    return `<div class="thumb${list.length && it.thumb && it.thumbFit === 'contain' ? ' logo' : ''}"><span class="tl">${it.title}</span>` +
      (list[0] ? `<img alt="" loading="lazy" src="${list[0]}">` : '') + '</div>';
  };
  // if an image fails or comes back blank, move on to the next source; if none work, the title tile stays
  function wireThumbs(S) {
    $$('.card', S.track).forEach((card) => {
      const it = S.shown[+card.dataset.i], im = $('.thumb img', card);
      if (!im) return;
      const box = im.parentNode, chain = thumbList(it).slice(1);
      const next = () => { const n = chain.shift(); box.classList.remove('logo', 'ok'); if (n) im.src = n; else im.remove(); };
      im.onerror = next;
      im.onload = () => { if (im.naturalWidth < (box.classList.contains('logo') ? 24 : 120)) next(); else box.classList.add('ok'); };
    });
  }

  function renderRail(sec) {
    const S = SEC[sec];
    S.track.innerHTML = S.shown.map((it, i) => {
      const via = it.sec === 'work' && (it.roleIds.length || it.under.length)
        ? `<p class="via">↳ ${pick('roles', it.roleIds).map((r) => r.short).concat(it.under).join(' · ')}</p>` : '';
      return `<button class="card${it.warm ? ' warm' : ''}" data-i="${i}" style="--c:${it.color}">${it.sec === 'work' ? thumbHTML(it) : ''}<span class="date">${it.meta}</span><h3>${it.title}</h3>` +
        (it.sub ? `<p class="org">${it.sub}</p>` : '') + (it.desc ? `<p class="d">${it.desc}</p>` : '') + via +
        chips(it.tags) + `<span class="more">View details →</span></button>`;
    }).join('');
    if (sec === 'work') { wireThumbs(S); spreadWork(); }
  }
  /* Projects: spread cards evenly over the rows, each row centred.
     Most per row: 5 on desktop (6 only when there are exactly 11 or 12), 4 on tablets, 2 on phones. */
  function spreadWork() {
    const track = SEC.work.track, cards = $$('.card', track), n = cards.length;
    const max = innerWidth <= 860 ? 2 : innerWidth < 1100 ? 4 : (n === 11 || n === 12) ? 6 : 5;
    const rows = Math.ceil(n / max), base = Math.floor(n / rows), extra = n % rows;
    $$('.br', track).forEach((b) => b.remove());
    track.style.setProperty('--n', Math.ceil(n / rows));
    for (let r = 0, i = 0; r < rows - 1; r++) {
      i += base + (r < extra ? 1 : 0);
      cards[i].insertAdjacentHTML('beforebegin', '<i class="br"></i>');
    }
  }
  renderRail('roles'); renderRail('work');
  addEventListener('resize', spreadWork);

  /* ---------- toolkit page: Technical / Hard skills / Soft skills, each with a line of proof (set in data.js) ---------- */
  const skFind = (t) => skills.find((x) => x.title === t);
  const skName = (n) => {
    const [title, label] = [].concat(n), x = skFind(title);
    return x ? `<button class="sk-n" data-open="skills:${x.id}">${label || title}</button>` : '';
  };
  const skRow = (r) => `<div class="sk"><h3>${r.items.map(skName).join('<i aria-hidden="true">·</i>')}</h3><p>${r.proof}</p></div>`;
  const kPanel = (i, title, k, bg, fg, rows) =>
    `<section class="kp fly" style="--i:${i};--k:${k}"><div><span class="kpill" style="background:${bg};color:${fg}">${title}</span></div>${rows.map(skRow).join('')}</section>`;
  const SP = D.skillsPage, also = SP.also.map(skFind).filter(Boolean);
  $('#cap-grid').innerHTML =
    kPanel(1, 'Technical', '#b79be0', '#5d3a99', '#fff', SP.tech) +
    kPanel(2, 'Hard skills', '#f7c948', '#f7c948', '#1f1a2b', SP.hard) +
    '<div class="kcol">' +
    kPanel(3, 'Soft skills', '#ee7c34', '#ee7c34', '#fff', SP.soft) +
    (also.length ? `<section class="kp kalso fly" style="--i:4;--k:#b79be0"><em>Also use</em><div class="chips">${also.map(lc).join('')}</div></section>` : '') +
    '</div>';

  /* ---------- education (+ English test rings once scores are filled in) ---------- */
  const eng = (D.english || []).filter((e) => e.score !== null && e.score !== undefined && e.score !== '');
  const ENG = [['#5d3a99', '#ece2fb'], ['#ee7c34', '#ffe6d4']], CIRC = 201.06;
  const ring = (e, i) => {
    const [c, t] = ENG[i % 2], d = Math.max(0, Math.min(1, e.score / e.max)) * CIRC;
    return `<div class="ring"><svg viewBox="0 0 84 84" role="img" aria-label="${e.t}: ${e.score} out of ${e.max}"><circle cx="42" cy="42" r="38" fill="${t}"/><circle cx="42" cy="42" r="32" fill="none" stroke="#fff" stroke-width="10"/><circle cx="42" cy="42" r="32" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${d.toFixed(1)} ${CIRC}" transform="rotate(-90 42 42)"/><circle cx="42" cy="42" r="26" fill="#fff"/><text x="42" y="43" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="${String(e.score).length > 3 ? 19 : 22}" font-weight="700" fill="#1f1a2b">${e.score}</text><text x="42" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="600" fill="#6d6578">OF ${e.max}</text></svg><span class="rname" style="background:${t}">${e.t}</span>${e.date ? `<span class="rdate">${e.date}</span>` : ''}</div>`;
  };
  $('#edu').innerHTML = D.education.map((e, i) =>
    `<div class="blk edu fly" style="--i:${i + 1}">${e.img ? `<div class="edu-img"><img src="images/${e.img}" alt="${e.s}" loading="lazy" onerror="this.parentNode.remove()"></div>` : ''}<span class="dt">${e.d}</span><h3>${e.t}</h3><div class="s">${e.s}</div><p>${e.n}</p></div>`).join('') +
    (eng.length ? `<div class="blk eng fly" style="--i:${D.education.length + 1}"><span class="engtag">English proficiency</span><div class="rings">${eng.map(ring).join('<i class="rsep"></i>')}</div></div>` : '');

  /* ---------- certificates, grouped by theme ---------- */
  const mono = (c) => `<span class="cm"><i>${(c.by || c.t)[0]}</i>${c.img ? `<img src="images/${c.img}" alt="Certificate: ${c.t}" loading="lazy" onerror="this.remove()">` : ''}</span>`;
  const zoom = (c) => c.img ? ` data-cert="${c.img}" title="Click to enlarge"` : '';
  const crow = (c) => `<div class="cr${c.img ? ' z' : ''}"${zoom(c)}>${mono(c)}<div class="ct"><b>${c.t}</b><small>${[c.by, c.date].filter(Boolean).join(' · ')}</small></div>${c.score ? `<span class="sc">${c.score}</span>` : ''}</div>`;
  const cgroup = (name, list) => {
    const nums = list.map((c) => parseFloat(c.score)).filter((n) => !isNaN(n));
    const range = nums.length ? `${Math.min(...nums).toFixed(1)}–${Math.max(...nums).toFixed(1)}%` : '';
    const span = list.length > 1 ? `${list[list.length - 1].date} – ${list[0].date}` : list[0].date;
    return `<div class="cgrp"><div class="cr">${mono(list[0])}<div class="ct"><b>${name}</b><small>${list.length} courses · ${span}</small></div>${range ? `<span class="sc">${range}</span>` : ''}</div>` +
      `<div class="cchips">${list.map((c) => `<button class="cchip"${zoom(c)}>${c.sh || c.t}</button>`).join('')}</div></div>`;
  };
  const cpanel = (g, title, k, bg, fg) => {
    const list = D.certs.filter((c) => c.g === g);
    if (!list.length) return '';
    const names = [...new Set(list.filter((c) => c.group).map((c) => c.group))];
    const body = names.map((n) => cgroup(n, list.filter((c) => c.group === n))).join('') + list.filter((c) => !c.group).map(crow).join('');
    return `<section class="cpanel fly" style="--i:4;--k:${k}"><div class="cph"><span style="background:${bg};color:${fg}">${title}</span><small>${list.length} certificate${list.length > 1 ? 's' : ''}</small></div>${body}</section>`;
  };
  $('#certs').innerHTML =
    `<div class="ccol">${cpanel('pm', 'Project management', '#b79be0', '#5d3a99', '#fff')}${cpanel('career', 'Career programs', '#f7c948', '#f7c948', '#1f1a2b')}</div>` +
    `<div class="ccol">${cpanel('vol', 'Volunteering & leadership', '#ee7c34', '#ee7c34', '#fff')}</div>`;
  /* ---------- credentials: short overview + Education / Certifications filters ---------- */
  const oEdu = D.education.map((e) =>
    `<div class="ov ov-u">${e.img ? `<img src="images/${e.img}" alt="${e.s}" onerror="this.remove()">` : ''}<div><span class="ov-dt">${e.d}</span><h3>${e.t}</h3><p class="ov-s">${e.s}</p><p class="ov-g">${e.n.split(' · ')[0]}</p></div></div>`).join('');
  const [oPm, oCareer, oVol] = [['pm', 'Project management', '#b79be0', '#5d3a99', '#fff'], ['career', 'Career programs', '#f7c948', '#f7c948', '#1f1a2b'], ['vol', 'Volunteering & leadership', '#ee7c34', '#ee7c34', '#fff']].map(([g, title, k, bg, fg]) => {
    const list = D.certs.filter((c) => c.g === g);
    if (!list.length) return '';
    const seen = new Set();
    const rows = list.map((c) => {
      if (!c.group) return `<li><button${zoom(c)}>${c.t}</button></li>`;
      if (seen.has(c.group)) return '';
      seen.add(c.group);
      return `<li><button data-cred="certs">${c.group} <small>${list.filter((x) => x.group === c.group).length} courses</small></button></li>`;
    }).join('');
    return `<div class="ov ov-c" style="--k:${k}"><span class="kpill" style="background:${bg};color:${fg}">${title}</span><ul>${rows}</ul></div>`;
  });
  // two columns under the two universities: (project management + career) beside volunteering
  $('#cred-all').innerHTML = `<div class="ov-row">${oEdu}</div><div class="ov-row ov-certs"><div class="ov-col">${oPm}${oCareer}</div><div class="ov-col">${oVol}</div></div>`;
  // put this heading on the same line as the Projects heading (moving up only if the overview needs the room)
  function alignCred() {
    const p = $('#credentials'), ref = $('#work .head');
    p.style.removeProperty('--cred-top');
    if (innerWidth <= 860) return;
    const css = getComputedStyle(p), base = parseFloat(css.paddingTop);
    const room = p.clientHeight - $('.wide', p).offsetHeight - parseFloat(css.paddingBottom);
    const work = $('#work');
    const refTop = ref.getBoundingClientRect().top - work.getBoundingClientRect().top + work.scrollTop;
    const top = Math.max(base - 8, Math.min(refTop, room));
    p.style.setProperty('--cred-top', top + 'px');
  }
  let credTop = '';
  addEventListener('resize', () => { showCred('all'); });
  function showCred(v) {
    $$('#cred-filters button').forEach((b) => { b.classList.toggle('on', b.dataset.c === v); b.setAttribute('aria-pressed', b.dataset.c === v); });
    $$('#credentials .cred-view').forEach((d) => (d.hidden = d.dataset.view !== v));
    $('#credentials').scrollTop = 0;
    // measured on the overview only, so the heading does not jump between filters
    if (v === 'all') { alignCred(); credTop = $('#credentials').style.getPropertyValue('--cred-top'); }
    else if (credTop) $('#credentials').style.setProperty('--cred-top', credTop);
  }
  $('#credentials').addEventListener('click', (e) => {
    const b = e.target.closest('[data-c], [data-cred]');
    if (b) showCred(b.dataset.c || b.dataset.cred);
  });
  $('#s-mail').href = 'mailto:' + D.email;
  /* email button: a small menu to copy the address or start a new draft */
  (() => {
    const btn = $('#s-mail');
    const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const COPY = ic('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>');
    const DONE = ic('<path d="M20 6 9 17l-5-5"/>');
    const PEN = ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>');
    const menu = document.createElement('div');
    menu.id = 'mail-menu'; menu.hidden = true;
    menu.innerHTML = `<button type="button" class="mm-copy">${COPY}<span><b aria-live="polite">Copy email address</b><small>${D.email}</small></span></button>` +
      `<a class="mm-write" href="mailto:${D.email}">${PEN}<span><b>Write an email</b><small>Opens a new draft to me</small></span></a>`;
    document.body.appendChild(menu);
    const copyBtn = $('.mm-copy', menu);
    let timer;
    btn.setAttribute('aria-expanded', 'false');
    const setCopy = (icon, label) => { $('svg', copyBtn).outerHTML = icon; $('b', copyBtn).textContent = label; };
    const close = () => {
      if (menu.hidden) return;
      clearTimeout(timer); menu.hidden = true; btn.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false');
    };
    const open = () => {
      clearTimeout(timer); setCopy(COPY, 'Copy email address'); copyBtn.classList.remove('done');
      menu.hidden = false; btn.classList.add('menu-open'); btn.setAttribute('aria-expanded', 'true');
      // centred under the button, kept inside the screen on phones
      const r = btn.getBoundingClientRect(), w = menu.offsetWidth, mid = r.left + r.width / 2;
      const left = Math.max(8, Math.min(mid - w / 2, innerWidth - w - 8));
      menu.style.left = left + 'px'; menu.style.top = r.bottom + 12 + 'px';
      menu.style.setProperty('--arrow', mid - left + 'px');
    };
    // older browsers, or when the clipboard is blocked
    const oldCopy = () => {
      const t = document.createElement('textarea');
      t.value = D.email; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      t.remove();
      return ok;
    };
    btn.addEventListener('click', (e) => { e.preventDefault(); menu.hidden ? open() : close(); });
    copyBtn.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(D.email); } catch (e) { ok = oldCopy(); }
      setCopy(ok ? DONE : COPY, ok ? 'Copied!' : 'Couldn’t copy, select it below');
      copyBtn.classList.toggle('done', ok);
      clearTimeout(timer);
      if (ok) timer = setTimeout(close, 1400);
    });
    $('.mm-write', menu).addEventListener('click', () => setTimeout(close, 0));
    // close on an outside click, Esc, or as soon as the page moves
    document.addEventListener('click', (e) => { if (!menu.contains(e.target) && !btn.contains(e.target)) close(); }, true);
    addEventListener('keydown', (e) => { if (['Escape', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(e.key)) close(); });
    ['resize', 'wheel', 'touchmove', 'hashchange'].forEach((ev) => addEventListener(ev, close, { passive: true }));
    document.addEventListener('scroll', close, true);
  })();
  $('#s-in').href = D.linkedin;
  if (!D.resume) $('#resume-btn').remove();
  if (D.hero && D.hero.now) $('#now').innerHTML = `<small>${D.hero.now[0]}</small><b>${D.hero.now[1]}</b><span>${D.hero.now[2]}</span>`;

  /* cover photos: images/profile-1.ext and images/hero-accent-1.ext */
  $$('.frame[data-img]').forEach(async (f) => {
    const u = await findImage(f.dataset.img + '-1');
    if (!u) return;
    const im = new Image(); im.alt = ''; im.src = u; f.appendChild(im);
  });

  /* ---------- floating images behind the rails ---------- */
  /* Floating photos live in the empty gutters either side of the content column and re-flow on resize.
     When a screen is too narrow to have gutters they simply sit behind the cards (content always paints on top). */
  const FL = [];
  function layoutFloaters() {
    const vw = innerWidth, vh = innerHeight;
    const pad = Math.min(72, Math.max(20, vw * .05)), cw = Math.min(1040, vw - 2 * pad), g = (vw - cw) / 2;
    FL.forEach(({ els }) => {
      if (g < 78) { els.forEach((d) => (d.style.display = 'none')); return; } // no empty margins on small screens, so no floating photos there
      const size = Math.min(128, g - 22);
      const rows = Math.max(1, Math.min(4, Math.ceil(els.length / 2)));
      const y0 = 118, y1 = vh - 104 - size, step = rows > 1 ? (y1 - y0) / (rows - 1) : 0;
      els.forEach((d, k) => {
        const left = k % 2 === 0, row = Math.floor(k / 2) % rows, stag = (row % 2) * size * .18;
        const x = left ? (g - size) / 2 + stag : vw - g + (g - size) / 2 - stag;
        const y = rows > 1 ? y0 + row * step + (left ? 0 : step * .35) : y0 + (left ? 0 : (y1 - y0) * .5);
        d.style.cssText = `left:${x}px;top:${Math.max(y0, Math.min(y, y1))}px;--s:${size}px;--c:${d.dataset.c};--d:${5 + (k % 4) * 1.3}s;--dl:-${k * 0.9}s`;
      });
    });
  }
  function floaters(sec) {
    const box = $(`[data-float="${sec}"]`);
    const items = SEC[sec].all.filter((x) => x.imgs.length);
    const pool = [];
    for (let j = 0; j < MAXIMG; j++) items.forEach((it) => { if (it.imgs[j]) pool.push({ u: it.imgs[j], c: it.color }); });
    const els = pool.slice(0, 8).map((p) => {
      const d = document.createElement('div');
      d.className = 'fl'; d.dataset.c = p.c;
      d.innerHTML = '<i class="bgc"></i>';
      const im = new Image(); im.alt = '';
      im.onload = () => { d.appendChild(im); d.classList.add('on'); };
      im.src = p.u;
      box.appendChild(d);
      return d;
    });
    FL.push({ box, els });
    layoutFloaters();
  }
  addEventListener('resize', layoutFloaters);
  const ready = Promise.all([...roles, ...work].map(async (it) => { it.imgs = await loadImages(it.id); }));
  ready.then(() => { floaters('roles'); floaters('work'); if (work.some((w) => !w.thumb && w.imgs[0])) renderRail('work'); });

  /* ---------- detail pop-up ---------- */
  const veil = $('#veil'), modal = $('#modal'), lb = $('#lb');
  const PAL = ['#5d3a99', '#f7c948', '#ee7c34', '#e5604d', '#b79be0', '#f6a56b'];
  const W_SEQ = [1, .74, .92, .68, .86, .7];
  let P = { sec: 'roles', i: 0, list: roles };
  const gateOn = () => { const g = document.getElementById('gate'); return !!g && g.classList.contains('on'); };
  const popOpen = () => veil.classList.contains('on') || lb.classList.contains('on') || gateOn();

  const textHTML = (it) =>
    `<span class="date">${it.meta}</span><h2>${it.title}</h2>` +
    (it.sub ? `<p class="org">${it.sub}</p>` : '') +
    (it.where ? `<p class="pdesc">${it.where}</p>` : '') +
    (it.venues && it.venues.length ? `<div class="venues">${it.venues.map((v) => `<div><i></i><p><b>${v.n}</b><span>${v.r}</span></p>${v.d ? `<em>${v.d}</em>` : ''}</div>`).join('')}</div>` : '') +
    (it.desc ? `<p class="pdesc">${it.desc}</p>` : '') +
    (it.link ? `<div class="btns plink">${it.link}</div>` : '') +
    (it.list && it.list.length ? `${it.listLabel ? `<h4>${it.listLabel}</h4>` : ''}<ul${it.listLabel ? '' : ' class="nolabel"'}>${it.list.map((a) => `<li>${a}</li>`).join('')}</ul>` : '') +
    (it.chips.length ? `<h4>${it.chipsLabel}</h4>${chips(it.chips)}` : '') +
    (it.sites && it.sites.length ? `<h4>Websites:</h4><ul class="sites">${it.sites.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label} ↗</a><br><small>${s.url}</small></li>`).join('')}</ul>` : '') +
    groups(it).map((g) => `<h4>${g.label}</h4><div class="chips">${g.items.map(lc).join('')}${plain(g.p)}</div>`).join('');

  function build() {
    const list = P.list, it = list[P.i], IM = it.imgs, n = IM.length, n0 = n > 0;
    const nav = list.length > 1
      ? `<div class="rnav${n0 ? '' : ' solo'}" style="--nw:${n0 ? 'var(--wc)' : '100%'}"><button id="rp" aria-label="Previous">←</button><b>${P.i + 1} / ${list.length}</b><button id="rn" aria-label="Next">→</button></div>` : '';
    const vw = innerWidth, vh = innerHeight;
    if (vw < 860) {
      // phones: a full-width bottom sheet; photos become a small tap-to-enlarge row above the text
      const strip = n0 ? `<div class="pstrip">${IM.slice(0, 5).map((u, i) => `<button class="pth" data-i="${i}" aria-label="Open image ${i + 1}" style="border-color:${PAL[i % 6]}"><img src="${u}" alt=""></button>`).join('')}</div>` : '';
      modal.style.width = '100%'; modal.style.height = '';
      modal.innerHTML = `<div class="text solo sheet">${strip}${textHTML(it)}</div>${nav}<button class="x" id="close" aria-label="Close">✕</button>`;
      $$('.pth', modal).forEach((b) => {
        b.onclick = () => { lb.innerHTML = `<img src="${IM[+b.dataset.i]}" alt="">`; lb.classList.add('on'); };
      });
    } else if (!n) {
      modal.style.width = Math.min(560, vw - 24) + 'px'; modal.style.height = '';
      modal.innerHTML = `<div class="text solo">${textHTML(it)}</div>${nav}<button class="x" id="close" aria-label="Close">✕</button>`;
    } else {
      const Wmax = Math.min(980, vw - 24), Hmax = Math.min(580, vh * .9), Wc = Wmax * .46;
      const w = [], f = [];
      for (let i = 0; i < n; i++) { w.push(W_SEQ[i % 6]); f.push(i === 0 || i === n - 1 ? 0 : [.34, .08][(i - 1) % 2]); }
      const h = w.map((x, i) => x * Math.sqrt(1 - f[i] * f[i])), yc = [w[0]];
      let y = w[0];
      for (let i = 0; i < n - 1; i++) { y += h[i] + h[i + 1] - .34 * Math.min(h[i], h[i + 1]); yc.push(y); }
      const T = yc[n - 1] + w[n - 1];
      const M = Math.max(...w.map((x, i) => x * (1 - f[i]))), Pm = Math.max(...w.map((x, i) => x * (1 + f[i])));
      const ov = 18, s = Math.min(Hmax / (T + .1), (Wmax - Wc + ov) / (M + Pm + .1));
      const xs = Wc - ov + M * s, Wt = Wc - ov + (M + Pm + .1) * s, Ht = T * s;
      modal.style.width = Wt + 'px'; modal.style.height = Ht + 'px'; modal.style.setProperty('--wc', (Wc - 10) + 'px');
      let pics = '';
      for (let i = 0; i < n; i++) {
        const R = s * w[i], cx = xs + f[i] * R, cy = yc[i] * s, rb = R, rp = R * .97, o = .09 * R;
        pics += `<div class="pic bg" style="background:${PAL[i % 6]};left:${cx + o - rb}px;top:${cy + o - rb}px;width:${2 * rb}px;height:${2 * rb}px"></div>` +
          `<button class="pic ph" data-i="${i}" aria-label="Open image ${i + 1}" style="left:${cx - rp}px;top:${cy - rp}px;width:${2 * rp}px;height:${2 * rp}px"><img src="${IM[i]}" alt=""></button>`;
      }
      modal.innerHTML = `<div class="pbox" style="width:${Wc}px;height:${Ht}px"></div>${pics}<div class="text" style="width:${Wc}px">${textHTML(it)}</div>${nav}<button class="x" id="close" aria-label="Close">✕</button>`;
      $$('.ph', modal).forEach((b) => {
        b.onclick = () => { lb.innerHTML = `<img src="${IM[+b.dataset.i]}" alt="">`; lb.classList.add('on'); };
      });
    }
    $('#close').onclick = closePop;
    if ($('#rp')) { $('#rp').onclick = () => goPop(-1); $('#rn').onclick = () => goPop(1); }
  }
  function goPop(d) {
    const len = P.list.length;
    P.i = (P.i + d + len) % len;
    build();
    modal.animate([{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function openPop(sec, i, list) { ready.then(() => { P = { sec, i, list: list || SEC[sec].shown }; build(); veil.classList.add('on'); }); }
  function openId(sec, id) {
    const L = SEC[sec].all, i = L.findIndex((x) => x.id === id);
    if (i < 0) return;
    const was = popOpen();
    openPop(sec, i, L);
    if (was) ready.then(() => modal.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }));
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (!o) return;
    e.preventDefault();
    const k = o.dataset.open, c = k.indexOf(':');
    openId(k.slice(0, c), k.slice(c + 1));
  });
  function closePop() { veil.classList.remove('on'); }
  veil.onclick = (e) => { if (e.target === veil) closePop(); };
  lb.onclick = () => lb.classList.remove('on');
  document.addEventListener('click', (e) => { // certificate thumbnails open bigger
    const t = e.target.closest('[data-cert]');
    if (!t) return;
    lb.innerHTML = `<img src="images/${t.dataset.cert}" alt="">`; lb.classList.add('on');
  });
  addEventListener('resize', () => veil.classList.contains('on') && build());
  let tx0 = null;
  modal.addEventListener('touchstart', (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
  modal.addEventListener('touchend', (e) => {
    if (tx0 === null) return;
    const d = e.changedTouches[0].clientX - tx0; tx0 = null;
    if (Math.abs(d) > 60) goPop(d < 0 ? 1 : -1);
  }, { passive: true });
  let wl = 0;
  modal.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30 && Date.now() - wl > 500) { wl = Date.now(); goPop(e.deltaX > 0 ? 1 : -1); }
  }, { passive: true });

  /* ---------- protected downloads (résumé + studio file) ----------
     Résumé: name + email -> the file downloads at once.
     Studio: name + email -> I am emailed a personal code -> I reply with it -> the visitor unlocks the file.
     Every request is also saved to my private leads file (see /api). */
  const GATE = {
    resume: { label: 'Résumé', file: 'Gopika-Gopan-Resume.pdf', instant: true, btn: 'Download résumé',
      intro: 'Tell me who you are and the résumé downloads straight away.', purposeLabel: 'Role you’re hiring for (optional)' },
    studio: { label: 'Export Connect Post Studio', file: 'Export_Connect_Post_Studio.html', instant: false, btn: 'Request access',
      intro: 'Tell me who you are and I’ll reply with a code that unlocks the download.',
      note: '<b>Protected tool.</b> Built as an internal Export Connect tool and shared here with the company’s permission, so access is by request.', purposeLabel: 'What would you like to use it for? (optional)' }
  };
  const ss = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const gateEl = document.createElement('div');
  gateEl.className = 'gate'; gateEl.id = 'gate';
  document.body.appendChild(gateEl);
  let gateId = null;
  const gid = (x) => document.getElementById(x);
  function closeGate() { gateEl.classList.remove('on'); gateId = null; }
  gateEl.addEventListener('click', (e) => { if (e.target === gateEl || e.target.closest('[data-gate-close]')) closeGate(); });

  const gStatus = (t, k) => { const s = gid('gs'); if (s) { s.textContent = t; s.dataset.k = k || ''; } };
  const saveBlob = (blob, name) => {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const fallback = () => `Something went wrong. Please email me at ${D.email} and I’ll send it over.`;

  function gateFrame(id, inner) {
    const g = GATE[id]; gateId = id;
    gateEl.innerHTML = `<div class="gbox" role="dialog" aria-modal="true" aria-labelledby="g-t">
      <button class="gx" data-gate-close aria-label="Close">✕</button>
      <span class="date">${g.instant ? 'Instant download' : 'Shared by request'}</span>
      <h2 id="g-t">${g.label}</h2>${inner}</div>`;
    gateEl.classList.add('on');
  }

  /* step 1: who are you? */
  function showRequest(id) {
    const g = GATE[id];
    gateFrame(id, `${g.note ? `<p class="gcallout">${g.note}</p>` : ''}<p class="gp">${g.intro}</p>
      <form class="gform" id="gform" autocomplete="on">
        <div class="fld"><label for="gname">Your name</label><input id="gname" name="name" required maxlength="100" autocomplete="name"></div>
        <div class="fld"><label for="gmail">Your email</label><input id="gmail" name="email" type="email" required maxlength="254" autocomplete="email"></div>
        <div class="fld"><label for="gorg">Organisation (optional)</label><input id="gorg" name="org" maxlength="200" autocomplete="organization"></div>
        <div class="fld"><label for="gpur">${g.purposeLabel}</label><input id="gpur" name="purpose" maxlength="500"></div>
        <div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <button class="pill solid" id="gbtn" type="submit">${g.btn}</button>
        <p class="gs" id="gs" role="status"></p>
        <p class="gnote">I only use your details to reply to you and to keep a record of who has asked.</p>
        ${g.instant ? '' : '<button type="button" class="glink" id="ghave">I already have a code</button>'}
      </form>`);
    setTimeout(() => { const i = gid('gname'); if (i) i.focus(); }, 60);
    if (!g.instant) gid('ghave').onclick = () => showCode(id, gid('gmail').value, false);
    gid('gform').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target), btn = gid('gbtn'), email = String(fd.get('email') || '').trim();
      btn.disabled = true; gStatus('Sending…');
      try {
        const r = await post('/api/request-code', { file: id, name: fd.get('name'), email, org: fd.get('org'), purpose: fd.get('purpose'), website: fd.get('website') });
        if ((r.headers.get('content-type') || '').includes('application/json')) {
          const j = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(j.error || fallback());
          ss.set('gate-email', email);
          if (!g.instant) { showCode(id, email, true); return; }
          gStatus('Thanks!', 'ok');
        } else {
          if (!r.ok) throw new Error(fallback());
          saveBlob(await r.blob(), g.file);
          gStatus('Thanks! Your download has started.', 'ok');
        }
      } catch (err) { gStatus(err.message || fallback(), 'err'); }
      btn.disabled = false;
    };
  }

  /* step 2 (studio only): enter the code I sent back */
  function showCode(id, email, sent) {
    const g = GATE[id];
    gateFrame(id, `<p class="gp" id="gp"></p>
      <form class="gform" id="gform">
        <div class="fld"><label for="gmail2">Your email</label><input id="gmail2" type="email" required maxlength="254" autocomplete="email"></div>
        <div class="fld"><label for="gcode">Access code</label><input id="gcode" inputmode="numeric" autocomplete="one-time-code" maxlength="12" placeholder="0000 0000" required></div>
        <button class="pill solid" id="gbtn" type="submit">Unlock download</button>
        <p class="gs" id="gs" role="status"></p>
        <p class="gnote">No code yet? Email me at <a href="mailto:${D.email}?subject=${encodeURIComponent('Access code: ' + g.label)}">${D.email}</a>.</p>
        <button type="button" class="glink" id="gback">Back to the request form</button>
      </form>`);
    gid('gp').textContent = sent
      ? 'Request sent. I’ll reply to that address with your code. You can close this window and come back with “I already have a code”.'
      : 'Enter the email you used for your request and the code I sent you.';
    gid('gmail2').value = email || ss.get('gate-email') || '';
    setTimeout(() => { const i = gid('gcode'); if (i) i.focus(); }, 60);
    gid('gback').onclick = () => showRequest(id);
    gid('gform').onsubmit = async (e) => {
      e.preventDefault();
      const btn = gid('gbtn');
      btn.disabled = true; gStatus('Checking…');
      try {
        const r = await post('/api/download', { file: id, email: gid('gmail2').value.trim(), code: gid('gcode').value.replace(/\D/g, '') });
        if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || fallback()); }
        saveBlob(await r.blob(), g.file);
        gStatus('Unlocked. Your download has started.', 'ok');
      } catch (err) { gStatus(err.message || fallback(), 'err'); }
      btn.disabled = false;
    };
  }

  document.addEventListener('click', (e) => {
    const p = e.target.closest('[data-protect]');
    if (!p || !GATE[p.dataset.protect]) return;
    e.preventDefault();
    showRequest(p.dataset.protect);
  });

  /* ---------- sections, nav, roaming shapes ---------- */
  const panels = $$('.panel');
  const N = panels.length;
  let cur = 0, lock = false;
  panels.forEach((p, i) => { const n = $('.no', p); if (n) n.textContent = '№ ' + String(i + 1).padStart(2, '0'); });
  $('#tot').textContent = String(N).padStart(2, '0');

  $('#nav').innerHTML = panels.map((p, i) => `<button data-go="${i}"><span class="nl">${p.dataset.title}</span><span class="ns">${p.dataset.short || p.dataset.title}</span></button>`).join('');
  $('#dots').innerHTML = panels.map((p, i) => `<i data-go="${i}" title="${p.dataset.title}"></i>`).join('');

  // x,y (vw/vh) + rotation for shapes a..e on each section
  const PS = [
    [[62,-8,0],[-5,70,0],[88,62,0],[48,86,20],[93,15,0]],
    [[-12,40,0],[80,-6,0],[40,88,0],[92,30,45],[6,12,0]],
    [[70,50,0],[10,78,0],[-6,-8,0],[55,8,30],[94,86,0]],
    [[20,-18,0],[88,70,0],[60,80,0],[6,50,60],[75,8,0]],
    [[75,-14,0],[-4,30,0],[30,84,0],[94,50,15],[50,6,0]],
    [[-10,60,0],[60,-4,0],[86,74,0],[25,10,70],[10,90,0]]
  ];
  const shapes = $$('.sh');
  const place = (i) => (PS[i] || PS[0]).forEach((p, k) => {
    shapes[k].style.transform = `translate(${p[0]}vw,${p[1]}vh) rotate(${p[2]}deg)`;
  });

  let needQuiet = false; // after a page change, ignore wheel events until the previous swipe's inertia has died away
  function go(n, force) {
    n = Math.max(0, Math.min(N - 1, n));
    if ((n === cur && !force) || lock) return;
    lock = true; setTimeout(() => (lock = false), 850);
    panels.forEach((p, i) => {
      p.classList.toggle('on', i === n);
      p.classList.toggle('before', i < n);
      p.classList.toggle('after', i > n);
    });
    cur = n; needQuiet = true;
    $$('#nav button').forEach((b, i) => b.classList.toggle('on', i === n));
    $$('#dots i').forEach((b, i) => b.classList.toggle('on', i === n));
    $('#cur').textContent = String(n + 1).padStart(2, '0');
    panels[n].scrollTop = 0;
    cancelAnimationFrame(wRaf); wRaf = 0; // stop any eased wheel-scroll from the previous page
    place(n);
    if (panels[n].id === 'credentials') showCred('all'); // always open on the overview
    history.replaceState(null, '', '#' + panels[n].id);
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go]');
    if (t) { e.preventDefault(); go(+t.dataset.go); }
  });
  $('#prev').onclick = () => go(cur - 1);
  $('#next').onclick = () => go(cur + 1);

  /* ---------- input: wheel, keys, touch ---------- */
  /* Scrolling never depends on what is under the cursor: the current page is always the thing that scrolls. */
  function canScroll(dir) {
    const el = panels[cur];
    if (!el) return false;
    const max = el.scrollHeight - el.clientHeight;
    return (dir > 0 && el.scrollTop < max - 2) || (dir < 0 && el.scrollTop > 2);
  }
  let wTarget = 0, wRaf = 0;
  function wheelScroll(dy) {
    const el = panels[cur], max = el.scrollHeight - el.clientHeight;
    if (!wRaf) wTarget = el.scrollTop;
    wTarget = Math.max(0, Math.min(max, wTarget + dy));
    if (wRaf) return;
    const step = () => {
      const p = panels[cur], diff = wTarget - p.scrollTop;
      if (Math.abs(diff) < 1) { p.scrollTop = wTarget; wRaf = 0; return; }
      p.scrollTop += diff * 0.28;
      wRaf = requestAnimationFrame(step);
    };
    wRaf = requestAnimationFrame(step);
  }

  /* A page taller than the screen scrolls first; reaching its end never flips the page.
     A separate, fresh scroll / swipe / key press at the end is needed to move on. */
  const overflows = () => { const p = panels[cur]; return !!p && p.scrollHeight - p.clientHeight > 4; };
  let acc = 0, accT, lastWheel = 0, edgeOk = false, lastKey = 0;
  addEventListener('wheel', (e) => {
    if (popOpen()) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!d) return;
    const now = performance.now(), gap = now - lastWheel;
    lastWheel = now;
    e.preventDefault(); // always handled here, so it behaves the same over cards, text, images or empty space
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && canScroll(Math.sign(d))) {
      edgeOk = false;
      const px = e.deltaMode === 1 ? d * 16 : e.deltaMode === 2 ? d * panels[cur].clientHeight : d;
      wheelScroll(px);
      return;
    }
    if (needQuiet) { if (gap > 400) needQuiet = false; else { acc = 0; return; } } // still the same swipe's momentum
    if (gap > 380) edgeOk = true;            // a new gesture started while at the page edge
    if (overflows() && !edgeOk) { acc = 0; return; } // still the same gesture / inertia that reached the end
    acc += d; clearTimeout(accT); accT = setTimeout(() => (acc = 0), 160);
    if (Math.abs(acc) > 60) { go(cur + Math.sign(acc)); acc = 0; edgeOk = false; }
  }, { passive: false });

  addEventListener('keydown', (e) => {
    const k = e.key;
    if (gateOn()) { if (k === 'Escape') closeGate(); return; }
    if (popOpen()) {
      if (lb.classList.contains('on')) { if (k === 'Escape') lb.classList.remove('on'); return; }
      if (k === 'Escape') closePop();
      else if (k === 'ArrowRight') { e.preventDefault(); goPop(1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); goPop(-1); }
      return;
    }
    if (e.repeat && ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); return; } // holding a key must not skip pages
    const vert = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }[k];
    if (vert && overflows()) {
      const p = panels[cur], atEnd = vert > 0 ? p.scrollTop >= p.scrollHeight - p.clientHeight - 2 : p.scrollTop <= 2;
      e.preventDefault();
      const now = performance.now();
      if (!atEnd) { p.scrollBy({ top: vert * (k === 'ArrowDown' || k === 'ArrowUp' ? 90 : p.clientHeight * .8), behavior: 'smooth' }); lastKey = now; return; }
      if (e.repeat || now - lastKey < 450) { lastKey = now; return; } // extra, separate press needed at the end
      lastKey = now; go(cur + vert); return;
    }
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0); else if (k === 'End') go(N - 1);
  });

  let tx, ty, tt, tTop = 0;
  addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; tt = e.target; tTop = panels[cur] ? panels[cur].scrollTop : 0; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (popOpen()) return;
    const dx = tx - e.changedTouches[0].clientX, dy = ty - e.changedTouches[0].clientY;
    const horiz = Math.abs(dx) > Math.abs(dy);
    const d = horiz ? dx : dy;
    if (Math.abs(d) < 60) return;
    if (!horiz && canScroll(Math.sign(d))) return;
    if (!horiz && overflows() && Math.abs(panels[cur].scrollTop - tTop) > 2) return; // this swipe was scrolling the page; swipe again to move on
    go(cur + Math.sign(d));
  }, { passive: true });

  /* ---------- grids: card clicks ---------- */
  $$('.g3[data-sec]').forEach((g) => g.addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (c) openPop(g.dataset.sec, +c.dataset.i);
  }));

  /* ---------- boot ---------- */
  const start = Math.max(0, panels.findIndex((p) => '#' + p.id === location.hash));
  panels.forEach((p, i) => p.classList.add(i > start ? 'after' : 'before'));
  place(start);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    cur = -1; go(start, true);
  }));
})();
