type Subscription = {
  organization_id: number
  tier_key: string
  status: string
  consumables: Array<{
    id: number,
    total_balance: number,
    total_quantity: number,
  }>
}

export type { Subscription }
