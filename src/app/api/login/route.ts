import { NextResponse } from 'next/server';
import { ensureUsersTable, sql } from '@/lib/db';
import bcrypt from 'bcryptjs';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, password } = body || {};

    if (!id || !password) {
      return NextResponse.json({ error: 'id and password are required' }, { status: 400 });
    }

    await ensureUsersTable();

    const rows = await sql<{ name: string; password_hash: string }>`SELECT name, password_hash FROM users WHERE id = ${id} LIMIT 1`;
    const user = rows[0];

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    return NextResponse.json({ success: true, name: user.name });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
