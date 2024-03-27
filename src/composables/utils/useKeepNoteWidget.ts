import { ref } from "vue"

export default function useKeepNoteWidget() {
  const isKeepNoteWidgetExpanded = ref(false)
  const isKeepNoteArchiveExpanded = ref(false)

  // functions
  function toggleKeepNoteWidget() {
    isKeepNoteWidgetExpanded.value = !isKeepNoteWidgetExpanded.value
  }

  function toggleKeepNoteArchive() {
    isKeepNoteArchiveExpanded.value = !isKeepNoteArchiveExpanded.value
  }

  return {
    isKeepNoteWidgetExpanded,
    toggleKeepNoteWidget,
    isKeepNoteArchiveExpanded,
    toggleKeepNoteArchive
  }
}
