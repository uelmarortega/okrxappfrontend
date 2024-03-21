import { ref } from "vue"

export default function useKeepNoteWidget() {
  const isKeepNoteWidgetExpanded = ref(false)

  // functions
  function toggleKeepNoteWidget() {
    isKeepNoteWidgetExpanded.value = !isKeepNoteWidgetExpanded.value
  }

  return {
    isKeepNoteWidgetExpanded,
    toggleKeepNoteWidget
  }
}
