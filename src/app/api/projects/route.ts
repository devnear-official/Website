// /api/projects — Client projects (portal + admin). Needs auth + database; returns 501 until they are connected.
import { NextResponse } from 'next/server';

const notReady = () => NextResponse.json({ error: 'Not implemented yet' }, { status: 501 });
export const GET = notReady;
export const POST = notReady;
