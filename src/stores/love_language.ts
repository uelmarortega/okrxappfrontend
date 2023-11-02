import useCrud from '@/composables/pinia/useCrud'
import { defineStore} from 'pinia'


export const loveLanguageStore = defineStore('love_language', () => {

  const crud = useCrud({
    resource: {
      identifier: 'language_id',
      path: 'love_languages'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })


  return {
    ...crud
  }
})

  