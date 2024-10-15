import { ref } from "vue"

export default function useCopilotWidget() {
  const isWidgetExpanded = ref(false)

  // functions
  function toggleCopilotWidget() {
    isWidgetExpanded.value = !isWidgetExpanded.value
  }

  return {
    isWidgetExpanded,
    toggleCopilotWidget
  }
}
