import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface Pagamento {
  id: string
  mes: string
  valor: number
  status: 'PAGO' | 'PENDENTE'
  checkbox: {
    checked: boolean
    disabled: boolean
  }
}

export default function ClientePagamentos() {
  const { id } = useParams()
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([])
  const [loading, setLoading] = useState(true)

  async function carregarPagamentos() {
    const { data } = await api.get(`/pagamentos/cliente/${id}`)
    setPagamentos(data)
    setLoading(false)
  }

  async function marcarComoPago(pagamentoId: string) {
    await api.patch(`/pagamentos/${pagamentoId}/pagar`)
    carregarPagamentos()
  }

  useEffect(() => {
    carregarPagamentos()
  }, [])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Mensalidades</h1>

      {loading && <p>Carregando...</p>}

      {!loading && (
        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">Mês</th>
                <th className="p-2 text-left">Valor</th>
                <th className="p-2 text-center">Pago</th>
              </tr>
            </thead>

            <tbody>
              {pagamentos.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="p-2">{p.mes}</td>
                  <td className="p-2">R$ {p.valor.toFixed(2)}</td>
                  <td className="p-2 text-center">
                    <input
                      type="checkbox"
                      checked={p.checkbox.checked}
                      disabled={p.checkbox.disabled}
                      onChange={() => marcarComoPago(p.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {pagamentos.length === 0 && (
            <div className="p-4 text-gray-500">
              Nenhuma mensalidade encontrada
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  )
}