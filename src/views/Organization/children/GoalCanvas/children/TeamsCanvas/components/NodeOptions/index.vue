<template>
    <div class="border-b border-t absolute left-0 right-0 bg-white shadow-s flex items-center"
    :class="{'left-[300px]': isTeamFilter}">
       <div class="flex items-center">
            <Fa :icon="['fal', 'filter']" class="text-[13px] p-5 border-r text-gray-500" @click="clickTeamFilter" />
            <div class="px-3 border-r font-bold">
                <div class="px-5 text-sm text-blue-700 cursor-pointer" @click="addModal.show()">
                    + Create Team
                </div>
             
            </div>
        
       </div>
       <Search class="border-r"/>
       <div class="px-2" v-if="goalCanvasStore().current_item">
        <SelectedTeamOptions/>
       </div>
       <div class="ml-auto p-2 pr-3">
            <QuarterlyFilter/>
       </div>
       <AddTeam ref="addModal"/>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//related components
import Search from './components/Search/index.vue';
import QuarterlyFilter from './components/QuarterlyFilter.vue';
import AddTeam from '../Canvas/components/AddModal/index.vue'
import SelectedTeamOptions from './components/SelectedTeamOptions/index.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';


const emits = defineEmits(['showTeamFilter'])

const isTeamFilter = ref(false)
const addModal = ref()

function clickTeamFilter(){
    isTeamFilter.value = !isTeamFilter.value
    emits('showTeamFilter')
}
</script>