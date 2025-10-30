import useCrud from '@/composables/pinia/useCrud'
import axios from 'axios'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import { authStore } from '../auth'
import { sessionStore } from '../session/session'
import { videoRoomStore } from '../video_room/video_room'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import { tsdFeedbackStore } from '../tsd_feedback/tsd_feedback'
import { scheduleStore } from '../schedule/schedule'
import { coreValueRatingStore } from '../core_value/core_value_rating'
import { winWinClientPocStore } from './win_win_client_poc'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useReportingDateNavigator from '@/composables/pinia/Reporting/useReportingDateNavigator'
import useWinWinReporting from '@/composables/pinia/Reporting/useWinWinReporting'
import useExportPdf from '@/composables/pinia/PDF/useExportPdf'
import { organizationStore } from '../organization/organization'
import { clientableStore } from '../clientable/clientable'
import { acknowledgementStore } from '../acknowledgement/acknowledgement'

export const winWinReportStore = defineStore('win_win_report', () => {
  const crud = useCrud({
    resource: {
      identifier: 'win_win_report_id',
      path: 'win_win_reports'
    },
    allowComplexProps: ['schedule', 'facilitator', 'huddle_setting', 'scoreboard_setting', 'win_win_report_client'],
    seedRelatedModels: (win_win_report) => {
      if (win_win_report.user) {
        userStore().insert(win_win_report.user)
      }
      if (win_win_report.parent) {
        winWinReportStore().insert(win_win_report.parent)
      }
      if (win_win_report.children) {
        winWinReportStore().merge(win_win_report.children)
      }
      if (win_win_report.facilitator) {
        userStore().insert(win_win_report.facilitator)
      }
      if (win_win_report.todays_session) {
        sessionStore().insert(win_win_report.todays_session)
      }
      if (win_win_report.latest_session) {
        sessionStore().insert(win_win_report.latest_session)
      }
      if (win_win_report.date_session) {
        sessionStore().insert(win_win_report.date_session)
      }
      if (win_win_report.video_room) {
        videoRoomStore().insert(win_win_report.video_room)
      }
      if (win_win_report.tsd_feedback) {
        tsdFeedbackStore().insert(win_win_report.tsd_feedback)
      }
      if (win_win_report.schedule) {
        scheduleStore().insert(win_win_report.schedule)
      }
      if (win_win_report.core_value_ratings) {
        coreValueRatingStore().merge(win_win_report.core_value_ratings)
      }
      if (win_win_report.win_win_client_poc) {
        winWinClientPocStore().insert(win_win_report.win_win_client_poc)
      }
      if (win_win_report.organization) {
        organizationStore().insert(win_win_report.organization)
      }
      if (win_win_report.win_win_report_client) {
        clientableStore().insert(win_win_report.win_win_report_client)
      }
      if (win_win_report.acknowledgements) {
        win_win_report.acknowledgements.forEach((acknowledgements: any) => {
          acknowledgementStore().insert(acknowledgements)
        })
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (win_win_report_id: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.win_win_reports.${win_win_report_id}`

    return crud.listen(channel_name)
  }

  function generateScoreboardAiInsights(win_win_report_id: number, session_id: number) {
    return new Promise((resolve, reject) => {
      const session = sessionStore().entries.find(i => i.session_id == session_id)
      sessionStore().insert({
        session_id,
        meta: {
          ...session?.meta,
          scoreboard_ai_insights_status: 'in-progress'
        }
      })

      axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/win_win_reports/${win_win_report_id}/generate_scoreboard_ai_insights`, {
        session_id
      })
      .then(({ data: { data } }: any) => {
        resolve(data)
      })
      .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as WinWinReport[],
    listen,
    generateScoreboardAiInsights,
    ...useDateNavigation(),
    ...useReportingDateNavigator(),
    ...useWinWinReporting(),
    ...useExportPdf()
  }
})
