export type FolioStatus = 'Occupied' | 'Checkout Pending' | 'Closed'

export interface Guest {
  fullName: string
  phone: string
  email: string
}

export interface StayInfo {
  roomNo: string
  roomType: string
  checkIn: string
  checkOut: string
  nights: number
  status: FolioStatus
}

export interface Charge {
  id: string
  date: string
  category: string
  description: string
  qty: number
  unitPrice: number
  amount: number
  addedBy: string
  isVoided?: boolean
}

export interface Payment {
  id: string
  date: string
  method: string
  amount: number
  referenceNo?: string
  receivedBy: string
}

export interface ActivityItem {
  id: string
  message: string
  time: string
}
