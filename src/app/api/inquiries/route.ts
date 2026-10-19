// POST /api/inquiries — the 5-question project planner.
import { NextResponse } from 'next/server';
import { parseInquiry } from '@/lib/validations/inquiry';
import { saveInquiry } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = parseInquiry(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const saved = await saveInquiry(parsed.data);
  return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
}
