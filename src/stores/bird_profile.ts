import useCrud from '@/composables/pinia/useCrud'
import { defineStore} from 'pinia'


export const birdProfileStore = defineStore('bird_profile', () => {

  const crud = useCrud({
    resource: {
      identifier: 'bird_profile_id',
      path: 'bird_profiles'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })


  return {
    ...crud
  }
})

  