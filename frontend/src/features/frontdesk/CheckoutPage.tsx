import './checkout.css'
import { charges, payments, guest, stay } from './folioConfig'

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function CheckoutPage() {
  const chargesTotal = charges.reduce((sum, c) => sum + c.amount, 0)
  const paymentsTotal = payments.reduce((sum, p) => sum + p.amount, 0)
  const balance = chargesTotal - paymentsTotal
  const isPaid = balance <= 0

  return (
    <div className="checkout-page">
      <div className="checkout-shell">
        <header className="checkout-header">
          <div>
            <h1>Checkout</h1>
            <p>Room {stay.roomNo} • {guest.fullName}</p>
          </div>
          <div className="pill">Status: {stay.status}</div>
        </header>

        <section className="checkout-grid">
          <div className="surface-card">
            <h2>Folio Summary</h2>
            <div className="summary">
              <div>
                <span>Charges</span>
                <strong>{formatMoney(chargesTotal)}</strong>
              </div>
              <div>
                <span>Payments</span>
                <strong>{formatMoney(paymentsTotal)}</strong>
              </div>
              <div className="total">
                <span>Balance</span>
                <strong className={isPaid ? 'paid' : 'due'}>
                  {formatMoney(balance)}
                </strong>
              </div>
            </div>

            <div className="checklist">
              <h3>Final Checklist</h3>
              <label>
                <input type="checkbox" /> Mini-bar checked
              </label>
              <label>
                <input type="checkbox" /> Laundry posted
              </label>
              <label>
                <input type="checkbox" /> Discounts applied (if any)
              </label>
              <label>
                <input type="checkbox" /> Taxes/service charge reviewed
              </label>
            </div>
          </div>

          <div className="surface-card">
            <h2>Receive Payment</h2>
            <div className="payment-form">
              <label>
                Method
                <select>
                  <option>Cash</option>
                  <option>Card</option>
                  <option>GCash</option>
                  <option>Bank Transfer</option>
                </select>
              </label>

              <label>
                Amount
                <input type="number" placeholder="0.00" />
              </label>

              <label>
                Reference No. (optional)
                <input type="text" placeholder="AUTH-12345" />
              </label>

              <button className="primary full" type="button">
                Receive Payment
              </button>
            </div>

            <div className="divider" />

            <button className={`primary full ${isPaid ? '' : 'disabled'}`} type="button">
              Complete Checkout
            </button>

            <div className="hint">
              {isPaid
                ? 'Balance is zero. You can complete checkout.'
                : 'Checkout enabled once balance is fully paid.'}
            </div>
          </div>
        </section>

        <section className="surface-card">
          <h2>Final Receipt / Invoice</h2>
          <div className="receipt-preview">
            <div>
              <strong>Asenter Hotel</strong>
              <div>Receipt No: EB-RES-2026-000123</div>
              <div>Date: Feb 10, 2026</div>
            </div>
            <div>
              Guest: {guest.fullName}
            </div>
            <div>
              Room: {stay.roomNo} • {stay.roomType}
            </div>
            <div className="receipt-total">
              Total Paid: {formatMoney(paymentsTotal)}
            </div>
          </div>
          <div className="receipt-actions">
            <button type="button" className="ghost">Print Receipt</button>
            <button type="button" className="secondary">Print Invoice</button>
            <button type="button" className="ghost">Save PDF</button>
          </div>
        </section>
      </div>
    </div>
  )
}
