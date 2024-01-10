import { defineStore } from 'pinia'
import { okrxStore } from './okrx'
import { ref } from 'vue'
import axios from 'axios'
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'
import { okrxEntryStore } from './okrx_entry'
import { huddleStore } from '../huddle/huddle'

export const contributingScoreboardStore = defineStore('contributing_scoreboard', () => {

    const unick_zoom = ref<any>(null)
    const adding_contributor = ref<any>(null)
    const adding_recipient = ref<any>(null)
    const canvas_starting_point = ref<any>(null)
    const selected_scoreboard = ref<any>(null)
    const selected_year = ref<any>(null)
    const selected_quarter = ref<any>(null)
    const busy = ref<any>(null)

    canvas_starting_point.value = canvas_starting_point.value  ? okrxStore().entries.find((i) => i.okrx_id === canvas_starting_point.value?.okrx_id) : null
    selected_scoreboard.value = selected_scoreboard.value ? okrxStore().entries.find((i) => i.okrx_id === selected_scoreboard.value.okrx_id) :null

    function fetchHierarchy(params: any) {
      return new Promise((resolve, reject) => {
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/okrxs/fetch_hierarchy`, {params})
        .then(({ data: { data } }: any) => {
          okrxStore().merge(data)
          data.map((i:any) => {
            if(i.okrx_waypoints){
              okrxWaypointStore().merge(i.okrx_waypoints)
            }
            
            if(i.okrx_entries) {
              okrxEntryStore().merge(i.okrx_entries)
            }

            if(i.huddle) {
              huddleStore().merge(i.huddle)
            }
          })
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
      })
    }
  
    
    return {
        unick_zoom,
        adding_contributor,
        adding_recipient,
        canvas_starting_point,
        selected_scoreboard,
        selected_year,
        selected_quarter,
        busy,
        
        fetchHierarchy
      }
})