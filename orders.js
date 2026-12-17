// Funkcja Vercel: zwraca zamówienia zalogowanego klienta (po ID konta Discord).
// Dane są w pliku _orders.json (prywatny, nie jest wystawiany jako adres strony).
const orders = require('./_orders.json');
const APP_ID = '1388847248711876782';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const r = await fetch('https://discord.com/api/v10/oauth2/@me', {
      headers: { Authorization: req.headers.authorization || '' },
    });
    if (!r.ok) return res.status(401).json({ error: 'unauthorized' });
    const j = await r.json();
    // token musi pochodzić z Twojej aplikacji i mieć dostęp do ID użytkownika
    if (!j.application || j.application.id !== APP_ID || !j.user) {
      return res.status(401).json({ error: 'unauthorized' });
    }
    return res.status(200).json(orders[j.user.id] || []);
  } catch (e) {
    return res.status(500).json({ error: 'server' });
  }
};
