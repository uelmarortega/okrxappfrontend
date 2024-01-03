import { ref } from "vue"

export default function useChatWidget() {
  const isWidgetExpanded = ref(false)

  // functions
  function toggleChatWidget() {
    isWidgetExpanded.value = !isWidgetExpanded.value
  }

  return {
    isWidgetExpanded,
    toggleChatWidget
  }
}
