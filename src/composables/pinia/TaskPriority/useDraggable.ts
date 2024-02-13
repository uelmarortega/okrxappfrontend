import { startOfWeek } from 'date-fns'
import { ref } from 'vue'

export default function useDraggable() {
  const isDragging = ref(false)
  const isDraggingCatchUp = ref(false)

  function setIsDragging(value: boolean) {
    isDragging.value = value
  }
  function setIsDraggingCatchUp(value: boolean) {
    isDraggingCatchUp.value = value
  }

  return {
    setIsDragging,
    isDragging,
    setIsDraggingCatchUp,
    isDraggingCatchUp,
  }
}
