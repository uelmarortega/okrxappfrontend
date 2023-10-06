import { ref } from 'vue'

export default function useScreenShareControl() {
  const isScreenShareViewExpand = ref(false)

  function setIsScreenShareViewExpandExpanded (expanded: boolean) {
    isScreenShareViewExpand.value = expanded
  }

  return {
    isScreenShareViewExpand,
    setIsScreenShareViewExpandExpanded,
  }
}
