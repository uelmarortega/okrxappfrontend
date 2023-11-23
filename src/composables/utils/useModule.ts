import type Model from '@/enum/modules/Model'
import useHuddle from './Huddle/useHuddle'
import useOneOnOne from './OneOnOne/useOneOnOne'
import usePermission from '../usePermission'
import useRetrospective from './Retrospective/useRetrospective'
import useWinWinReport from './WinWinReport/useWinWinReport'
import useReportOut from './ReportOut/useReportOut'

export default function useModule() {
  function getModuleLink(id: number, type: Model) {
    switch (type) {
      case 'huddle':
        return {
          name: 'huddle.main',
          params: { huddle_id: id }
        }
      case 'one_on_one':
        return {
          name: 'one_on_one.main',
          params: { one_on_one_id: id }
        }
      case 'retrospective':
        return {
          name: 'retrospective.introduction',
          params: { retrospective_id: id }
        }
      case 'win_win_report':
        return {
          name: 'win_win_report.huddle_statistics',
          params: { win_win_report_id: id }
        }
      case 'report_out':
        return {
          name: 'report_outs.wins',
          params: { report_out_id: id }
        }
    }
    return {}
  }

  function checkModuleAccess({
    module_type,
    module_id,
    and_permission,
    or_permission
  }: {
    module_type: Model
    module_id: number
    and_permission?: string
    or_permission?: string
  }) {
    if (or_permission && usePermission().hasPermission(or_permission)) {
      return true
    }


    if (and_permission && !usePermission().hasPermission(and_permission)) {
      return false
    }

    switch (module_type) {
      case 'huddle':
        return useHuddle().getAuthHuddleUser(module_id) != null
      case 'one_on_one':
        return useOneOnOne().getAuthOneOnOneUser(module_id) != null
      case 'retrospective':
        return useRetrospective().getAuthRetrospectiveUser(module_id) != null
      case 'win_win_report':
        return useWinWinReport().checkIfAuthIsParticipantOf(module_id)
      case 'report_out':
        return useReportOut().getAuthReportOutReporter(module_id) != null
    }
    return false
  }

  return {
    getModuleLink,
    checkModuleAccess
  }
}
