'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Nav() {
  const router = useRouter();

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <nav className="flex justify-between p-4 bg-gray-200 dark:bg-gray-800">
      <div className="flex gap-4">
        <Link href="/" className="hover:underline">Write</Link>
        <Link href="/history" className="hover:underline">History</Link>
      </div>
      <button onClick={logout} className="text-red-500">Logout</button>
    </nav>
  );
}