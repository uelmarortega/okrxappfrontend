<template>
    <Modal ref="modal">
        <div class="w-[500px] pb-3 modal-content bg-white rounded dark:bg-black-700">
            <div class="p-4 flex w-full ">
                <div class="w-full text-[17px] font-semibold dark:text-white">Move Team</div>
                <div class="w-[20px] flex justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>
            </div>
            <div class="px-4 text-sm text-gray-600 dark:text-black-400">
                <span>Update the teams hierarchy by moving the nodes.</span>
            </div>
            <div class="px-4 py-2 text-sm text-gray-600">
                <div v-if="siblings.length > 1" class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 dark:hover:bg-gray-700 hover:rounded-md" @click="clipForReordering">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-reconnect-team.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold dark:text-white">Reorder Vertically</div>
                        <span class="italic text-sm dark:text-black-400">Move the team, to either up or down, from it's current position.</span>
                    </div>
                </div>
                <div class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 dark:hover:bg-gray-700 hover:rounded-md" @click="clipForReconnect">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-move-to-another-parent.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold dark:text-white">Reconnect Team</div>
                        <span class="italic text-sm dark:text-black-400">Reconnect to another Parent Team.</span>
                    </div>
                </div>
                <div v-if="selectedHuddle.parent_id" class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 dark:hover:bg-gray-700 hover:rounded-md" @click="orphan">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-orphan.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold dark:text-white">Orphan Team</div>
                        <span class="italic text-sm dark:text-black-400">This team will no longer be connected to a parent team, <br>which will place it among the top level teams in the canvas.</span>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref,nextTick} from 'vue';
import Swal from 'sweetalert2'
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
//types
import type { Huddle } from '@/types/Huddle/Huddle';


const modal = ref<typeof Modal>()

const selectedHuddle = computed(() => {
    return goalCanvasStore().currentItem
})

const siblings = computed(() => {
    return huddleStore().entries.filter((huddle:Huddle) => {
        return huddle.parent_id === selectedHuddle.value?.parent_id
    })
})
const unickZoom = computed(() => {
    return goalCanvasStore().unickZoom
})

function show(){
 modal.value!.show()
}


function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function clipForReordering(){
    goalCanvasStore().clipForReordering = selectedHuddle.value
    hide()
}

function clipForReconnect(){
    goalCanvasStore().clipForReconnect = selectedHuddle.value
    hide()
}

function orphan(){
    hide()
    Swal.fire({
    title: `Are you sure?`,
    text: 'This team will no longer be connected to a parent team, which will place it among the top level teams in the canvas.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#df4740',
    cancelButtonColor: '#e8e8e8',
    confirmButtonText: 'Confirm',
    cancelButtonText: "<p style='color:#555; font-weight: bold;'> Cancel </p>",
    customClass: {
      actions: 'my-actions',
      cancelButton: 'order-1 right-gap',
      confirmButton: 'order-2'
    }
  }).then((result) => {
    if (result.isConfirmed) {
        const form = ref<Form>(
            new Form({
                parent_id: null,
            })
        )
        goalCanvasStore().busy = true
        selectedHuddle.value.sort = goalCanvasStore().topLevelTeams[goalCanvasStore().topLevelTeams.length - 1].sort+1
        
        huddleStore().patch(selectedHuddle.value.huddle_id, form.value).then(() => {   
                     
            goalCanvasStore().topLevelTeams.push(selectedHuddle.value)
            findNestedAndRemove(goalCanvasStore().topLevelTeams,selectedHuddle.value.parent_id)
            selectedHuddle.value.parent_id = null
            goalCanvasStore().busy = false
            nextTick(() =>{
                goalCanvasStore().currentItem = selectedHuddle.value
                unickZoom.value.toCenter(`#node-${selectedHuddle.value.huddle_id}`,false, 200)
                goalCanvasStore().clipForReconnect = null
            })

            
        })

        Swal.close()
    }
  })
}

function findNestedAndRemove(list: any, huddleId: any)  {
    list.filter((item:any) => {
        if(item.huddle_id === huddleId){
            goalCanvasStore().fetchHierarchy({huddle_ids: [huddleId]}).then((data) => {
                    item.child_teams = data
                })
         }else if(item.child_teams.length > 0){
             findNestedAndRemove(item.child_teams, huddleId)
        }
  })
}




defineExpose({
    show
})

</script>
<style>
.my-actions {
  margin-right: 25px;
}
.order-1 {
  order: 1;
}
.order-2 {
  order: 2;
}
</style>
