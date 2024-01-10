<template>
    <div class="bg-white absolute bottom-0 w-0 left-0 top-0 canvas-filter-panel border-t"
    :class="{'open border-r': open}">
        <div class="absolute top-0 right-0 h-full w-full overflow-hidden"
         :class="{'open-panel-container': open}">
            <div class="text-[12px] text-gray-600 flex z-0 ">
                <div class="p-2 text-nowrap z-0">
                    Filter Teams
                </div>
                <div class="ml-auto p-1 ">
                    <FilterOptions/>
                </div>
            </div>
            <PerfectScrollbar class="absolute w-[300px] h-full bottom-0 right-0 panel-inside p-1">
                <div class="p-3">
                    <TeamItem v-for="team in topLevelTeams" :huddle="team" :key="team.huddle_id"/>
                </div>
            </PerfectScrollbar>
        </div>
        
    </div>

</template>
<script setup lang="ts">
//npm
import { computed, type PropType} from 'vue';

//local components
import FilterOptions from './components/FilterOptions.vue'
import TeamItem from './components/TeamItem.vue';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

defineProps({
    open:{
        type:Boolean,
    },
})

const topLevelTeams = computed(() => {
    return goalCanvasStore().topLevelTeams
})
</script>
<style scoped>
.canvas-filter-panel{
    transition: 200ms ease all;
}
.panel-inside{
    user-select:none;
    z-index: 2;
}
.open{
    width:300px !important;
}
.open-panel-container{
    overflow: default!important;
}
</style>