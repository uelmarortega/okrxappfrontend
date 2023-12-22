import { format, parseISO } from 'date-fns'
import { computed } from 'vue'

export default function useDays() {
  const days = computed(() => [
    { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
    { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
    { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
    { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
    { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
    { alias: 'Sa', name: 'Saturday', day_of_week: 'day-7' },
    { alias: 'Su', name: 'Sunday', day_of_week: 'day-1' }
  ])

  const weekDays = computed(() => [
    { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
    { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
    { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
    { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
    { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
  ])

  // functions
  function getCurrentDay(date: string) {
    const _date = parseISO(date)
    const name = format(_date, 'eeee')
    return days.value.find((i) => i.name == name)
  }

  return {
    getCurrentDay,
    days,
    weekDays
  }
}
