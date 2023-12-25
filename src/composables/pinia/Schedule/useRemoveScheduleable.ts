// composables
import type { Schedule } from '@/types/Schedule/Schedule'
import { huddleStore } from '@/stores/huddle/huddle'
import Model from '@/enum/modules/Model'

export default function useRemoveScheduleable(crud: any) {
  function removeScheduleable(schedule_id: number) {
    const schedule: Schedule = crud.entries.value.find(
      (schedule: Schedule) => schedule.schedule_id === schedule_id
    )

    switch (schedule.scheduleable_type) {
      case Model.Huddle:
        huddleStore().remove({ huddle_id: schedule.scheduleable_id })
        break
      case Model.OneOnOne:
        huddleStore().remove({ huddle_id: schedule.scheduleable_id })
        break
    }
  }

  return {
    removeScheduleable,
  }
}
