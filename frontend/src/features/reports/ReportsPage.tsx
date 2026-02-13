import './reports.css'
import { summaryCards, salesByItem, voidsRefunds, outstandingFolios } from './reportsConfig'

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function ReportsPage() {
  return (
    <div className="reports-page">
      <div className="reports-shell">
        <header className="reports-header">
          <div>
            <h1>Reports</h1>
            <p>Daily sales, voids/refunds, and outstanding folios.</p>
          </div>
          <div className="filters">
            <input type="date" />
            <select>
              <option>All Outlets</option>
              <option>Main Restaurant</option>
              <option>Lobby Bar</option>
              <option>Spa</option>
            </select>
            <button type="button" className="primary">Apply</button>
          </div>
        </header>

        <section className="card-grid">
          {summaryCards.map((card) => (
            <div className="report-card" key={card.title}>
              <div className="card-title">{card.title}</div>
              <div className="card-value">{card.value}</div>
              {card.meta && <div className="card-meta">{card.meta}</div>}
            </div>
          ))}
        </section>

        <section className="report-grid">
          <div className="surface-card">
            <h2>Sales by Item</h2>
            <div className="table">
              <div className="table-row header">
                <span>Item</span>
                <span>Qty</span>
                <span>Total</span>
              </div>
              {salesByItem.map((row) => (
                <div className="table-row" key={row.name}>
                  <span>{row.name}</span>
                  <span>{row.qty}</span>
                  <span>{formatMoney(row.total)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card">
            <h2>Voids / Refunds</h2>
            <div className="table">
              <div className="table-row header">
                <span>Ref</span>
                <span>Type</span>
                <span>Amount</span>
                <span>Reason</span>
                <span>Time</span>
              </div>
              {voidsRefunds.map((row) => (
                <div className="table-row" key={row.ref}>
                  <span>{row.ref}</span>
                  <span>{row.type}</span>
                  <span>{formatMoney(row.amount)}</span>
                  <span>{row.reason}</span>
                  <span>{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-card">
          <h2>Outstanding Folios</h2>
          <div className="table">
            <div className="table-row header">
              <span>Guest</span>
              <span>Room</span>
              <span>Balance</span>
              <span>Status</span>
            </div>
            {outstandingFolios.map((row) => (
              <div className="table-row" key={`${row.guest}-${row.room}`}>
                <span>{row.guest}</span>
                <span>{row.room}</span>
                <span>{formatMoney(row.balance)}</span>
                <span className={row.status === 'Overdue' ? 'status overdue' : 'status'}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
