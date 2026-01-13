import type OkrxIntegrationProvider from '@/enum/modules/okrx/OkrxIntegrationProvider'

export type OkrxIntegration = {
  okrx_integration_id: number
  organization_id: number
  created_by: number
  okrx_id: number
  provider: OkrxIntegrationProvider
  meta: string

  created_at: string
  updated_at: string
}
