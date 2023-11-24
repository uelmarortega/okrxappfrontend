import usePermission from "@/composables/usePermission";
import { authStore } from "@/stores/auth";
import { winWinReportStore } from "@/stores/win_win/win_win_report";
import type { WinWinReport } from "@/types/WinWinReport/WinWinReport";

export default function useWinWinReport() {
  function checkIfAuthCanStartSession(win_win_report_id: number) {
    const win_win_report = winWinReportStore().entries.find(i => i.win_win_report_id === win_win_report_id)

    return win_win_report?.facilitator_id === authStore().user_id
  }
  function checkIfAuthIsParticipantOf(win_win_report_id: number) {
    const win_win_report = winWinReportStore().entries.find(i => i.win_win_report_id === win_win_report_id)
    return win_win_report?.facilitator_id === authStore().user_id || 
    win_win_report?.created_by === authStore().user_id || 
    win_win_report?.user_id === authStore().user_id
  }

  function checkIfAuthCanView(win_win_report: WinWinReport) {
    return win_win_report?.facilitator_id === authStore().user_id || 
    win_win_report?.created_by === authStore().user_id || 
    win_win_report.user_id === authStore().user_id ||
    usePermission().hasPermission('WIN:WIN Reports.view-all')
  }

  function checkIfAuthCanEdit(win_win_report: WinWinReport) {
    return (
      ((win_win_report.facilitator_id === authStore().user?.user_id ||
      win_win_report.created_by == authStore().user?.user_id) &&
        usePermission().hasPermission('WIN:WIN Reports.update-own')) ||
      usePermission().hasPermission('WIN:WIN Reports.update-all')
    )
  }

  function checkIfAuthCanDelete(win_win_report: WinWinReport) {
    return (
      ((win_win_report.facilitator_id === authStore().user?.user_id ||
      win_win_report.created_by == authStore().user?.user_id) &&
        usePermission().hasPermission('WIN:WIN Reports.delete-own')) ||
      usePermission().hasPermission('WIN:WIN Reports.delete-all')
    )
  }

  return {
    checkIfAuthCanStartSession,
    checkIfAuthIsParticipantOf,

    // view, edit delete permissions
    checkIfAuthCanView,
    checkIfAuthCanEdit,
    checkIfAuthCanDelete,
  }
}
