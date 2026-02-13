import { useMemo, useState } from 'react'
import './users.css'
import { users } from './usersConfig.ts'
import type { Role, UserStatus } from './types'

const roles: Array<'All' | Role> = [
  'All',
  'Admin',
  'Manager',
  'Front Desk',
  'Cashier',
  'Outlet Staff',
]

const statuses: Array<'All' | UserStatus> = ['All', 'Active', 'Inactive']

export default function UserManagementPage() {
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<'All' | Role>('All')
  const [status, setStatus] = useState<'All' | UserStatus>('All')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return users.filter((u) => {
      const matchesSearch =
        !term ||
        u.name.toLowerCase().includes(term) ||
        u.username.toLowerCase().includes(term)
      const matchesRole = role === 'All' || u.role === role
      const matchesStatus = status === 'All' || u.status === status
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [search, role, status])

  return (
    <div className="users-page">
      <div className="users-shell">
        <header className="users-header">
          <div>
            <h1>User Management</h1>
            <p>Staff accounts and role assignments.</p>
          </div>
          <button type="button" className="btn primary">Add Staff</button>
        </header>

        <div className="users-filters">
          <input
            type="text"
            placeholder="Search name or username..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={role} onChange={(e) => setRole(e.target.value as Role | 'All')}>
            {roles.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value as UserStatus | 'All')}>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <section className="surface-card">
          <div className="table">
            <div className="table-row header">
              <span>Name</span>
              <span>Username</span>
              <span>Role</span>
              <span>Status</span>
              <span>Last Login</span>
              <span>Actions</span>
            </div>
            {filtered.map((u) => (
              <div className="table-row" key={u.id}>
                <span>{u.name}</span>
                <span>{u.username}</span>
                <span>{u.role}</span>
                <span className={u.status === 'Active' ? 'status active' : 'status inactive'}>
                  {u.status}
                </span>
                <span>{u.lastLogin}</span>
                <span className="actions">
                  <button type="button" className="btn ghost">Edit</button>
                  <button type="button" className="btn secondary">
                    {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                  </button>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
