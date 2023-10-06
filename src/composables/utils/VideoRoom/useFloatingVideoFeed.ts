import { ref } from "vue"

export default function useFloatingVideoFeed() {
  const isFloatingVideoFeedMinimized = ref(false)
  
  function setFloatVideoFeedMinimized(bool: boolean) {
    isFloatingVideoFeedMinimized.value = bool
  }

  return {
    isFloatingVideoFeedMinimized,
    setFloatVideoFeedMinimized
  }
}
