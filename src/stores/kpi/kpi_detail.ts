import useCrud from '@/composables/pinia/useCrud'
import type { KpiDetail } from '@/types/Kpi/KpiDetail'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import type { Channel } from 'laravel-echo'

export const kpiDetailStore = defineStore('kpi_detail', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpi_detail_id',
      path: 'kpi_details'
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.kpiDetail.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.kpiDetail.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<KpiDetail[]>,
    listen
  }
})
