import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import type { TopWin } from '@/types/Huddle/TopWin'
import type { Ref } from 'vue'

export const topWinStore = defineStore('top_win', () => {
  const crud = useCrud({
    resource: {
      identifier: 'win_id',
      path: 'wins'
    },
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.win.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.win.updated', (e: { model: any }) => {
        console.log(e.model)
        crud.insert(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<TopWin[]>,
    listen
  }
})
