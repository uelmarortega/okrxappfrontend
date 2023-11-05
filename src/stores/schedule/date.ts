import { defineStore } from 'pinia'
import { startOfDay, startOfWeek, endOfWeek, startOfMonth } from 'date-fns'

export const dateStore = defineStore({
  id: 'dateStore',
  state: () => ({
    currentDate: startOfDay(new Date()),
    startOfWeek: startOfWeek(new Date(), { weekStartsOn: 0 }),
    endOfWeek: endOfWeek(new Date(), { weekStartsOn: 0 }),
    currentMonth: startOfMonth(new Date())
  }),
  getters: {
    currentDate() {
      return startOfDay(new Date())
    },
    startOfWeek() {
      return startOfWeek(new Date(), { weekStartsOn: 0 })
    },
    endOfWeek() {
      return endOfWeek(new Date(), { weekStartsOn: 0 })
    },
    startOfMonth() {
      return startOfMonth(new Date())
    }
  }
})
