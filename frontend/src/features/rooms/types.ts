export type RoomStatus =
  | 'Available'
  | 'Occupied'
  | 'Reserved'
  | 'Cleaning'
  | 'Maintenance'
  | 'Checkout Pending'

export interface Room {
  id: string
  roomNo: string
  floor: number
  type: string
  status: RoomStatus
  guestName?: string
  balance?: number
}
