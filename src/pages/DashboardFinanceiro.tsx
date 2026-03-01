import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface ResumoFinanceiro {
  mes: string
  entradas: number
  saidas: number
  saldo: number
}

export default function DashboardFinanceiro() {
  const [mes, setMes] = useState(() => {
    const hoje = new Date()
    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`
  })

  const [resumo, setResumo] = useState<ResumoFinanceiro | null>(null)
  const [loading, setLoading] = useState(true)

  async function carregarResumo() {
    setLoading(true)
    const { data } = await api.get('/gastos/resumo/mensal', {
      params: { mes }
    })
    setResumo(data)
    setLoading(false)
  }

  useEffect(() => {
    carregarResumo()
  }, [mes])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">
        Dashboard Financeiro
      </h1>

      {/* Seletor de mês */}
      <div className="mb-6">
        <label className="text-sm font-medium mr-2">Mês:</label>
        <input
          type="month"
          value={mes}
          onChange={e => setMes(e.target.value)}
          className="border p-1 rounded"
        />
      </div>

      {loading && <p>Carregando...</p>}

      {!loading && resumo && (
        <>
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-4 rounded shadow">
              <p className="text-sm text-gray-500">Entradas</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {resumo.entradas.toFixed(2)}
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-sm text-gray-500">Saídas</p>
              <p className="text-2xl font-bold text-red-600">
                R$ {resumo.saidas.toFixed(2)}
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-sm text-gray-500">Saldo</p>
              <p
                className={`text-2xl font-bold ${
                  resumo.saldo >= 0 ? 'text-blue-600' : 'text-red-600'
                }`}
              >
                R$ {resumo.saldo.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Gráfico simples */}
          <div className="bg-white p-6 rounded shadow max-w-md">
            <h2 className="font-semibold mb-4">Entradas x Saídas</h2>

            <div className="space-y-3">
              <div>
                <p className="text-sm">Entradas</p>
                <div className="h-4 bg-green-500 rounded"
                  style={{
                    width: resumo.entradas + resumo.saidas === 0
                      ? '0%'
                      : `${(resumo.entradas / (resumo.entradas + resumo.saidas)) * 100}%`
                  }}
                />
              </div>

              <div>
                <p className="text-sm">Saídas</p>
                <div className="h-4 bg-red-500 rounded"
                  style={{
                    width: resumo.entradas + resumo.saidas === 0
                      ? '0%'
                      : `${(resumo.saidas / (resumo.entradas + resumo.saidas)) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  )
}