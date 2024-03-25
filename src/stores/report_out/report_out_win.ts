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
        const match_report_out_win = crud.entries.value.find(i => i.report_out_win_id === e.model.report_out_win_id)

        if (match_report_out_win && match_report_out_win.updated_at != e.model.updated_at) {
          crud.find(match_report_out_win.report_out_win_id)
        } else {
          crud.insert(e.model)
        }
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
