import './receipt.css'

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function ReceiptPage() {
  const receipt = {
    hotel: 'Asenter Hotel',
    address: '123 Seaside Ave, Manila',
    receiptNo: 'EB-RES-2026-000123',
    date: 'Feb 13, 2026 • 10:15 AM',
    cashier: 'Cashier 1',
    guest: 'Lina Santos',
    room: '410',
    method: 'Card',
    reference: 'AUTH-338192',
    total: 5980,
    balance: 0,
  }

  const invoiceLines = [
    { desc: 'Nightly Room Rate', qty: 3, price: 5200 },
    { desc: 'Breakfast Buffet', qty: 2, price: 480 },
    { desc: 'Mini-bar Snacks', qty: 1, price: 380 },
  ]

  const subtotal = invoiceLines.reduce((sum, l) => sum + l.qty * l.price, 0)
  const tax = Math.round(subtotal * 0.12)
  const service = Math.round(subtotal * 0.1)
  const total = subtotal + tax + service

  return (
    <div className="receipt-page">
      <div className="receipt-shell">
        <header className="receipt-header">
          <h1>Receipt & Invoice</h1>
          <p>Print‑ready previews for guests.</p>
        </header>

        <section className="receipt-grid">
          <div className="surface-card">
            <h2>Receipt</h2>
            <div className="receipt-block">
              <strong>{receipt.hotel}</strong>
              <div>{receipt.address}</div>
              <div>Receipt No: {receipt.receiptNo}</div>
              <div>Date: {receipt.date}</div>
              <div>Cashier: {receipt.cashier}</div>
              <div>Guest: {receipt.guest}</div>
              <div>Room: {receipt.room}</div>
              <div>Method: {receipt.method}</div>
              <div>Reference: {receipt.reference}</div>
              <div className="receipt-total">Paid: {formatMoney(receipt.total)}</div>
              <div>Balance: {formatMoney(receipt.balance)}</div>
            </div>
          </div>

          <div className="surface-card">
            <h2>Invoice</h2>
            <div className="invoice-table">
              {invoiceLines.map((line) => (
                <div className="invoice-row" key={line.desc}>
                  <span>{line.desc}</span>
                  <span>{line.qty}</span>
                  <span>{formatMoney(line.price)}</span>
                  <span>{formatMoney(line.qty * line.price)}</span>
                </div>
              ))}
            </div>
            <div className="invoice-summary">
              <div><span>Subtotal</span><strong>{formatMoney(subtotal)}</strong></div>
              <div><span>Tax</span><strong>{formatMoney(tax)}</strong></div>
              <div><span>Service</span><strong>{formatMoney(service)}</strong></div>
              <div className="total"><span>Total</span><strong>{formatMoney(total)}</strong></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
