import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { user, signOut } = useAuth()

  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-6">
      <span className="text-sm text-gray-600">
        Bem-vindo, {user?.email}
      </span>

      <button
        onClick={signOut}
        className="text-sm text-red-600 hover:underline"
      >
        Sair
      </button>
    </header>
  )
}