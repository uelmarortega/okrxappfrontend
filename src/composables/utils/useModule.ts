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

  return {
    getModuleLink,
  }
}
