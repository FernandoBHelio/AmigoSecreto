const { cmd, PEOPLE } = require('./_r');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { name, answers } = req.body || {};
    const ok = PEOPLE.includes(name) && Array.isArray(answers) && answers.length === 10 &&
      answers.every(a => PEOPLE.includes(a) && a !== name);
    if (!ok) return res.status(400).json({ error: 'invalid' });
    // SADD devuelve 1 solo si el nombre es nuevo: evita votar dos veces.
    if ((await cmd('SADD', 'voted', name)) !== 1) return res.status(409).json({ error: 'already' });
    await cmd('RPUSH', 'votes', JSON.stringify({ answers, t: Date.now() })); // sin nombre: anónimo
    res.status(200).json({ ok: true });
  } catch (e) { res.status(500).json({ error: 'error' }); }
};
