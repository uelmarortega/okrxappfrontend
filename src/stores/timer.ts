import { ref } from 'vue'
import { defineStore } from 'pinia'
import { isSameDay } from 'date-fns'

export const timerStore = defineStore('timer', () => {
  const dateTime = ref<Date>(new Date())
  const date = ref<Date>(new Date())

  function initiateTimer() {
    setInterval(() => {
      dateTime.value = new Date()

      if (!isSameDay(date.value, new Date)) {
        date.value = new Date()
      }
    }, 1000)
  }

  return { dateTime, date, initiateTimer }
})
