import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { api } from '../services/api'

interface Categoria {
  id: string
  nome: string
}

interface Gasto {
  id: string
  valor: number
  descricao?: string
  dataGasto: string
  categoria: Categoria
}

export default function Gastos() {
  const hoje = new Date()
  const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`

  const [mes, setMes] = useState(mesAtual)
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [gastos, setGastos] = useState<Gasto[]>([])
  const [categoriaId, setCategoriaId] = useState('')
  const [valor, setValor] = useState('')
  const [descricao, setDescricao] = useState('')
  const [dataGasto, setDataGasto] = useState('')
  const [loading, setLoading] = useState(false)

  async function carregarCategorias() {
    const { data } = await api.get('/categorias-gasto')
    setCategorias(data)
  }

  async function carregarGastos(mesSelecionado = mes) {
    const { data } = await api.get('/gastos', {
      params: { mes: mesSelecionado }
    })
    setGastos(data)
  }

  async function criarGasto() {
    if (!categoriaId || !valor || !dataGasto) {
      return alert('Preencha todos os campos obrigatórios')
    }

    setLoading(true)

    await api.post('/gastos', {
      categoriaId,
      valor: Number(valor),
      descricao,
      dataGasto
    })

    // limpa formulário
    setCategoriaId('')
    setValor('')
    setDescricao('')
    setDataGasto('')
    setLoading(false)

    // 🔑 recarrega a lista do mês atual
    carregarGastos()
  }

  useEffect(() => {
    carregarCategorias()
  }, [])

  useEffect(() => {
    carregarGastos(mes)
  }, [mes])

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Despesas</h1>

      {/* FILTRO DE MÊS */}
      <div className="mb-6">
        <label className="text-sm font-medium mr-2">Mês:</label>
        <input
          type="month"
          value={mes}
          onChange={e => setMes(e.target.value)}
          className="border p-1 rounded"
        />
      </div>

      {/* FORMULÁRIO */}
      <div className="bg-white p-4 rounded shadow mb-6 max-w-lg space-y-3">
        <h2 className="font-semibold">Nova Despesa</h2>

        <select
          className="w-full border p-2"
          value={categoriaId}
          onChange={e => setCategoriaId(e.target.value)}
        >
          <option value="">Selecione a categoria</option>
          {categorias.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.nome}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="w-full border p-2"
          placeholder="Valor"
          value={valor}
          onChange={e => setValor(e.target.value)}
        />

        <input
          type="date"
          className="w-full border p-2"
          value={dataGasto}
          onChange={e => setDataGasto(e.target.value)}
        />

        <input
          className="w-full border p-2"
          placeholder="Descrição (opcional)"
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
        />

        <button
          onClick={criarGasto}
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {loading ? 'Salvando...' : 'Registrar Despesa'}
        </button>
      </div>

      {/* LISTAGEM */}
      <div className="bg-white rounded shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Data</th>
              <th className="p-2 text-left">Categoria</th>
              <th className="p-2 text-left">Descrição</th>
              <th className="p-2 text-right">Valor</th>
            </tr>
          </thead>

          <tbody>
            {gastos.map(g => (
              <tr key={g.id} className="border-t">
                <td className="p-2">
                  {new Date(g.dataGasto).toLocaleDateString()}
                </td>
                <td className="p-2">{g.categoria.nome}</td>
                <td className="p-2">{g.descricao ?? '-'}</td>
                <td className="p-2 text-right">
                  R$ {g.valor.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {gastos.length === 0 && (
          <div className="p-4 text-gray-500">
            Nenhuma despesa registrada para este mês
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}