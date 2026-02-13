import './shift.css'
import { shift } from './shiftConfig'

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function ShiftPage() {
  return (
    <div className="shift-page">
      <div className="shift-shell">
        <header className="shift-header">
          <div>
            <h1>Cashier Shift</h1>
            <p>{shift.outlet}</p>
          </div>
          <div className="pill">Status: {shift.status}</div>
        </header>

        <section className="shift-grid">
          <div className="surface-card">
            <h2>Shift Details</h2>
            <div className="detail-row">
              <span>Opened By</span>
              <strong>{shift.openedBy}</strong>
            </div>
            <div className="detail-row">
              <span>Opened At</span>
              <strong>{shift.openedAt}</strong>
            </div>
            <div className="detail-row">
              <span>Opening Float</span>
              <strong>{formatMoney(shift.openingFloat)}</strong>
            </div>
          </div>

          <div className="surface-card">
            <h2>Sales by Method</h2>
            <div className="detail-row">
              <span>Cash Sales</span>
              <strong>{formatMoney(shift.cashSales)}</strong>
            </div>
            <div className="detail-row">
              <span>Card Sales</span>
              <strong>{formatMoney(shift.cardSales)}</strong>
            </div>
            <div className="detail-row">
              <span>GCash Sales</span>
              <strong>{formatMoney(shift.gcashSales)}</strong>
            </div>
            <div className="detail-row">
              <span>Bank Transfer</span>
              <strong>{formatMoney(shift.bankSales)}</strong>
            </div>
          </div>

          <div className="surface-card">
            <h2>Close Shift</h2>
            <div className="detail-row">
              <span>Expected Cash</span>
              <strong>{formatMoney(shift.expectedCash)}</strong>
            </div>
            <label className="input-row">
              Counted Cash
              <input type="number" placeholder="0.00" defaultValue={shift.countedCash} />
            </label>
            <div className="detail-row">
              <span>Variance</span>
              <strong className={shift.variance < 0 ? 'danger' : 'success'}>
                {formatMoney(shift.variance)}
              </strong>
            </div>
            <button type="button" className="primary full">
              Close Shift
            </button>
            <p className="hint">
              Manager approval required if variance exceeds threshold.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
