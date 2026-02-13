import type { AuditLog } from './types'

export const auditLogs: AuditLog[] = [
  {
    id: 'a1',
    user: 'Cashier 1',
    action: 'LOGIN_SUCCESS',
    entity: 'User',
    entityId: 'u-102',
    time: 'Feb 10, 2026 • 08:01 AM',
    ip: '10.0.0.21',
  },
  {
    id: 'a2',
    user: 'Outlet Staff',
    action: 'CREATE_ORDER',
    entity: 'Order',
    entityId: 'ORD-4102',
    time: 'Feb 10, 2026 • 08:12 AM',
    ip: '10.0.0.32',
  },
  {
    id: 'a3',
    user: 'Manager',
    action: 'APPLY_DISCOUNT',
    entity: 'Order',
    entityId: 'ORD-4102',
    time: 'Feb 10, 2026 • 08:15 AM',
    ip: '10.0.0.12',
  },
  {
    id: 'a4',
    user: 'Front Desk',
    action: 'POST_FOLIO_CHARGE',
    entity: 'Folio',
    entityId: 'FOL-2203',
    time: 'Feb 10, 2026 • 09:02 AM',
    ip: '10.0.0.18',
  },
  {
    id: 'a5',
    user: 'Cashier 2',
    action: 'RECEIVE_PAYMENT',
    entity: 'Payment',
    entityId: 'PAY-8831',
    time: 'Feb 10, 2026 • 09:40 AM',
    ip: '10.0.0.25',
  },
]
