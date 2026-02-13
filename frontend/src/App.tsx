import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './app/AppShell'
import type { AuthUser } from './features/auth/types'

import LoginPage from './features/auth/LoginPage'
import DashboardPage from './features/dashboard/DashboardPage'
import PosPage from './features/pos/PosPage'
import FolioPage from './features/frontdesk/FolioPage'
import CheckoutPage from './features/frontdesk/CheckoutPage'
import ShiftPage from './features/shifts/ShiftPage'
import ReportsPage from './features/reports/ReportsPage'
import AuditPage from './features/audit/AuditPage'
import RoomGridPage from './features/rooms/RoomGridPage'
import UserManagementPage from './features/admin/UserManagementPage'
import ReceiptPage from './features/receipts/ReceiptPage'

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null)

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <AppShell
      onLogout={() => setUser(null)}
      userName={user.name}
      userRole={user.role}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/rooms" element={<RoomGridPage />} />
        <Route path="/pos" element={<PosPage />} />
        <Route path="/folio" element={<FolioPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/shifts" element={<ShiftPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/receipts" element={<ReceiptPage />} />
        <Route path="/users" element={<UserManagementPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  )
}
