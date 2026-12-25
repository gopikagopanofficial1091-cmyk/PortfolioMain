// Visitor counter. Kept in views.json in the private leads repo:  { "count": 0, "show": true, "round": 1 }
//   Reset:  set "count" to 0. Also raise "round" by 1 if devices already counted should count again.
//   Hide:   set "show" to false (counting carries on quietly).
// Only the number is stored: no names, IP addresses or locations.
const { allow, ipOf } = require('./_lib');

const BOTS = /bot|crawl|spider|preview|headless|lighthouse|slurp|facebookexternalhit|curl|wget/i;

async function counter(add) {
  const repo = process.env.LEADS_REPO, token = process.env.GITHUB_TOKEN;
  if (!repo || !token) throw new Error('counter not set up');
  const branch = process.env.LEADS_BRANCH || 'main';
  const url = `https://api.github.com/repos/${repo}/contents/views.json`;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-views', 'Content-Type': 'application/json' };
  for (let i = 0; i < 4; i++) {
    let sha, data = { count: 0, show: false, round: 1 };
    const g = await fetch(`${url}?ref=${encodeURIComponent(branch)}`, { headers });
    if (g.status === 200) { const j = await g.json(); sha = j.sha; data = JSON.parse(Buffer.from(j.content, 'base64').toString('utf8')); }
    else if (g.status !== 404) throw new Error('github get ' + g.status);
    if (!add(data)) return data;
    data.count = (Number(data.count) || 0) + 1;
    const body = { message: 'Count a visit', content: Buffer.from(JSON.stringify(data, null, 2) + '\n').toString('base64'), branch };
    if (sha) body.sha = sha;
    const p = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) });
    if (p.ok) return data;
    if (p.status !== 409 && p.status !== 422) throw new Error('github put ' + p.status); // otherwise two visits at once: retry
  }
  throw new Error('github conflict');
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const seen = Number((req.body || {}).seen) || 0; // the round this device was last counted in
  const human = !(req.body || {}).owner && !BOTS.test(req.headers['user-agent'] || '');
  try {
    const d = await counter((x) => human && seen !== (x.round || 1) && allow('view:' + ipOf(req), 60 * 60 * 1000, 10));
    return res.status(200).json({ show: d.show !== false, count: Number(d.count) || 0, round: d.round || 1 });
  } catch (e) {
    console.error('views failed:', e.message);
    return res.status(200).json({ show: false });
  }
};
