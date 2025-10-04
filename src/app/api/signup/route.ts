import { NextResponse } from 'next/server';
import { ensureUsersTable, sql } from '@/lib/db';
import bcrypt from 'bcryptjs';
export const runtime = 'nodejs';

//

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, name, phone, password, address } = body || {};

    if (!id || !name || !password) {
      return NextResponse.json({ error: 'id, name and password are required' }, { status: 400 });
    }

    await ensureUsersTable();

    const password_hash = await bcrypt.hash(password, 10);

    // Try to insert; if id already exists, return 409
    try {
      await sql`INSERT INTO users (id, name, phone, password_hash, address) VALUES (${id}, ${name}, ${phone ?? null}, ${password_hash}, ${address ?? null})`;
    } catch (e: any) {
      // unique_violation
      return NextResponse.json({ error: 'User with this id already exists' }, { status: 409 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
