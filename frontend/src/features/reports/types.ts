export interface ReportCard {
  title: string
  value: string
  meta?: string
}

export interface SalesByItem {
  name: string
  qty: number
  total: number
}

export interface VoidRefund {
  ref: string
  type: 'Void' | 'Refund'
  amount: number
  reason: string
  time: string
}

export interface OutstandingFolio {
  guest: string
  room: string
  balance: number
  status: 'Pending' | 'Overdue'
}
