import { ref } from 'vue'

export default function useDateNavigation() {
  const currentDate = ref<Date>(new Date())

  // functions
  function setCurrentDate(date: Date) {
    currentDate.value = date
  }

  return {
    currentDate,
    setCurrentDate,
  }
}
