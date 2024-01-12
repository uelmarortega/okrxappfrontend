import { authStore } from '@/stores/auth'
import usePermission from '@/composables/usePermission'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'
import { reportOutCollaboratorStore } from '@/stores/report_out/report_out_collaborator'
import type { ReportOut } from '@/types/ReportOut/ReportOut'

export default function useReportOut() {
  function getAuthReportOutReporter(report_out_id: number) {
    return reportOutReporterStore().entries.find(
      (i) =>
        i.report_out_id === report_out_id &&
        i.reporter_id === authStore().user?.user_id &&
        i.reporter_type === 'user'
    )
  }
  function getAuthReportOutCollaborator(report_out_id: number) {
    return reportOutCollaboratorStore().entries.find(
      (i) => i.report_out_id === report_out_id && i.user_id === authStore().user?.user_id
    )
  }

  function checkIfAuthCanStartSession(report_out_id: number) {
    const auth_report_out_collaborator = getAuthReportOutCollaborator(report_out_id)

    return auth_report_out_collaborator?.permission === 'write'
  }

  function checkIfAuthCanView(report_out: ReportOut) {
    const auth_reporter = getAuthReportOutReporter(report_out.report_out_id)
    const auth_report_out_collaborator = getAuthReportOutCollaborator(report_out.report_out_id)

    return (
      auth_reporter ||
      auth_report_out_collaborator ||
      report_out.created_by === authStore().user?.user_id ||
      usePermission().hasPermission('Report Outs.view-all')
    )
  }

  function checkIfAuthCanEdit(report_out: ReportOut) {
    const auth_report_out_collaborator = getAuthReportOutCollaborator(report_out.report_out_id)

    return (
      auth_report_out_collaborator?.permission === 'write' ||
      usePermission().hasPermission('Report Outs.update-all')
    )
  }

  function checkIfAuthCanDelete(report_out: ReportOut) {
    const auth_report_out_collaborator = getAuthReportOutCollaborator(report_out.report_out_id)

    return (
      auth_report_out_collaborator?.permission === 'write' ||
      usePermission().hasPermission('Report Outs.delete-all')
    )
  }

  return {
    checkIfAuthCanStartSession,
    checkIfAuthCanView,
    getAuthReportOutReporter,
    checkIfAuthCanEdit,
    checkIfAuthCanDelete
  }
}
