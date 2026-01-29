// composables
import useSession from '@/composables/pinia/Session/useSession'
import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { sessionAttendanceStore } from './session_attendance'
import { timerStore } from '../timer'
import type { Session } from '@/types/Session/Session'
import { huddleStore } from '../huddle/huddle'
import { oneOnOneStore } from '../one_on_one/one_on_one'
import { winWinReportStore } from '../win_win/win_win_report'
import { retrospectiveStore } from '../retrospective/retrospective'
import { reportOutStore } from '../report_out/report_out'
import useSessionPresence from '@/composables/pinia/Session/useSessionPresence'
import { coachingLogStore } from '../macro/coaching_log'
import axios from 'axios'
import Model from '@/enum/modules/Model'
import { sessionIVSRecordingStore } from './session_ivs_recording'

export const sessionStore = defineStore('session', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_id',
      path: 'sessions'
    },
    allowComplexProps: ['meta', 'timers', 'macro_track'],
    seedRelatedModels: (session) => {
      if (session.stopwatch) {
        timerStore().insert(session.stopwatch)
      }
      if (session.timers) {
        timerStore().merge(session.timers)
      }
      if (session.attendances) {
        sessionAttendanceStore().merge(session.attendances)
      }
      if (session.huddle) {
        huddleStore().insert(session.huddle)
      }
      if (session.one_on_one) {
        oneOnOneStore().insert(session.one_on_one)
      }
      if (session.win_win_report) {
        winWinReportStore().insert(session.win_win_report)
      }
      if (session.retrospective) {
        retrospectiveStore().insert(session.retrospective)
      }
      if (session.report_out) {
        reportOutStore().insert(session.report_out)
      }
      if (session.coaching_log) {
        coachingLogStore().insert(session.coaching_log)
      }
      if (session.session_ivs_recordings) {
        sessionIVSRecordingStore().merge(session.session_ivs_recordings)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (sessionable_id: number, sessionable_type: string) => {
    return new Promise<void>((resolve) => {
      let channel_name: String;
      if (sessionable_type === Model.OneOnOne) {
        channel_name = `sessions.${sessionable_id}.${sessionable_type}`
      } else {
        channel_name = `organizations.${authStore().currentOrganization
          ?.organization_id}.sessions.${sessionable_id}.${sessionable_type}`
      }
      
      crud.listen(channel_name).then((channel) => {
        if (!channel.existing) {
          channel.private_channel
            .listen('.session.created', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.session.updated', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.session.deleted', (e: { model: any }) => {
              crud.remove(e.model)
            })
          sessionAttendanceStore().listen(channel.private_channel)
          timerStore().listenToSessionAttendanceTimer(channel.private_channel)
        }

        resolve()
      })
    })
  }

  /**
   * Fetch Session AI Usage
   */
  function fetchAiUsage(session_id: number) {
    return axios.get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/sessions/${session_id}/ai_usage`)
  }

  function initializeVideoRecording(session_id: number) {
    return new Promise((resolve, reject) => {
      axios.post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/sessions/${session_id}/initialize_video_recording`)
      .then((response) => {
        crud.insert(response.data.data)
        resolve(response.data.data)
      })
      .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Session[],
    listen,
    fetchAiUsage,
    ...useSession(crud),
    ...useSessionPresence(),
    initializeVideoRecording
  }
})
