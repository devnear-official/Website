// POST /api/contact — contact form.
import { NextResponse } from 'next/server';
import { parseContact } from '@/lib/validations/inquiry';
import { saveContact } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = parseContact(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const saved = await saveContact(parsed.data);
  return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
}
