import { supabase } from '../services/auth'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function login() {
    await supabase.auth.signInWithPassword({ email, password })
    window.location.href = '/dashboard'
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-80 space-y-4">
        <h1 className="text-xl font-bold text-center">Loja Maçônica</h1>

        <input
          className="w-full border p-2"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2"
          placeholder="Senha"
          onChange={e => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-black text-white py-2"
        >
          Entrar
        </button>
      </div>
    </div>
  )
}