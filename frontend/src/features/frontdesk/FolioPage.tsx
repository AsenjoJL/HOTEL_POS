import { useMemo, useState } from 'react'
import './folio.css'
import { activity, charges, guest, notes, payments, stay } from './folioConfig'

const tabs = ['Charges', 'Payments', 'Summary', 'Notes'] as const
type Tab = (typeof tabs)[number]

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function FolioPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Charges')

  const totals = useMemo(() => {
    const chargesTotal = charges.reduce((sum, c) => sum + c.amount, 0)
    const paymentsTotal = payments.reduce((sum, p) => sum + p.amount, 0)
    const balance = chargesTotal - paymentsTotal
    return { chargesTotal, paymentsTotal, balance }
  }, [])

  return (
    <div className="folio-page">
      <div className="folio-shell">
        <header className="folio-header">
          <div>
            <h1>Folio</h1>
            <p>Room {stay.roomNo} • {stay.roomType}</p>
          </div>
          <div className="folio-actions">
            <button type="button" className="ghost">Print Folio</button>
            <button type="button" className="secondary">Add Payment</button>
            <button type="button" className="primary">Add Charge</button>
            <button type="button" className="primary strong">Checkout</button>
          </div>
        </header>

        <section className="folio-summary">
          <div className="guest-card">
            <div className="guest-name">{guest.fullName}</div>
            <div className="guest-meta">{guest.phone}</div>
            <div className="guest-meta">{guest.email}</div>
          </div>

          <div className="stay-card">
            <div>
              <span>Check-in</span>
              <strong>{stay.checkIn}</strong>
            </div>
            <div>
              <span>Check-out</span>
              <strong>{stay.checkOut}</strong>
            </div>
            <div>
              <span>Nights</span>
              <strong>{stay.nights}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong className="status-pill">{stay.status}</strong>
            </div>
          </div>

          <div className="balance-card">
            <div className="balance-label">Current Balance</div>
            <div className={`balance-value ${totals.balance > 0 ? 'is-due' : 'is-clear'}`}>
              {formatMoney(totals.balance)}
            </div>
            <div className="balance-meta">
              Charges {formatMoney(totals.chargesTotal)} • Paid {formatMoney(totals.paymentsTotal)}
            </div>
          </div>
        </section>

        <section className="tab-bar">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${activeTab === tab ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </section>

        {activeTab === 'Charges' && (
          <section className="surface-card">
            <h2>Charges</h2>
            <div className="table">
              <div className="table-row header">
                <span>Date</span>
                <span>Category</span>
                <span>Description</span>
                <span>Qty</span>
                <span>Unit Price</span>
                <span>Amount</span>
                <span>Added By</span>
              </div>
              {charges.map((charge) => (
                <div className="table-row" key={charge.id}>
                  <span>{charge.date}</span>
                  <span>{charge.category}</span>
                  <span>{charge.description}</span>
                  <span>{charge.qty}</span>
                  <span>{formatMoney(charge.unitPrice)}</span>
                  <span>{formatMoney(charge.amount)}</span>
                  <span>{charge.addedBy}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Payments' && (
          <section className="surface-card">
            <h2>Payments</h2>
            <div className="table">
              <div className="table-row header">
                <span>Date</span>
                <span>Method</span>
                <span>Amount</span>
                <span>Reference</span>
                <span>Received By</span>
              </div>
              {payments.map((payment) => (
                <div className="table-row" key={payment.id}>
                  <span>{payment.date}</span>
                  <span>{payment.method}</span>
                  <span>{formatMoney(payment.amount)}</span>
                  <span>{payment.referenceNo ?? '—'}</span>
                  <span>{payment.receivedBy}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Summary' && (
          <section className="surface-card">
            <h2>Summary</h2>
            <div className="summary-grid">
              <div>
                <span>Subtotal</span>
                <strong>{formatMoney(totals.chargesTotal)}</strong>
              </div>
              <div>
                <span>Total Paid</span>
                <strong>{formatMoney(totals.paymentsTotal)}</strong>
              </div>
              <div>
                <span>Balance</span>
                <strong>{formatMoney(totals.balance)}</strong>
              </div>
              <div>
                <span>Payment Status</span>
                <strong>{totals.balance > 0 ? 'Pending' : 'Paid'}</strong>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'Notes' && (
          <section className="surface-card">
            <h2>Notes</h2>
            <textarea className="notes" defaultValue={notes} />
            <h3>Activity Log</h3>
            <div className="activity">
              {activity.map((item) => (
                <div className="activity-row" key={item.id}>
                  <span>{item.message}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
