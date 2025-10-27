// npm dependencies
import { computed, ref, type Ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { isSameDay, startOfDay } from 'date-fns'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useSessionAttendanceTimer from '@/composables/utils/Timer/useSessionAttendanceTimer'

// enums
import TimerStatus from '@/enum/modules/timer/TimerStatus'

// types
import type { Timer } from '@/types/Timer/Timer'

// stores
import { authStore } from './auth'
import { userStore } from './user'

export const timerStore = defineStore('timer', () => {
  // states
  const dateTime = ref<Date>(new Date())
  const date = ref<Date>(startOfDay(new Date()))
  let timerInterval: ReturnType<typeof setInterval> | null = null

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
    // Clear existing interval if any
    if (timerInterval !== null) {
      clearInterval(timerInterval)
    }

    timerInterval = setInterval(() => {
      dateTime.value = new Date()

      if (!isSameDay(date.value, new Date())) {
        date.value = startOfDay(new Date())
      }
    }, 1000)
  }

  function destroyTimer() {
    if (timerInterval !== null) {
      clearInterval(timerInterval)
      timerInterval = null
    }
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

  // Computed property to track running timers
  const runningTimers = computed(() =>
    crud.entries.value.filter((timer: Timer) => timer.status === TimerStatus.InProgress)
  )

  // Watch for changes in running timers to manage the interval
  watch(
    runningTimers,
    (newRunningTimers, oldRunningTimers) => {
      const hadRunningTimers = (oldRunningTimers?.length || 0) > 0
      const hasRunningTimers = newRunningTimers.length > 0

      // Start timer when first timer becomes active
      if (!hadRunningTimers && hasRunningTimers) {
        initiateTimer()
      }

      // Stop timer when no timers are running
      if (hadRunningTimers && !hasRunningTimers) {
        destroyTimer()
      }
    },
    { immediate: true }
  )

  return {
    ...crud,
    entries: crud.entries as Ref<Timer[]>,
    listen,
    dateTime,
    date,
    initiateTimer,
    destroyTimer,
    ...useSessionAttendanceTimer(crud),
    setCurrentDate
  }
})
