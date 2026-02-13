import type { StatItem, QuickAction, MiniFolio } from '../auth/types'

export const roomSummary: StatItem[] = [
  { label: 'Available', value: '42', tone: 'success', meta: 'Ready now' },
  { label: 'Occupied', value: '68', tone: 'info', meta: 'Checked in' },
  { label: 'Cleaning', value: '9', tone: 'warning', meta: 'In progress' },
  { label: 'Out of service', value: '5', tone: 'danger', meta: 'Maintenance' },
]

export const todayStats: StatItem[] = [
  { label: 'Check-ins', value: '18', tone: 'info' },
  { label: 'Check-outs', value: '14', tone: 'warning' },
  { label: 'Walk-ins', value: '6', tone: 'neutral' },
]

export const salesSummary: StatItem[] = [
  { label: 'Total Sales', value: '₱ 182,450', tone: 'success' },
  { label: 'Room Charges', value: '₱ 98,300', tone: 'info' },
  { label: 'Outlet POS', value: '₱ 84,150', tone: 'neutral' },
]

export const quickActions: QuickAction[] = [
  { label: 'Open Room Grid', description: 'Manage rooms and folios' },
  { label: 'New Walk-in Sale', description: 'Create outlet order' },
  { label: 'Search Guest/Folio', description: 'Find guest by name or room' },
  { label: 'Reports', description: 'View daily sales & cashier summary' },
]

export const pendingFolios: MiniFolio[] = [
  { guest: 'Amelia Cruz', room: '305', balance: '₱ 3,240', status: 'Pending' },
  { guest: 'David Nguyen', room: '214', balance: '₱ 1,890', status: 'Pending' },
  { guest: 'Lina Santos', room: '410', balance: '₱ 5,670', status: 'Overdue' },
]
