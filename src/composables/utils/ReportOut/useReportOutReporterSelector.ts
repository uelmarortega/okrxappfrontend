import { computed, ref } from "vue"

export default function useReportOutReporterSelector(crud: any) {
  const currentReporterId = ref()

  function setCurrentReporter(report_out_reporter_id: number) {
    currentReporterId.value = report_out_reporter_id
  }
  return {
    currentReporterId,
    setCurrentReporter,
  }
}
