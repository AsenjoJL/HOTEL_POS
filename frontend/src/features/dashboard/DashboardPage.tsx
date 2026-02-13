import './dashboard.css'
import { quickActions, roomSummary, salesSummary, todayStats, pendingFolios } from './dashboardConfig'
import type { StatItem, QuickAction, MiniFolio } from '../auth/types'

function StatPill({ item }: { item: StatItem }) {
  const tone = item.tone ?? 'neutral'
  return (
    <div className={`stat-pill tone-${tone}`}>
      <div className="stat-value">{item.value}</div>
      <div className="stat-label">{item.label}</div>
      {item.meta && <div className="stat-meta">{item.meta}</div>}
    </div>
  )
}

function ActionCard({ action }: { action: QuickAction }) {
  return (
    <button className="action-card" type="button">
      <div className="action-title">{action.label}</div>
      <div className="action-desc">{action.description}</div>
    </button>
  )
}

function FolioRow({ item }: { item: MiniFolio }) {
  return (
    <div className="folio-row">
      <div>
        <div className="folio-guest">{item.guest}</div>
        <div className="folio-room">Room {item.room}</div>
      </div>
      <div className="folio-balance">{item.balance}</div>
      <div className={`folio-status ${item.status === 'Overdue' ? 'is-overdue' : ''}`}>
        {item.status}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Asenter Hotel POS overview for today.</p>
          </div>
          <div className="header-pills">
            <span className="pill">Shift: Open</span>
            <span className="pill">Outlet: All</span>
            <span className="pill">Status: Online</span>
          </div>
        </header>

        <section className="grid">
          <div className="surface-card">
            <h2>Rooms Overview</h2>
            <div className="stat-grid">
              {roomSummary.map((item) => (
                <StatPill key={item.label} item={item} />
              ))}
            </div>
          </div>

          <div className="surface-card">
            <h2>Today</h2>
            <div className="stat-grid">
              {todayStats.map((item) => (
                <StatPill key={item.label} item={item} />
              ))}
            </div>
          </div>

          <div className="surface-card">
            <h2>Sales Today</h2>
            <div className="stat-grid">
              {salesSummary.map((item) => (
                <StatPill key={item.label} item={item} />
              ))}
            </div>
          </div>

          <div className="surface-card">
            <h2>Pending Folios</h2>
            <div className="folio-list">
              {pendingFolios.map((item) => (
                <FolioRow key={`${item.guest}-${item.room}`} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="surface-card">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            {quickActions.map((action) => (
              <ActionCard key={action.label} action={action} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
