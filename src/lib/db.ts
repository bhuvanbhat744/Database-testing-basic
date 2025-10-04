import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in the environment');
}

// Tagged template client for queries
export const sql = neon(process.env.DATABASE_URL);

// Ensure the users table exists (id is a user-chosen identifier)
export async function ensureUsersTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT,
      password_hash TEXT NOT NULL,
      address TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}

export type User = {
  id: string;
  name: string;
  phone?: string | null;
  address?: string | null;
};
