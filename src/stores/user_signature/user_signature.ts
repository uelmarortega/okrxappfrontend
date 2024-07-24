import { ref } from 'vue'
import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const userSignatureStore = defineStore('user_signature', () => {

  const currentImgUploaded = ref<string | null>(null);
  const currentSignature = ref<string | null>(null);
  const crud = useCrud({
    resource: {
      identifier: 'signature_id',
      path: 'user_signatures'
    },
    allowComplexProps: true,
    seedRelatedModels: () => { }
  })

  return {
    ...crud,
    currentImgUploaded,
    currentSignature
  }
})
