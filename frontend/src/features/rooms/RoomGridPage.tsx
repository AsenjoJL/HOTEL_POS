import { useMemo, useState } from 'react'
import './rooms.css'
import { rooms } from './roomsConfig'
import type { RoomStatus } from './types'

const statusOptions: Array<'All' | RoomStatus> = [
  'All',
  'Available',
  'Occupied',
  'Reserved',
  'Cleaning',
  'Maintenance',
  'Checkout Pending',
]

export default function RoomGridPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'All' | RoomStatus>('All')
  const [floor, setFloor] = useState<'All' | number>('All')

  const floors = useMemo(
    () => Array.from(new Set(rooms.map((r) => r.floor))).sort(),
    [],
  )

  const filtered = useMemo(() => {
    return rooms
      .filter((room) => {
        const term = search.trim().toLowerCase()
        const matchesSearch =
          !term ||
          room.roomNo.includes(term) ||
          (room.guestName ?? '').toLowerCase().includes(term)

        const matchesStatus = status === 'All' || room.status === status
        const matchesFloor = floor === 'All' || room.floor === floor

        return matchesSearch && matchesStatus && matchesFloor
      })
      .sort((a, b) => Number(a.roomNo) - Number(b.roomNo))
  }, [search, status, floor])

  return (
    <div className="rooms-page">
      <div className="rooms-shell">
        <header className="rooms-header">
          <div>
            <h1>Room Grid</h1>
            <p>Live room status and quick actions.</p>
          </div>
          <div className="rooms-filters">
            <input
              type="text"
              placeholder="Search room or guest..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={status} onChange={(e) => setStatus(e.target.value as RoomStatus | 'All')}>
              {statusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <select value={floor} onChange={(e) => setFloor(e.target.value === 'All' ? 'All' : Number(e.target.value))}>
              <option value="All">All Floors</option>
              {floors.map((f) => (
                <option key={f} value={f}>
                  Floor {f}
                </option>
              ))}
            </select>
          </div>
        </header>

        <section className="rooms-grid">
          {filtered.map((room) => (
            <div className="room-card" key={room.id}>
              <div className="room-top">
                <div>
                  <div className="room-no">Room {room.roomNo}</div>
                  <div className="room-type">{room.type}</div>
                </div>
                <span className={`room-status status-${room.status.replace(' ', '').toLowerCase()}`}>
                  {room.status}
                </span>
              </div>

              {room.guestName && (
                <div className="room-guest">Guest: {room.guestName}</div>
              )}

              {room.balance && room.balance > 0 && (
                <div className="room-balance">Balance: ₱ {room.balance.toLocaleString()}</div>
              )}

              <div className="room-actions">
                <button type="button" className="btn ghost">Open Folio</button>
                <button type="button" className="btn secondary">Add Charges</button>
                <button
                  type="button"
                  className="btn primary"
                  disabled={room.status !== 'Checkout Pending'}
                >
                  Checkout
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}
