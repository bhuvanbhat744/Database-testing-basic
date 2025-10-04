"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ id: '', name: '', phone: '', password: '', address: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 border rounded-lg p-6 shadow-sm">
        <h1 className="title-xl text-3xl font-extrabold">Sign Up</h1>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <input name="name" value={form.name} onChange={onChange} required placeholder="Name" className="w-full border rounded px-3 py-2" />
        <input name="id" value={form.id} onChange={onChange} required placeholder="ID" className="w-full border rounded px-3 py-2" />
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" className="w-full border rounded px-3 py-2" />
        <input name="password" type="password" value={form.password} onChange={onChange} required placeholder="Password" className="w-full border rounded px-3 py-2" />
        <input name="address" value={form.address} onChange={onChange} placeholder="Address" className="w-full border rounded px-3 py-2" />
        <button disabled={loading} className="w-full rounded px-3 py-2 disabled:opacity-50">
          {loading ? 'Submitting...' : 'Create Account'}
        </button>
      </form>
    </div>
  );
}
