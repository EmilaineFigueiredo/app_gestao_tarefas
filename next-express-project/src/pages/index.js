import Link from 'next/link';

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Lista To Do para gerenciar suas tarefas.
      </h1>
      
      <div className="space-x-4">
        <Link href="/tarefas" className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          Ver Lista de Tarefas
        </Link>
        <Link href="/api/tarefas" className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors" target="_blank">
          API das Tarefas
        </Link>
      </div>
    </div>
  );
}