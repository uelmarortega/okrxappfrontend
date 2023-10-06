import { defineStore } from "pinia";
import { startOfDay } from "date-fns";

export const fromDateFnsStore = defineStore({
  id: 'fromDateFns',
  state: () => ({
    currentDate: startOfDay(new Date),
  }),
  getters: {
    currentDate() {
      return startOfDay(new Date)
    }
  },

})