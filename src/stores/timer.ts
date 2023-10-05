import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const timerStore = defineStore('timer', () => {
  const date = ref<Date>(new Date())

  function initiateTimer() {
    setInterval(() => {
      date.value = new Date()
    }, 1000)
  }

  return { date, initiateTimer }
})
