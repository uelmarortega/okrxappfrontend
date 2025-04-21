<template>
    <div class="relative">
        <Transition name="slide-fade">
            <div class="absolute right-0 top-0 w-[300px] clipped-overview flex-wrap " v-if="clipForReordering">
                <div class="mt-2 shadow-sm bg-white rounded mr-2 dark:bg-black-700">
                    <div class="text-center p-3 text-sm mb-0 dark:text-white">
                        Drag the selected <b>Team</b> vertically to re-<br>arrange.
                    </div>
                    <div class="text-right flex justify-between bg-light border-t p-2 rounded-b dark:bg-black-700 dark:border-t-gray-600">
                        <Button :disabled="saving" color="alternative"  @click="cancel" type="button" class="rounded-full text-sm px-2 py-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white" pill>
                            Cancel
                        </Button>
                        <Button :disabled="saving || form.sort_data.length === 0"  color="green"  @click="submit" type="button" class="flex items-center rounded-full text-sm px-2 bg-green-400 text-white hover:bg-green-600" pill>
                            <div class="flex">
                                <Spinner color="purple" v-if="saving"  class="mr-1" small variant="light" label="Small Spinner"></Spinner>
                                <div>Save</div>
                            </div>
                        </Button>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, ref} from 'vue';
import { Spinner,Button} from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';


const props = defineProps({
    form:{
        type: Object,
        required: true
    }
})

const saving = ref(false)

const clipForReordering = computed(() => {
    return goalCanvasStore().clipForReordering
})

function submit(){
    saving.value = true
    
    huddleStore().sort({sort_data:props.form.sort_data}).then(() => {
        if(!goalCanvasStore().clipForReordering.parent_id){
            goalCanvasStore().fetchHierarchy({})
            cancel()
        }else{
            findNestedandSort(goalCanvasStore().topLevelTeams, goalCanvasStore().clipForReordering.parent_id)
        }
        useToast().success('Successfully reordered Teams.',{position: 'top-right'})
        saving.value = false
        
    })
}

function findNestedandSort(data:any, huddleId:number){
    let result:any = []
    data.filter((item:any) => {
        if(item.huddle_id === huddleId){
            props.form.sort_data.map((i:any) => {
                item.child_teams.find((j:any) => j.huddle_id === i.huddle_id).sort = i.sort
            })
        }else if(item.child_teams.length > 0){
            findNestedandSort(item.child_teams, huddleId)
        }
    })
    return result
}

function cancel(){
    goalCanvasStore().clipForReordering = null
}
</script>
<style lang="scss" scoped>
.clipped-overview{
   z-index: 10; 
} 

$transition: all .3s ease;

.slide-fade-enter-active {
  transition: $transition;
}
.slide-fade-leave-active {
  transition: $transition;
}
.slide-fade-enter, .slide-fade-leave-to
/* .slide-fade-leave-active below version 2.1.8 */ {
  transform: translateX(100%);
  opacity: 0;
}
</style>