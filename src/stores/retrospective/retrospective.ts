import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { retrospectiveUserStore } from './retrospective_user'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import { timerStore } from '../timer'
import axios from 'axios'
import { formStore } from '../form/form'
import { retrospectiveEntryStore } from './retrospective_entry'
import { retrospectiveActionItemStore } from './retrospective_action_item'
import { retrospectiveFormatStore } from './retrospective_format'
import useEmojiReactionListener from '@/composables/utils/Emoji/useEmojiReactionListener'
import type { Ref } from 'vue'
import { scheduleStore } from '../schedule/schedule'
import { retrospectiveTabStore } from './retrospective_tab'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useReportingDateNavigator from '@/composables/pinia/Reporting/useReportingDateNavigator'
import useRetrospectiveReporting from '@/composables/pinia/Reporting/useRetrospectiveReporting'
import Model from '@/enum/modules/Model'

export const retrospectiveStore = defineStore('retrospective', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_id',
      path: 'retrospectives'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective) => {
      if (retrospective.retrospective_facilitators) {
        retrospectiveUserStore().merge(retrospective.retrospective_facilitators)
      }
      if (retrospective.retrospective_users) {
        retrospectiveUserStore().merge(retrospective.retrospective_users)
      }
      if (retrospective.video_room) {
        videoRoomStore().insert(retrospective.video_room)
      }
      if (retrospective.todays_session) {
        sessionStore().insert(retrospective.todays_session)
      }
      if (retrospective.latest_session) {
        sessionStore().insert(retrospective.latest_session)
      }
      if (retrospective.date_session) {
        sessionStore().insert(retrospective.date_session)
      }
      if (retrospective.countdown_timer) {
        timerStore().insert(retrospective.countdown_timer)
      }
      if (retrospective.question_form) {
        formStore().insert(retrospective.question_form)
      }
      if (retrospective.retrospective_format) {
        retrospectiveFormatStore().insert(retrospective.retrospective_format)
      }
      if (retrospective.retrospective_action_items) {
        retrospectiveActionItemStore().merge(retrospective.retrospective_action_items)
      }
      if (retrospective.schedule) {
        scheduleStore().insert(retrospective.schedule)
      }
      if (retrospective.latest_child) {
        crud.insert(retrospective.latest_child)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (retrospective_id: number) => {
    return new Promise<void>((resolve) => {
      crud.listen(retrospective_id).then((channel) => {
        resolve()

        if (!channel.existing) {
          channel.private_channel.listen('.retrospective.created', (e: { model: any }) => {
            crud.insert(e.model)
            sessionStore().listen(e.model.retrospective_id, Model.Retrospective)
            .then(() => {
              crud.find(e.model.retrospective_id.toString(), {
                eager_loads: [
                  'authRetrospectiveUser'
                ]
              })
            })
          })

          retrospectiveUserStore().listen(channel.private_channel)
          retrospectiveTabStore().listen(channel.private_channel)
          retrospectiveEntryStore().listen(channel.private_channel)
          retrospectiveActionItemStore().listen(channel.private_channel)
          useEmojiReactionListener().listen(channel.private_channel)
        }
      })
    })
  }
  function generateQuestionForm(retrospective_id: number) {
    return new Promise((resolve: any) => {
      axios
        .post(
          `${
            import.meta.env.VITE_BACKEND_URL
          }/api/retrospectives/${retrospective_id}/generate_question_form`
        )
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve()
        })
    })
  }
  function createChildRetrospective(form: Form) {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/child`)
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const duplicate = (id: number, abort_controller: AbortController | null = null) => {
    return new Promise((resolve, reject) => {
      axios
        .post(
          `${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/` + id + `/duplicate`,
          { signal: abort_controller ? abort_controller.signal : null }
        )
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Retrospective[]>,
    createChildRetrospective,
    listen,
    generateQuestionForm,
    duplicate,
    ...useDateNavigation(),
    ...useReportingDateNavigator(),
    ...useRetrospectiveReporting()
  }
})
