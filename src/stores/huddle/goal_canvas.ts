import { defineStore } from 'pinia'
import { ref } from 'vue'
import { huddleStore } from '../huddle/huddle'
import axios from 'axios'
import { huddleUserStore } from './huddle_user'
import { okrxStore } from '../okrx/okrx'

export const goalCanvasStore = defineStore('goal_canvas', () => {

    const unick_zoom = ref<any>(null)
    const canvas_starting_point = ref<any>(null)
    const busy = ref<any>(null)
    const topLevelTeams = ref<any>([])
    const current_item = ref<any>(null)
    const selected_huddle = ref<any>([])
    const selected_year = ref<any>(null)
    const selected_quarter = ref<any>(null)
    const active_okrx = ref<any>([])
    const clip_for_reordering = ref<any>(null)
 

    canvas_starting_point.value = canvas_starting_point.value  ? huddleStore().entries.find((i) => i.huddle_id === canvas_starting_point.value?.huddle_id) : null
    selected_huddle.value = selected_huddle.value  ? huddleStore().entries.find((i) => i.huddle_id === selected_huddle.value?.huddle_id) : null
    selected_year.value = selected_year.value ? new Date().getFullYear() : selected_year.value
    active_okrx.value = active_okrx.value ? okrxStore().entries.find((i:any) => i.status === 'active') : null

    function fetchHierarchy(params: any) {
      return new Promise((resolve, reject) => {
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/huddles/fetch_hierarchy`, {params})
        .then(({ data: { data } }: any) => {
          data.forEach((element:any) => {
            huddleStore().insert(element)
            if(element.huddle_users){
             huddleUserStore().merge(element.huddle_users)
            }
            if(element.child_teams.length > 0){
              element.expand = true
            }
            element.hide = false
         });
          topLevelTeams.value = data.sort((a:any,b:any) => a.sort - b.sort)

          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
      })
    }

    return {
        unick_zoom,
        canvas_starting_point,
        topLevelTeams,
        busy,
        current_item,
        selected_huddle,
        selected_quarter,
        selected_year,
        active_okrx,
        clip_for_reordering,


        fetchHierarchy,
      }
})