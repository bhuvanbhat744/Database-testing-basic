import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-6 sm:p-10 flex flex-col">
      <header className="flex items-center justify-end gap-3 sticky top-4">
        <Link href="/signup" className="rounded-md px-4 py-2 text-sm font-medium">
          Sign Up
        </Link>
        <Link href="/login" className="rounded-md px-4 py-2 text-sm font-medium">
          Login
        </Link>
      </header>

      <main className="flex-grow grid place-items-center">
        <h1 className="title-xl text-4xl sm:text-5xl md:text-6xl font-extrabold text-center drop-shadow-lg">
          WELCOME TO DATABASE TESTING SITE !!!
        </h1>
      </main>
    </div>
  );
}
