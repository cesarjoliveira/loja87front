import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface PagamentoCelula {
  pagamentoId: string
  valor: number
  status: 'PAGO' | 'PENDENTE'
  checked: boolean
}

interface ClienteLinha {
  clienteId: string
  nome: string
  pagamentos: Record<string, PagamentoCelula>
}

export default function PlanilhaAdmin() {
  const [meses, setMeses] = useState<string[]>([])
  const [clientes, setClientes] = useState<ClienteLinha[]>([])
  const [loading, setLoading] = useState(true)

  async function carregarPlanilha() {
    const { data } = await api.get('/pagamentos/planilha/admin')
    setMeses(data.meses)
    setClientes(data.clientes)
    setLoading(false)
  }

  async function marcarComoPago(pagamentoId: string) {
    await api.patch(`/pagamentos/${pagamentoId}/pagar`)
    carregarPlanilha()
  }

  useEffect(() => {
    carregarPlanilha()
  }, [])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">
        Planilha Geral de Mensalidades
      </h1>

      {loading && <p>Carregando...</p>}

      {!loading && (
        <div className="overflow-auto bg-white rounded shadow">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border text-left sticky left-0 bg-gray-100">
                  Cliente
                </th>

                {meses.map(mes => (
                  <th key={mes} className="p-2 border text-center">
                    {mes}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {clientes.map(cliente => (
                <tr key={cliente.clienteId} className="border-t">
                  <td className="p-2 border font-medium sticky left-0 bg-white">
                    {cliente.nome}
                  </td>

                  {meses.map(mes => {
                    const p = cliente.pagamentos[mes]

                    return (
                      <td key={mes} className="p-2 border text-center">
                        {p ? (
                          <div className="flex flex-col items-center gap-1">
                            <input
                              type="checkbox"
                              checked={p.checked}
                              onChange={() =>
                                marcarComoPago(p.pagamentoId)
                              }
                            />
                            <span className="text-xs text-gray-600">
                              R$ {p.valor}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}