export type OrderType = 'Dine In' | 'Takeaway' | 'Room Service'

export interface Category {
  id: string
  name: string
}

export interface MenuItem {
  id: string
  name: string
  price: number
  categoryId: string
}

export interface CartItem {
  id: string
  name: string
  price: number
  qty: number
  notes?: string
}
