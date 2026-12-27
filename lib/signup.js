// Checks one signup. Returns {error: field} or {value}.
const text = (v) => (typeof v === 'string' ? v.replace(/[\p{Cc}\p{Cf}]/gu, (c) => (c === '\u200c' || c === '\u200d' ? c : '')).trim().slice(0, 120) : '');
export function contactOf(raw) {
  const s = typeof raw === 'string' ? raw.trim() : '';
  if (s.includes('@')) return s.length <= 254 && /^[\p{L}\p{N}_][^\s@]*@[^\s@.]+(\.[^\s@.]+)+$/u.test(s) ? s.toLowerCase() : null;
  const d = s.replace(/[\s()-]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');
  return /^[6-9]\d{9}$/.test(d) ? '+91' + d : null;
}
// A place never starts with these, and a spreadsheet would run it as a formula.
const place = (v) => text(v).replace(/^[\s'=+\-@＝＋－＠]+/, '');
export function check(body) {
  if (!body || typeof body !== 'object') return {error: 'contact'};
  const contact = contactOf(body.contact); if (!contact) return {error: 'contact'};
  if (!['ride', 'offer', 'both'].includes(body.role)) return {error: 'role'};
  return {value: {contact, role: body.role, from: place(body.from), to: place(body.to), lang: body.lang === 'ml' ? 'ml' : 'en'}};
}
