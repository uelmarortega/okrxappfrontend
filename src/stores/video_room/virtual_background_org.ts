import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { VirtualBackgroundOrg } from '@/types/VideoRoom/VirtualBackgroundOrg'

export const virtualBackgroundOrgStore = defineStore('virtual_background_org', () => {
  const crud = useCrud({
    resource: {
      identifier: 'virtual_background_org_id',
      path: 'virtual_background_orgs'
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as VirtualBackgroundOrg[]
  }
})
