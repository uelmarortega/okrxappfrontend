import useCrud from '@/composables/pinia/useCrud'
import type { OAuthProvider } from '@/types/OAuthProvider/OAuthProvider'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

export const oauthProviderStore = defineStore('oauth_provider', () => {
  const crud = useCrud({
    resource: {
      identifier: 'oauth_provider_id',
      path: 'oauth_providers'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  return {
    ...crud,
    entries: crud.entries as Ref<OAuthProvider[]>
  }
})
