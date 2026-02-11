import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim();
    const resultType = String(body.resultType || 'unknown');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, message: 'invalid email' }, { status: 400 });
    }

    const lead = { email, resultType, createdAt: new Date().toISOString() };

    try {
      const file = path.join(process.cwd(), 'data', 'leads.json');
      const current = JSON.parse(await fs.readFile(file, 'utf8'));
      current.push(lead);
      await fs.writeFile(file, JSON.stringify(current, null, 2), 'utf8');
    } catch {
      console.log('[MVP Lead Fallback]', lead);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: 'bad request' }, { status: 400 });
  }
}
