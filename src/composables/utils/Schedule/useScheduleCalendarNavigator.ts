import { computed, ref } from "vue"
import { startOfWeek as vStartOfWeek, endOfWeek as vEndOfWeek, startOfMonth, endOfMonth as vEndOfMonth } from "date-fns"

export default function useScheduleCalendarNavigator() {
  const currentDate = ref(new Date)

  // computed
  const startOfWeek = computed(() => vStartOfWeek(currentDate.value))
  const endOfWeek = computed(() => vEndOfWeek(currentDate.value))
  const currentMonth = computed(() => startOfMonth(currentDate.value))
  const endOfMonth = computed(() => vEndOfMonth(currentDate.value))

  // methods
  function setCurrentDate(date: Date) {
    currentDate.value = date
  }

  return {
    currentDate,
    setCurrentDate,
    startOfWeek,
    endOfWeek,
    currentMonth,
    endOfMonth
  }
}
