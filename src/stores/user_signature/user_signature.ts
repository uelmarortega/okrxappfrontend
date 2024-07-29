import { ref } from 'vue'
import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'

export const userSignatureStore = defineStore('user_signature', () => {

  const currentImgUploaded = ref<string | null>(null);
  const currentSignature = ref<string | null>(null);
  const isLoading = ref(false)
  const crud = useCrud({
    resource: {
      identifier: 'signature_id',
      path: 'user_signatures'
    },
    allowComplexProps: true,
    seedRelatedModels: () => { }
  })


  /**
   * Listen to Broadcast Channel
   */
  const listen = (member_id: number) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.signatures.${member_id}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.signatures.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.signatures.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    listen,
    currentImgUploaded,
    currentSignature,
    isLoading
  }
})
