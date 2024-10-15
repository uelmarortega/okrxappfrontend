import { ref } from "vue"

export default function useOkrxAi() {
  const isWidgetExpanded = ref(false)

  // functions
  function toggleOKRxAi() {
    isWidgetExpanded.value = !isWidgetExpanded.value
  }

  return {
    isWidgetExpanded,
    toggleOKRxAi
  }
}
