const { cmd } = require('./_r');
module.exports = async (req, res) => {
  try {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ voted: await cmd('SMEMBERS', 'voted') });
  } catch (e) { res.status(500).json({ error: 'error' }); }
};
