// Request validation for the public forms. No extra library needed; swap for zod later if you like.
import type { ContactMessage, Inquiry } from '@/types/inquiry';

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, 20) : []);

export function parseInquiry(body: unknown): Result<Inquiry> {
  const b = (body ?? {}) as Record<string, unknown>;
  const idea = str(b.idea, 1000);
  if (!idea) return { ok: false, error: 'Please describe your idea.' };
  const where = (['web', 'android', 'both', 'unsure'].includes(str(b.where)) ? str(b.where) : 'unsure') as Inquiry['where'];
  const when = (['fast', 'normal', 'flex'].includes(str(b.when)) ? str(b.when) : 'normal') as Inquiry['when'];
  return {
    ok: true,
    data: {
      idea,
      users: list(b.users),
      where,
      feats: list(b.feats),
      when,
      name: str(b.name, 120),
      phone: str(b.phone, 40),
      email: str(b.email, 200),
    },
  };
}

export function parseContact(body: unknown): Result<ContactMessage> {
  const b = (body ?? {}) as Record<string, unknown>;
  const name = str(b.name, 120);
  const message = str(b.message, 4000);
  const email = str(b.email, 200);
  const phone = str(b.phone, 40);
  if (!name || !message) return { ok: false, error: 'Name and message are required.' };
  if (!email && !phone) return { ok: false, error: 'Add an email or phone number so we can reply.' };
  return { ok: true, data: { name, message, email, phone } };
}
