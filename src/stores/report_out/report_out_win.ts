import useCrud from '@/composables/pinia/useCrud'
import type { ReportOutWin } from '@/types/ReportOut/ReportOutWin'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'

export const reportOutWinStore = defineStore('report_out_win', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_win_id',
      path: 'report_out_wins'
    },
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.reportOutWin.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.reportOutWin.updated', (e: { model: any }) => {
        console.log('updated')
        crud.insert(e.model)
      })
      .listen('.reportOutWin.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as ReportOutWin[],
    listen,
  }
})
