// Called by the Botpress chatbot when a visitor asks something it can't answer.
// Emails me the question (reply-to = the visitor) and logs it to its own CSV, like the résumé form does.
const crypto = require('crypto');
const { envOk, EMAIL, clip, allow, sendMail, saveLead } = require('./_lib');

const same = (a, b) => {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!envOk() || !process.env.BOT_SECRET) return res.status(500).json({ error: 'Not set up yet.' });
  if (!same(req.headers['x-bot-secret'], process.env.BOT_SECRET)) return res.status(401).json({ error: 'Unauthorised.' });

  const b = req.body || {};
  const name = clip(b.name, 100), email = clip(b.email, 254).toLowerCase(), question = clip(b.question, 1000);
  if (!name || !EMAIL.test(email) || !question) return res.status(400).json({ error: 'Name, valid email and question are needed.' });
  if (!allow('ask:all', 60 * 60 * 1000, 30) || !allow('ask:' + email, 10 * 60 * 1000, 3)) return res.status(429).json({ error: 'Too many requests.' });

  const when = new Date().toLocaleString('en-AU', { timeZone: 'Australia/Sydney' });
  const text = `${name} asked your website chatbot something it couldn't answer.\n\nQuestion: ${question}\n\nName: ${name}\nEmail: ${email}\nTime: ${when} (Sydney)\n\nReply to this email to answer them.`;

  const [mail, lead] = await Promise.allSettled([
    sendMail({ subject: `Chatbot question from ${name}`, text, replyTo: email }),
    saveLead([when, 'bot-question', name, email, '', question, '', ''], process.env.LEADS_FILE_BOT || 'bot-questions.csv')
  ]);
  if (lead.status === 'rejected') console.error('lead save failed:', lead.reason && lead.reason.message);
  if (mail.status === 'rejected') return res.status(502).json({ error: 'Could not send.' });
  return res.status(200).json({ ok: true });
};
