import useCrud from '@/composables/pinia/useCrud'
import type { CoreValueRating } from '@/types/CoreValue/CoreValueRating'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { userStore } from '../user'

export const coreValueRatingStore = defineStore('core_value_rating', () => {
  const crud = useCrud({
    resource: {
      identifier: 'core_value_rating_id',
      path: 'core_value_ratings'
    },
    allowComplexProps: true,
    seedRelatedModels: (core_value_rating) => {
      if (core_value_rating.rater) {
        userStore().insert(core_value_rating.rater)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<CoreValueRating[]>,
  }
})
