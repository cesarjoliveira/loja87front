import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'
import { Link } from 'react-router-dom'

interface Cliente {
  id: string
  nome: string
  email?: string
  telefone?: string
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [loading, setLoading] = useState(false)

  async function carregarClientes() {
    const { data } = await api.get('/clientes')
    setClientes(data)
  }

  async function criarCliente() {
    if (!nome) return alert('Nome é obrigatório')

    setLoading(true)

    await api.post('/clientes', {
      nome,
      email,
      telefone,
    })

    setNome('')
    setEmail('')
    setTelefone('')
    setLoading(false)

    carregarClientes()
  }

  useEffect(() => {
    carregarClientes()
  }, [])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Clientes</h1>

      {/* FORMULÁRIO */}
      <div className="bg-white p-4 rounded shadow mb-6 space-y-3 max-w-md">
        <h2 className="font-semibold">Novo Cliente</h2>

        <input
          className="w-full border p-2"
          placeholder="Nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
        />

        <input
          className="w-full border p-2"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="w-full border p-2"
          placeholder="Telefone"
          value={telefone}
          onChange={e => setTelefone(e.target.value)}
        />

        <button
          onClick={criarCliente}
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {loading ? 'Salvando...' : 'Criar Cliente'}
        </button>
      </div>

      {/* LISTA */}
      <div className="bg-white rounded shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Nome</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Telefone</th>
              <th className="p-2 text-left">Ações</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map(cliente => (
              <tr key={cliente.id} className="border-t">
                <td className="p-2">{cliente.nome}</td>
                <td className="p-2">{cliente.email ?? '-'}</td>
                <td className="p-2">{cliente.telefone ?? '-'}</td>
                <td className="p-2">
                  <Link
                    to={`/clientes/${cliente.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Mensalidades
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {clientes.length === 0 && (
          <div className="p-4 text-gray-500">Nenhum cliente cadastrado</div>
        )}
      </div>
    </DashboardLayout>
  )
}