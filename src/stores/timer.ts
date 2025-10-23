// npm dependencies
import { ref, computed, watch, type Ref } from 'vue'
import { defineStore } from 'pinia'
import { isSameDay, startOfDay } from 'date-fns'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useSessionAttendanceTimer from '@/composables/utils/Timer/useSessionAttendanceTimer'

// types
import type { Timer } from '@/types/Timer/Timer'
import TimerStatus from '@/enum/modules/timer/TimerStatus'

// stores
import { authStore } from './auth'
import { userStore } from './user'

export const timerStore = defineStore('timer', () => {
  // states
  const dateTime = ref<Date>(new Date())
  const date = ref<Date>(startOfDay(new Date()))
  let intervalId: number | null = null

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
    if (intervalId) return // Prevent multiple intervals
    
    intervalId = setInterval(() => {
      dateTime.value = new Date()

      if (!isSameDay(date.value, new Date())) {
        date.value = startOfDay(new Date())
      }
    }, 1000)
  }

  function stopTimer() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  // Computed property to track running timers
  const runningTimers = computed(() => 
    crud.entries.value.filter((timer: Timer) => timer.status === TimerStatus.InProgress)
  )

  // Watch for changes in running timers to manage the interval
  watch(runningTimers, (newRunningTimers, oldRunningTimers) => {
    const hadRunningTimers = (oldRunningTimers?.length || 0) > 0
    const hasRunningTimers = newRunningTimers.length > 0
    
    // Start timer when first timer becomes active
    if (!hadRunningTimers && hasRunningTimers) {
      console.log('initiateTimer')
      initiateTimer()
    }
    
    // Stop timer when no timers are running
    if (hadRunningTimers && !hasRunningTimers) {
      console.log('stopTimer')
      stopTimer()
    }
  }, { immediate: true })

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
    stopTimer,
    ...useSessionAttendanceTimer(crud),
    setCurrentDate
  }
})
