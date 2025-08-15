
export interface BrokerOrnization {
  symbol: string
  company_name: string
  quantity: number
  logo: string
  polls?: number
  last_update: Date
}

export type ResponseBrokerOranizations =  BrokerOrnization[]