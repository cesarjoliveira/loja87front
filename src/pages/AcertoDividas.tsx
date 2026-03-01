import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface Cliente {
  id: string
  nome: string
}

interface Divida {
  id: string
  descricao: string
  valorTotal: number
  totalPago: number
  saldo: number
}

export default function AcertoDividas() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [clienteId, setClienteId] = useState('')
  const [dividas, setDividas] = useState<Divida[]>([])
  const [valorPago, setValorPago] = useState('')
  const [dividaSelecionada, setDividaSelecionada] = useState<Divida | null>(null)

  async function carregarClientes() {
    const { data } = await api.get('/dividas')
    setClientes(data)
  }

  async function carregarDividas(id: string) {
    const { data } = await api.get(`dividas/${id}/dividas`)
    setDividas(data)
  }

  async function pagar() {
    if (!dividaSelecionada || !valorPago) return

    await api.post('/dividas/pagar', {
      dividaId: dividaSelecionada.id,
      valor: Number(valorPago)
    })

    setValorPago('')
    setDividaSelecionada(null)
    carregarDividas(clienteId)
  }

  useEffect(() => {
    carregarClientes()
  }, [])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">
        Acerto de Dívidas Privadas
      </h1>

      {/* Cliente */}
      <select
        className="border p-2 mb-6"
        value={clienteId}
        onChange={e => {
          setClienteId(e.target.value)
          carregarDividas(e.target.value)
        }}
      >
        <option value="">Selecione o irmão</option>
        {clientes.map(c => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>

      {/* Dívidas */}
      {dividas.map(d => (
        <div
          key={d.id}
          className="bg-white p-4 rounded shadow mb-3"
        >
          <p><strong>{d.descricao}</strong></p>
          <p>Total: R$ {d.valorTotal}</p>
          <p>Pago: R$ {d.totalPago}</p>
          <p>Saldo: R$ {d.saldo}</p>

          <button
            className="text-blue-600 mt-2"
            onClick={() => setDividaSelecionada(d)}
          >
            Registrar pagamento
          </button>
        </div>
      ))}

      {/* Pagamento */}
      {dividaSelecionada && (
        <div className="bg-gray-100 p-4 rounded mt-6">
          <h2 className="font-semibold mb-2">
            Pagamento – {dividaSelecionada.descricao}
          </h2>

          <input
            type="number"
            placeholder="Valor pago"
            className="border p-2 mr-2"
            value={valorPago}
            onChange={e => setValorPago(e.target.value)}
          />

          <button
            className="bg-black text-white px-4 py-2 rounded"
            onClick={pagar}
          >
            Confirmar
          </button>
        </div>
      )}
    </DashboardLayout>
  )
}