"use client";
import { useSearchParams } from 'next/navigation';

export default function WelcomePage() {
  const params = useSearchParams();
  const name = params.get('name') || 'User';
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <h1 className="title-xl text-5xl font-extrabold drop-shadow-xl">HI {name}</h1>
    </div>
  );
}
