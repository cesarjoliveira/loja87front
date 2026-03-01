import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import ProtectedRoute from './components/ProtectedRoute'
import ClientePagamentos from './pages/ClientePagamentos'
import PlanilhaAdmin from './pages/PlanilhaAdmin'
import DashboardFinanceiro from './pages/DashboardFinanceiro'
import Gastos from './pages/Gastos'
import AcertoDividas from './pages/AcertoDividas'
import DividasCliente from './pages/DividasCliente'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dividas/:id/dividas"
          element={
            <ProtectedRoute>
              <DividasCliente />
            </ProtectedRoute>
          }
        />
        <Route
          path="/financeiro"
          element={
            <ProtectedRoute>
              <DashboardFinanceiro />
            </ProtectedRoute>
          }
        />
        <Route
          path="/acerto-dividas"
          element={
            <ProtectedRoute>
              <AcertoDividas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gastos"
          element={
            <ProtectedRoute>
              <Gastos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/planilha"
          element={
            <ProtectedRoute>
              <PlanilhaAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clientes"
          element={
            <ProtectedRoute>
              <Clientes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clientes/:id"
          element={
            <ProtectedRoute>
              <ClientePagamentos />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}