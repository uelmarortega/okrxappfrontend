import useCrud from '@/composables/pinia/useCrud'
import type { ReportOut } from '@/types/ReportOut/ReportOut'
import { defineStore } from 'pinia'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import { reportOutCollaboratorStore } from './report_out_collaborator'
import { reportOutReporterStore } from './report_out_reporter'
import { timerStore } from '../timer'
import { reportOutWinStore } from './report_out_win'
import { huddleStore } from '../huddle/huddle'
import { scheduleStore } from '../schedule/schedule'

export const reportOutStore = defineStore('report_out', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_id',
      path: 'report_outs'
    },
    allowComplexProps: ['author', 'coverage'],
    seedRelatedModels: (report_out) => {
      if (report_out.report_out_collaborators) {
        reportOutCollaboratorStore().merge(report_out.report_out_collaborators)
      }
      if (report_out.auth_report_out_collaborator) {
        reportOutCollaboratorStore().insert(report_out.auth_report_out_collaborator)
      }
      if (report_out.report_out_reporters) {
        reportOutReporterStore().merge(report_out.report_out_reporters)
      }
      if (report_out.video_room) {
        videoRoomStore().insert(report_out.video_room)
      }
      if (report_out.todays_session) {
        sessionStore().insert(report_out.todays_session)
      }
      if (report_out.latest_session) {
        sessionStore().insert(report_out.latest_session)
      }
      if (report_out.date_session) {
        sessionStore().insert(report_out.date_session)
      }
      if (report_out.countdown_timer) {
        timerStore().insert(report_out.countdown_timer)
      }
      if (report_out.huddle) {
        huddleStore().insert(report_out.huddle)
      }
      if (report_out.schedule) {
        scheduleStore().insert(report_out.schedule)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (retrospective_id: number) => {
    return crud.listen(retrospective_id).then((channel) => {
      if (!channel.existing) {
        reportOutReporterStore().listen(channel.private_channel)
        reportOutCollaboratorStore().listen(channel.private_channel)
        reportOutWinStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as ReportOut[],
    listen
  }
})
