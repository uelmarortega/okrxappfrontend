import { ref } from "vue"

export default function useChatWidget() {
  const isWidgetExpanded = ref(false)
  const isPreventDefault = ref(false)

  // functions
  function toggleChatWidget() {
    isWidgetExpanded.value = !isWidgetExpanded.value
    isPreventDefault.value = false
  }

  function preventDefault() {
    isPreventDefault.value = true
  }

  return {
    isWidgetExpanded,
    isPreventDefault,
    toggleChatWidget,
    preventDefault
  }
}
