export interface ShiftSummary {
  outlet: string
  openedBy: string
  openedAt: string
  openingFloat: number
  cashSales: number
  cardSales: number
  gcashSales: number
  bankSales: number
  expectedCash: number
  countedCash: number
  variance: number
  status: 'Open' | 'Closed'
}
