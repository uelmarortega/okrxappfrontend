<template>
    <Modal ref="modal">
        <div class="w-[500px] pb-2 modal-content bg-white rounded">
            <div class="px-6 py-4 flex w-full ">
                <div class="w-full text-[17px] font-semibold">Remove Team</div>
                <div class="w-[20px] flex justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>
            </div>
            <div class="px-6 text-[14px] text-gray-800">
                <span>You are about to remove <b>{{selectedHuddle.team_name}}</b>  from this Canvas. Are you sure about this?</span>
            </div>
            <div class="px-6 py-4 text-sm text-gray-600">
                <span> This team's huddle group will not be deleted but you can still access it inside the huddles page. In order to remove it completely you have to delete it on that page.</span>
            </div>
            <div class="px-6" v-if="selectedHuddle.child_teams.length > 0">
                <label for="text-sm">
                        What should happen to the Child Teams?
                </label>
                <div class="px-2 mt-2 mb-2">
                    <Radio
                        :value="'orphan_child_teams'"
                        name="selectedOption"
                        v-model="selectedOption">
                        <div class="text-[14px]">Orphan Child Teams.</div>
                    </Radio>
                    <div class="px-6 pb-4 italic text-[12px] text-gray-600">Move child team top most level of the hierarchy. To reconnect to a new parent later.</div>
                    <Radio
                        :value="'move_up_child_teams'"
                        name="selectedOption"
                        label="Remove this team and move child teams up."
                        v-model="selectedOption">
                        <div class="text-[14px]">Remove this team and move child teams up.</div>
                    </Radio>
                    <div class="px-6 italic text-[12px] text-gray-600">Remove the currently selected team but move it's child teams one level up.</div>
                </div>
            </div>
            <div class="py-2 px-5 flex justify-end rounded">
                 <Button @click="remove" color="alternative" type="button" class="rounded-full text-sm px-2 py-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white" pill>
                            Remove
                 </Button>
                 <Button @click="hide" color="alternative" type="button" class="rounded-full text-sm ml-2 px-2 py-1 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white" pill>
                            Cancel
                 </Button>
            </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref} from 'vue';
import { Button} from 'flowbite-vue'
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Radio from '@/components/atomic-design/atoms/Radio.vue'

//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
//util
import useGoalCanvasUtility from '@/composables/utils/useGoalCanvasUtility';


const modal = ref<typeof Modal>()
const selectedOption = ref<string>('orphan_child_teams')

const selectedHuddle = computed(() => {
    return goalCanvasStore().current_item
})


function show(){
 modal.value!.show()
}


function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

async function remove() {
    goalCanvasStore().busy = true
    goalCanvasStore().childTeamWorking = true
    if(selectedHuddle.value.child_teams.length === 0){
        const formHuddle = ref<Form>(
            new Form({
                parent_id: null,
                is_in_chart: false,
            })
        )
        huddleStore().patch(selectedHuddle.value.huddle_id, formHuddle.value).then(() => {
            useGoalCanvasUtility().findNestedAndRemoveInChart(goalCanvasStore().topLevelTeams, selectedHuddle.value)
            goalCanvasStore().busy = false
            hide()
           
        })

    }else{
        const formHuddle = ref<Form>(
            new Form({
                child_option: selectedOption.value,
            })
        )
        
        switch (selectedOption.value) {
            case 'orphan_child_teams':
                goalCanvasStore().removeFromCanvas(selectedHuddle.value, formHuddle.value)
                hide()
                break;
            case 'move_up_child_teams':
                goalCanvasStore().childTeams = selectedHuddle.value.child_teams
                goalCanvasStore().removeFromCanvas(selectedHuddle.value, formHuddle.value)
                hide()
                break;
            }
    }
    goalCanvasStore().busy = false

}


defineExpose({
    show
})

</script>