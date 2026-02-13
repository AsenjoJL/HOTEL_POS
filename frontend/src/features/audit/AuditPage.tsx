import './audit.css'
import { auditLogs } from './auditConfig'

export default function AuditPage() {
  return (
    <div className="audit-page">
      <div className="audit-shell">
        <header className="audit-header">
          <div>
            <h1>Audit Logs</h1>
            <p>Append-only record of critical POS actions.</p>
          </div>
          <div className="filters">
            <input type="date" />
            <select>
              <option>All Users</option>
              <option>Manager</option>
              <option>Front Desk</option>
              <option>Cashier</option>
              <option>Outlet Staff</option>
            </select>
            <select>
              <option>All Actions</option>
              <option>LOGIN_SUCCESS</option>
              <option>CREATE_ORDER</option>
              <option>APPLY_DISCOUNT</option>
              <option>VOID_ORDER</option>
              <option>POST_FOLIO_CHARGE</option>
            </select>
            <button type="button" className="primary">Apply</button>
          </div>
        </header>

        <section className="surface-card">
          <div className="table">
            <div className="table-row header">
              <span>User</span>
              <span>Action</span>
              <span>Entity</span>
              <span>Entity ID</span>
              <span>Time</span>
              <span>IP</span>
            </div>
            {auditLogs.map((log) => (
              <div className="table-row" key={log.id}>
                <span>{log.user}</span>
                <span className="action">{log.action}</span>
                <span>{log.entity}</span>
                <span>{log.entityId}</span>
                <span>{log.time}</span>
                <span>{log.ip}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
