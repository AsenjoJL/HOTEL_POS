import type { Guest, StayInfo, Charge, Payment, ActivityItem } from './types'

export const guest: Guest = {
  fullName: 'Lina Santos',
  phone: '+63 917 555 1122',
  email: 'lina.santos@email.com',
}

export const stay: StayInfo = {
  roomNo: '410',
  roomType: 'Deluxe King',
  checkIn: '2026-02-07',
  checkOut: '2026-02-10',
  nights: 3,
  status: 'Occupied',
}

export const charges: Charge[] = [
  {
    id: 'c1',
    date: 'Feb 7, 2026 • 2:14 PM',
    category: 'Room',
    description: 'Nightly Room Rate',
    qty: 1,
    unitPrice: 5200,
    amount: 5200,
    addedBy: 'Front Desk',
  },
  {
    id: 'c2',
    date: 'Feb 8, 2026 • 9:42 AM',
    category: 'Restaurant',
    description: 'Breakfast Buffet',
    qty: 2,
    unitPrice: 480,
    amount: 960,
    addedBy: 'Outlet POS',
  },
  {
    id: 'c3',
    date: 'Feb 9, 2026 • 7:20 PM',
    category: 'Mini-bar',
    description: 'Mini-bar Snacks',
    qty: 1,
    unitPrice: 380,
    amount: 380,
    addedBy: 'Housekeeping',
  },
]

export const payments: Payment[] = [
  {
    id: 'p1',
    date: 'Feb 7, 2026 • 2:20 PM',
    method: 'Card',
    amount: 3000,
    referenceNo: 'AUTH-338192',
    receivedBy: 'Cashier 1',
  },
]

export const notes = `Guest requested late checkout at 2:00 PM.
Laundry pickup scheduled for 9:00 AM.`

export const activity: ActivityItem[] = [
  { id: 'a1', message: 'Charge added by Front Desk', time: 'Feb 7, 2:14 PM' },
  { id: 'a2', message: 'Payment received by Cashier 1', time: 'Feb 7, 2:20 PM' },
  { id: 'a3', message: 'POS charge posted (Breakfast Buffet)', time: 'Feb 8, 9:42 AM' },
]
