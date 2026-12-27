import type { Lang } from './i18n';

export const ROLES = ['ride', 'offer', 'both'] as const;
export type Role = (typeof ROLES)[number];
export type Signup = { contact: string; role: Role; from: string; to: string; lang: Lang };

/** A tidy email or +91 mobile number, or null. Used by both the form and the server. */
export function contactOf(raw: unknown): string | null {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (text.includes('@')) {
    return text.length <= 254 && /^[\p{L}\p{N}_][^\s@]*@[^\s@.]+(\.[^\s@.]+)+$/u.test(text) ? text.toLowerCase() : null;
  }
  const digits = text.replace(/[\s()-]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

// Drops invisible characters, except the two that Malayalam spelling needs.
const clean = (value: unknown) =>
  typeof value === 'string'
    ? value
        .replace(/[\p{Cc}\p{Cf}]/gu, (char) => (char === '\u200c' || char === '\u200d' ? char : ''))
        .trim()
        .slice(0, 120)
    : '';

// A place never starts with these, and a spreadsheet would run it as a formula.
const place = (value: unknown) => clean(value).replace(/^[\s'=+\-@＝＋－＠]+/, '');

export function checkSignup(body: unknown): { error: 'contact' | 'role' } | { value: Signup } {
  if (!body || typeof body !== 'object') return { error: 'contact' };
  const data = body as Record<string, unknown>;
  const contact = contactOf(data.contact);
  if (!contact) return { error: 'contact' };
  const role = ROLES.find((name) => name === data.role);
  if (!role) return { error: 'role' };
  return {
    value: { contact, role, from: place(data.from), to: place(data.to), lang: data.lang === 'ml' ? 'ml' : 'en' },
  };
}
