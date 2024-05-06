import { computed, ref } from "vue"
import { startOfWeek as vStartOfWeek, endOfWeek as vEndOfWeek, startOfMonth, endOfMonth as vEndOfMonth, startOfQuarter as vStartOfQuarter, endOfQuarter as vEndOfQuarter, startOfYear as vStartOfYear, endOfYear as vEndOfYear } from "date-fns"

export default function useScheduleCalendarNavigator() {
  const currentDate = ref(new Date)

  // computed
  const startOfWeek = computed(() => vStartOfWeek(currentDate.value))
  const endOfWeek = computed(() => vEndOfWeek(currentDate.value))
  const currentMonth = computed(() => startOfMonth(currentDate.value))
  const endOfMonth = computed(() => vEndOfMonth(currentDate.value))
  const startOfQuarter = computed(() => vStartOfQuarter(currentDate.value))
  const endOfQuarter = computed(() => vEndOfQuarter(currentDate.value))
  const startOfYear = computed(() => vStartOfYear(currentDate.value))
  const endOfYear = computed(() => vEndOfYear(currentDate.value))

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
    endOfMonth,
    startOfQuarter,
    endOfQuarter,
    startOfYear,
    endOfYear
  }
}
