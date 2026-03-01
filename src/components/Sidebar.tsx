import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Sidebar() {
  const { isAdmin } = useAuth()

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Loja Maçônica</h2>

      <nav className="space-y-2">
        <Link
          to="/dashboard"
          className="block px-3 py-2 rounded hover:bg-gray-700"
        >
          Dashboard
        </Link>

        <Link
          to="/clientes"
          className="block px-3 py-2 rounded hover:bg-gray-700"
        >
          Clientes
        </Link>

        <Link
          to="/gastos"
          className="block px-3 py-2 rounded hover:bg-gray-700"
        >
          Gastos
        </Link>

        {/* show planilha link only to admins */}
        {isAdmin && (
          <Link
            to="/planilha"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Planilha
          </Link>
        )}
        {isAdmin && (
          <Link
            to="/gastos"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Gastos
          </Link>)}
        <Link
          to="/financeiro"
          className="block px-3 py-2 rounded hover:bg-gray-700"
        >
          Financeiro
        </Link>      
        {isAdmin && (
          <Link
            to="/acerto-dividas"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Acerto de Dívidas
          </Link>)}
        
        </nav>
    </aside>
  )
}