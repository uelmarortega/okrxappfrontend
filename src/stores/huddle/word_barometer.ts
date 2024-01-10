import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import type { WordBarometer } from '@/types/Huddle/WordBarometer'
import type { Ref } from 'vue'

export const wordBarometerStore = defineStore('word_barometer', () => {
  const crud = useCrud({
    resource: {
      identifier: 'word_barometer_id',
      path: 'word_barometers'
    },
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.wordBarometer.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.wordBarometer.updated', (e: { model: any }) => {
        console.log(e.model)
        crud.insert(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<WordBarometer[]>,
    listen
  }
})
