import type { ReportCard, SalesByItem, VoidRefund, OutstandingFolio } from './types'

export const summaryCards: ReportCard[] = [
  { title: 'Total Sales', value: '₱ 182,450', meta: 'All outlets' },
  { title: 'Cash Sales', value: '₱ 58,200', meta: 'Cashier 1 + 2' },
  { title: 'Card Sales', value: '₱ 94,300', meta: 'Visa/Mastercard' },
  { title: 'GCash/Bank', value: '₱ 29,950', meta: 'Digital payments' },
]

export const salesByItem: SalesByItem[] = [
  { name: 'Breakfast Buffet', qty: 54, total: 25920 },
  { name: 'Grilled Salmon', qty: 32, total: 21760 },
  { name: 'Truffle Fries', qty: 41, total: 10660 },
  { name: 'House Blend Coffee', qty: 88, total: 14080 },
]

export const voidsRefunds: VoidRefund[] = [
  { ref: 'ORD-4102', type: 'Void', amount: 980, reason: 'Wrong item', time: '9:12 AM' },
  { ref: 'ORD-4118', type: 'Refund', amount: 540, reason: 'Duplicate charge', time: '1:44 PM' },
]

export const outstandingFolios: OutstandingFolio[] = [
  { guest: 'Amelia Cruz', room: '305', balance: 3240, status: 'Pending' },
  { guest: 'Lina Santos', room: '410', balance: 5670, status: 'Overdue' },
  { guest: 'David Nguyen', room: '214', balance: 1890, status: 'Pending' },
]
