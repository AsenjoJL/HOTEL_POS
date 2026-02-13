import { useMemo, useState } from 'react'
import './pos.css'
import { categories, menuItems } from './posConfig'
import type { CartItem, MenuItem, OrderType } from './types.ts'

const orderTypes: OrderType[] = ['Dine In', 'Takeaway', 'Room Service']

function formatMoney(amount: number) {
  return `₱ ${amount.toLocaleString()}`
}

export default function PosPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const [orderType, setOrderType] = useState<OrderType>('Dine In')
  const [cart, setCart] = useState<CartItem[]>([])
  const [roomNo, setRoomNo] = useState('')
  const [guestName, setGuestName] = useState('')

  const items = useMemo(
    () => menuItems.filter((item) => item.categoryId === activeCategory),
    [activeCategory],
  )

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const serviceCharge = Math.round(subtotal * 0.1)
  const tax = Math.round(subtotal * 0.12)
  const total = subtotal + serviceCharge + tax

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.id === item.id)
      if (existing) {
        return prev.map((line) =>
          line.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        )
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }]
    })
  }

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.id === id ? { ...line, qty: Math.max(1, line.qty + delta) } : line,
        )
        .filter((line) => line.qty > 0),
    )
  }

  return (
    <div className="pos-page">
      <div className="pos-shell">
        <header className="pos-header">
          <div>
            <h1>Outlet POS</h1>
            <p>Restaurant • Bar • Spa</p>
          </div>
          <div className="pos-controls">
            <div className="pill">Shift: Open</div>
            <div className="pill">Outlet: Main</div>
          </div>
        </header>

        <section className="pos-main">
          <aside className="pos-categories">
            <h2>Categories</h2>
            <div className="category-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>

          <section className="pos-menu">
            <div className="menu-header">
              <h2>Menu</h2>
              <div className="order-type">
                {orderTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`pill ${orderType === type ? 'pill-active' : ''}`}
                    onClick={() => setOrderType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-grid">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="menu-card"
                  onClick={() => addToCart(item)}
                >
                  <div className="menu-title">{item.name}</div>
                  <div className="menu-price">{formatMoney(item.price)}</div>
                </button>
              ))}
            </div>
          </section>

          <aside className="pos-cart">
            <div className="cart-header">
              <h2>Current Ticket</h2>
              <span className="pill">Table 12</span>
            </div>

            <div className="cart-list">
              {cart.length === 0 ? (
                <div className="empty">No items yet.</div>
              ) : (
                cart.map((line) => (
                  <div className="cart-row" key={line.id}>
                    <div>
                      <div className="cart-name">{line.name}</div>
                      <div className="cart-price">{formatMoney(line.price)}</div>
                    </div>
                    <div className="cart-qty">
                      <button type="button" onClick={() => updateQty(line.id, -1)}>
                        -
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => updateQty(line.id, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>
              <div>
                <span>Service Charge</span>
                <strong>{formatMoney(serviceCharge)}</strong>
              </div>
              <div>
                <span>Tax</span>
                <strong>{formatMoney(tax)}</strong>
              </div>
              <div className="total">
                <span>Total</span>
                <strong>{formatMoney(total)}</strong>
              </div>
            </div>

            <div className="charge-room">
              <h3>Charge to Room</h3>
              <input
                type="text"
                placeholder="Room No."
                value={roomNo}
                onChange={(event) => setRoomNo(event.target.value)}
              />
              <input
                type="text"
                placeholder="Guest Name"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
              />
              <button type="button" className="secondary">
                Room Bills
              </button>
            </div>

            <div className="pay-actions">
              <button type="button" className="primary full">
                Pay Now
              </button>
              <button type="button" className="ghost full">
                Save Ticket
              </button>
            </div>
          </aside>
        </section>
      </div>
    </div>
  )
}
