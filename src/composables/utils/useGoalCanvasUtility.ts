import { goalCanvasStore } from '@/stores/huddle/goal_canvas'
import type { Huddle } from '@/types/Huddle/Huddle'


export default function useGoalCanvasUtility() {

  const findNested = (list: any, huddleId: any) => {
    try {
      list.filter((item:any) => {
          if(item.huddle_id === huddleId){
              return item
          }else if(item.child_teams.length > 0){
            findNested(item.child_teams, huddleId)
          }
      })
    } catch (err) {
      console.log(err)
    }
  }

    const findNestedAndPush = (list: any, huddleId: any) => {
      try {
        list.filter((item:any) => {
            if(item.huddle_id === huddleId){
                item.expand = true
                item.child_teams.push(goalCanvasStore().clip_for_reconnect)
            }else if(item.child_teams.length > 0){
                findNestedAndPush(item.child_teams, huddleId)
            }
        })
      } catch (err) {
        console.log(err)
      }
    }

      const findNestedAndRemoveInChart = (list: any, huddle: Huddle) => {
        try {
            if(huddle.parent_id){
                list.filter((item:any) => {
                    if(item.huddle_id === huddle.parent_id){
                        if(item.child_teams.length > 1){
                            const index = item.child_teams.findIndex((i:any) => {
                                i.huddle_id === huddle.huddle_id 
                            })
                            item.child_teams.splice(index, 1)
                        }else{
                            item.child_teams = []
                        }
                    }else if(item.child_teams.length > 0){
                        findNestedAndRemoveInChart(item.child_teams, huddle)
                    }
                })
            }else{
              const index = goalCanvasStore().topLevelTeams.findIndex((i:any) => {
                    i.huddle_id === huddle.huddle_id 
                })
                goalCanvasStore().topLevelTeams.splice(index, 1)
            }

        } catch (err) {
          console.log(err)
        }
      }

      const findNestedAndPushChildTeams = (list: any, huddle:Huddle) => {
        try {
          list.filter((item:any) => {
              if(item.huddle_id === huddle.parent_id){
                    const index = item.child_teams.findIndex((i:any) => 
                      i.huddle_id === huddle.huddle_id
                    )
                    item.child_teams.splice(index, 1)
                    goalCanvasStore().fetchHierarchy({huddle_ids:[huddle.parent_id]}).then((data:any) => {
                      item.child_teams = data
                    })
              }else if(item.child_teams.length > 0){
                findNestedAndPushChildTeams(item.child_teams, huddle)
              }
          })
        } catch (err) {
          console.log(err)
        }
      }

      const findNestedAndPushTopLevels = (list: any, huddle:Huddle) => {
        try {
       
          list.filter((item:any) => {
              if(item.huddle_id === huddle.parent_id){
                    const index = item.child_teams.findIndex((i:any) => {
                        i.huddle_id === huddle.huddle_id
                    })
                    item.child_teams.splice(index, 1)
                    goalCanvasStore().current_item.child_teams.map((i:any) => {
                        i.parent_id = null
                    }) 
                    goalCanvasStore().topLevelTeams.push(...huddle.child_teams)
              }else if(item.child_teams.length > 0){
                findNestedAndPushTopLevels(item.child_teams,huddle)
              }
          })
        } catch (err) {
          console.log(err)
        }
      }

  
    return {
        findNestedAndPush,
        findNestedAndRemoveInChart,
        findNestedAndPushChildTeams,
        findNestedAndPushTopLevels,
        findNested
    }
  }
  