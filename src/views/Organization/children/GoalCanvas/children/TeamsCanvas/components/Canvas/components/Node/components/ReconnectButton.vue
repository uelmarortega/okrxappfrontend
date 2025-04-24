<template>
   <div class="reconnect-button flex flex-col" v-if="props.huddle.huddle_id !== goalCanvasStore().clipForReconnect.parent_id">
        <div class="my-auto text-center">
            <Button color="green" :disabled="form.busy"  @click="connect" >
                <div class="flex">
                    <Spinner color="purple" class="mr-2" v-if="form.busy"/>Connect Here
                </div>
            </Button>
        </div>
   </div>
</template>
<script setup lang="ts">
//npm
import { Spinner, Button } from 'flowbite-vue'
import {type PropType, ref } from 'vue';
//style
import type { Huddle } from '@/types/Huddle/Huddle';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';


const props = defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})

const form = ref<Form>(
  new Form({
    parent_id: null,
    sort:0
  })
)

async function  connect(){
    form.value.parent_id = props.huddle.huddle_id
    goalCanvasStore().busy = true
  
    await huddleStore().patch(goalCanvasStore().clipForReconnect.huddle_id, form.value).then(() => {
        findNestedAndRemove(goalCanvasStore().topLevelTeams,goalCanvasStore().clipForReconnect.parent_id)
        findNestedAndPush(goalCanvasStore().topLevelTeams, props.huddle.huddle_id)
        goalCanvasStore().busy = false
        goalCanvasStore().currentItem =  goalCanvasStore().clipForReconnect
            
        goalCanvasStore().clipForReconnect = null
    })
  
}

const findNestedAndPush = (list: any, huddleId: any) => {
    list.filter((item:any) => {
            if(item.huddle_id === huddleId){
                item.expand = true
                goalCanvasStore().fetchHierarchy({huddle_ids:[ huddleId]}).then((data:any) => {
                    data['expand'] = data.length > 0 ? true :false
                    item.child_teams = data
                })
            }else if(item.child_teams.length > 0){
                findNestedAndPush(item.child_teams, huddleId)
            }
 })
}

function findNestedAndRemove(list: any, huddleId: any)  {
    list.filter((item:any) => {
        if(huddleId){
            if(item.huddle_id === huddleId){
            goalCanvasStore().fetchHierarchy({huddle_ids: [huddleId]}).then((data) => {
                    item.child_teams = data
                })
            }else if(item.child_teams.length > 0){
                findNestedAndRemove(item.child_teams, huddleId)
            }
        }else{
            goalCanvasStore().fetchHierarchy({})
        }

  })
}



</script>
<style lang="scss" scoped>
.reconnect-button {
    position: absolute;
    top: 0px;
    left: 0px;
    bottom: 0px;
    right: 0px;
    background: rgba(255, 255, 255, 0.582);
}
</style>