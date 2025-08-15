export interface Tiers {
  id: number
  name?: string
  cost: string
  trial: number
  interval: string
  interval_count: number
  description?: string | null
  features?: string[] | null
  on_request: boolean
}

export enum PAY_STATUS {
  success = 'success',
  failure = 'failure',
}

export type TiersResponse = Tiers[];

export type ChooseTierResponse = { url: string };
