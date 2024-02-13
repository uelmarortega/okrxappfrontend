import { startOfWeek } from 'date-fns'
import { ref } from 'vue'

export default function useWeeklyPlanner() {
  const currentWeek = ref(startOfWeek(new Date()))

  function setCurrentWeek(date: Date) {
    currentWeek.value = startOfWeek(date)
  }

  return {
    currentWeek,
    setCurrentWeek,
  }
}
