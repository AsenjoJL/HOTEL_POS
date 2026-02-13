import { NavLink } from 'react-router-dom'
import TopBar from './TopBar'
import './shell.css'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/rooms', label: 'Room Grid' },
  { to: '/pos', label: 'Outlet' },
  { to: '/folio', label: 'Front Desk' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/shifts', label: 'Shift Control' },
  { to: '/reports', label: 'Reports' },
  { to: '/audit', label: 'Audit Logs' },
  { to: '/receipts', label: 'Receipts & Invoice' },
  { to: '/users', label: 'User Management' },
]

interface AppShellProps {
  onLogout?: () => void
  userName?: string
  userRole?: string
  children: React.ReactNode
}

export default function AppShell({ onLogout, userName, userRole, children }: AppShellProps) {
  return (
    <div className="app-shell-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo-mark" />
          <div>
            <div className="brand-title">Asenter Hotel POS</div>
            <div className="brand-sub">Front Desk • Outlet • Billing</div>
          </div>
        </div>

        <div className="user-card">
          <div className="user-name">{userName ?? 'Staff User'}</div>
          <div className="user-role">{userRole ?? 'Role: Staff'}</div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="status">Shift: Open</div>
          <div className="status">Outlet: Main</div>
          <button type="button" className="logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="content">
        <TopBar />
        <div className="content-body">{children}</div>
      </main>
    </div>
  )
}
