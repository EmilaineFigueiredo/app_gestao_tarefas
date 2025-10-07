import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();
  const isActive = (path) => router.pathname === path;

  return (
    <nav className="bg-slate-900 text-white p-5 flex justify-between items-center">
      <Link href="/" className="absolute left-1/2 transform -translate-x-1/2 text-5xl font-bold text-white-400">Lista To Do</Link>

      <div className="flex space-x-6">
        <Link href="/" className={isActive('/') ? 'px-3 py-2 rounded' : 'px-3 py-2 hover:bg-slate-700 rounded'}>
          Início
        </Link>
        <Link href="/tarefas" className={isActive('/tarefas') ? 'px-3 py-2 rounded' : 'px-3 py-2 hover:bg-slate-700 rounded'}>
          Tarefas
        </Link>
      </div>
    </nav>
  );
}