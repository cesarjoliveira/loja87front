import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface Divida {
  id: string
  descricao: string
  valorTotal: number
  status: 'ABERTA' | 'QUITADA'
}

export default function DividasCliente() {
  const { id } = useParams()
  const [dividas, setDividas] = useState<Divida[]>([])
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')

  async function carregar() {
    const { data } = await api.get(`/dividas/${id}/dividas`)
    setDividas(data)
  }

  async function criar() {
    await api.post('/dividas', {
      clienteId: id,
      descricao,
      valor: Number(valor)
    })

    setDescricao('')
    setValor('')
    carregar()
  }

  useEffect(() => {
    carregar()
  }, [])

  return (
    <DashboardLayout>
      <h1 className="text-xl font-bold mb-4">Dívidas Privadas</h1>

      {/* Criar dívida */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-2">Nova dívida</h2>

        <input
          className="border p-2 mb-2 w-full"
          placeholder="Descrição"
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
        />

        <input
          type="number"
          className="border p-2 mb-2 w-full"
          placeholder="Valor"
          value={valor}
          onChange={e => setValor(e.target.value)}
        />

        <button
          className="bg-black text-white px-4 py-2 rounded"
          onClick={criar}
        >
          Criar dívida
        </button>
      </div>

      {/* Lista */}
      {dividas.map(d => (
        <div key={d.id} className="bg-white p-4 rounded shadow mb-2">
          <p><strong>{d.descricao}</strong></p>
          <p>Valor: R$ {d.valorTotal}</p>
          <p>Status: {d.status}</p>
        </div>
      ))}
    </DashboardLayout>
  )
}