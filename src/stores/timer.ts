// npm dependencies
import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'
import { isSameDay, startOfDay } from 'date-fns'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useSessionAttendanceTimer from '@/composables/utils/Timer/useSessionAttendanceTimer'

// types
import type { Timer } from '@/types/Timer/Timer'

// stores
import { authStore } from './auth'
import { userStore } from './user'

export const timerStore = defineStore('timer', () => {
  // states
  const dateTime = ref<Date>(new Date())
  const date = ref<Date>(startOfDay(new Date()))

  const crud = useCrud({
    resource: {
      identifier: 'timer_id',
      path: 'timers'
    },
    seedRelatedModels: (timer) => {
      if (timer.facilitator) {
        userStore().insert(timer.facilitator)
      }
    }
  })

  // methods
  function initiateTimer() {
    setInterval(() => {
      dateTime.value = new Date()

      if (!isSameDay(date.value, new Date())) {
        date.value = startOfDay(new Date())
      }
    }, 1000)
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (timerable_id: number, timerable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.timers.${timerable_id}.${timerable_type}`

    return crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.timer.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.timer.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.timer.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  // methods
  function setCurrentDate(date: Date) {
    dateTime.value = date
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Timer[]>,
    listen,
    dateTime,
    date,
    initiateTimer,
    ...useSessionAttendanceTimer(crud),
    setCurrentDate
  }
})
