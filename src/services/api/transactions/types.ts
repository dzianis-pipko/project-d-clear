
export interface Transaction {
  id: number
  user_id: number
  time: string
  amount: number
  reason_type: number
  custom_reason: any
  transaction_type: string
}

export interface TransactionResponse {
  transactions: Transaction[]
  user_coins: number
  page: number
  has_next: boolean
  has_previous: boolean
}
