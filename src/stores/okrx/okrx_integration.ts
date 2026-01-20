import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { type Ref } from 'vue'
import type { OkrxIntegration } from '@/types/Okrx/OkrxIntegration'

export const okrxIntegrationStore = defineStore('okrx_integration', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_integration_id',
      path: 'okrx_integrations'
    }
  })

  const isAlreadyIntegrated = (okrxId: number) => {
    return crud.entries.value.some((integration: OkrxIntegration) => integration.okrx_id === okrxId)
  }

  return {
    ...crud,
    isAlreadyIntegrated,
    entries: crud.entries as Ref<OkrxIntegration[]>,
  }
})
