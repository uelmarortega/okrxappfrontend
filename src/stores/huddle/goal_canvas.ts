import { defineStore } from 'pinia'
import { ref } from 'vue'
import { huddleStore } from '../huddle/huddle'
import axios from 'axios'
import { huddleUserStore } from './huddle_user'
import { okrxStore } from '../okrx/okrx'
import type { Huddle } from '@/types/Huddle/Huddle'
import useGoalCanvasUtility from '@/composables/utils/useGoalCanvasUtility'

export const goalCanvasStore = defineStore('goal_canvas', () => {
  const unickZoom = ref<any>(null)
  const canvasStartingPoint = ref<any>(null)
  const busy = ref<any>(null)
  const childTeamWorking = ref<any>(false)
  const topLevelTeams = ref<any>([])
  const currentItem = ref<any>(null)
  const selectedHuddle = ref<any>([])
  const selectedYear = ref<any>(null)
  const selectedQuarter = ref<any>(null)
  const activeOkrx = ref<any>([])
  const clipForReordering = ref<any>(null)
  const clipForReconnect = ref<any>(null)
  const childTeams = ref<any>(null)
  const isOpenSubTeamReferenceOkrxModal = ref<Boolean>(false)

  canvasStartingPoint.value = canvasStartingPoint.value
    ? huddleStore().entries.find((i) => i.huddle_id === canvasStartingPoint.value?.huddle_id)
    : null
  selectedHuddle.value = selectedHuddle.value
    ? huddleStore().entries.find((i) => i.huddle_id === selectedHuddle.value?.huddle_id)
    : null
  selectedYear.value = selectedYear.value ? new Date().getFullYear() : selectedYear.value
  activeOkrx.value = activeOkrx.value
    ? okrxStore().entries.find((i: any) => i.status === 'active')
    : null

  function fetchHierarchy(params: any) {
    return new Promise((resolve, reject) => {
      axios
        .get(`${import.meta.env.VITE_BACKEND_URL}/api/huddles/fetch_hierarchy`, { params })
        .then(({ data: { data } }: any) => {
          if (!('huddle_ids' in params)) {
            findNestedAndPushChildTeams(data)
            topLevelTeams.value = data.sort((a: any, b: any) => a.sort - b.sort)
          }

          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function removeFromCanvas(huddle: Huddle, params: any) {
    return new Promise((resolve, reject) => {
      axios
        .patch(
          `${import.meta.env.VITE_BACKEND_URL}/api/huddles/${huddle.huddle_id}/remove_from_canvas`,
          params
        )
        .then(({ data: { data } }: any) => {
          switch (params.child_option) {
            case 'move_up_child_teams':
              useGoalCanvasUtility().findNestedAndPushChildTeams(topLevelTeams.value, huddle)
              break
            case 'orphan_child_teams':
              useGoalCanvasUtility().findNestedAndPushTopLevels(topLevelTeams.value, huddle)
              break
          }
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function findNestedAndPushChildTeams(list: any) {
    try {
      if (list.length > 0) {
        list.filter((item: any) => {
          huddleStore().insert(item)
          if (item.huddle_users) {
            huddleUserStore().merge(item.huddle_users)
          }
          if (item.child_teams.length > 0) {
            item.expand = true
            findNestedAndPushChildTeams(item.child_teams)
          }
          //item.hide = false
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  function showSubTeamReferenceModal() {
    isOpenSubTeamReferenceOkrxModal.value = true
  }

  function closeSubTeamReferenceModal() {
    isOpenSubTeamReferenceOkrxModal.value = false
  }

  return {
    unickZoom,
    canvasStartingPoint,
    topLevelTeams,
    busy,
    currentItem,
    selectedHuddle,
    selectedQuarter,
    selectedYear,
    activeOkrx,

    clipForReordering,
    clipForReconnect,
    childTeamWorking,
    childTeams,
    isOpenSubTeamReferenceOkrxModal,

    fetchHierarchy,
    removeFromCanvas,
    showSubTeamReferenceModal,
    closeSubTeamReferenceModal
  }
})
