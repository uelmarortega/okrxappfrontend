import { startOfWeek } from 'date-fns'
import { ref } from 'vue'

export default function useWeeklyPlanner() {
  const currentWeek = ref(startOfWeek(new Date()))
  const isWeeklyPlannerBusy = ref(false)

  function setCurrentWeek(date: Date) {
    currentWeek.value = startOfWeek(date)
  }

  function setIsWeeklyPlannerBusy(value: boolean) {
    isWeeklyPlannerBusy.value = value
  }

  return {
    currentWeek,
    setCurrentWeek,
    isWeeklyPlannerBusy,
    setIsWeeklyPlannerBusy,
  }
}
