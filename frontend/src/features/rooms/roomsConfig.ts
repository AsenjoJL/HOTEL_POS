import type { Room } from './types'

export const rooms: Room[] = [
  { id: 'r101', roomNo: '101', floor: 1, type: 'Standard', status: 'Available' },
  { id: 'r102', roomNo: '102', floor: 1, type: 'Standard', status: 'Cleaning' },
  { id: 'r201', roomNo: '201', floor: 2, type: 'Deluxe', status: 'Occupied', guestName: 'Amelia Cruz', balance: 3240 },
  { id: 'r202', roomNo: '202', floor: 2, type: 'Deluxe', status: 'Reserved' },
  { id: 'r203', roomNo: '203', floor: 2, type: 'Deluxe', status: 'Occupied', guestName: 'David Nguyen', balance: 1890 },
  { id: 'r305', roomNo: '305', floor: 3, type: 'Suite', status: 'Checkout Pending', guestName: 'Lina Santos', balance: 5670 },
  { id: 'r401', roomNo: '401', floor: 4, type: 'Suite', status: 'Maintenance' },
  { id: 'r402', roomNo: '402', floor: 4, type: 'Suite', status: 'Available' },
  { id: 'r403', roomNo: '403', floor: 4, type: 'Suite', status: 'Available'},
]
