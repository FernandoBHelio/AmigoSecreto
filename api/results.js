const { cmd } = require('./_r');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const pw = (req.body || {}).password;
    if (!process.env.ADMIN_PASSWORD || pw !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: 'auth' });
    const raw = await cmd('LRANGE', 'votes', 0, -1);
    res.status(200).json({ votes: raw.map(x => JSON.parse(x)) });
  } catch (e) { res.status(500).json({ error: 'error' }); }
};
