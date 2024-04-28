import { ref } from "vue"

export default function useExportPdf() {
  const isExportPdfExpanded = ref(false)
  const isExportPdfDownloaded = ref(false)

  // functions
  function toggleExport() {
    isExportPdfExpanded.value = !isExportPdfExpanded.value
  }

  return {
    isExportPdfExpanded,
    toggleExport,
    isExportPdfDownloaded,
  }
}
