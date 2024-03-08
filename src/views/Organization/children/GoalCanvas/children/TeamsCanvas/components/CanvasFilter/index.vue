<template>
    <div class="bg-white canvas-filter-panel"
    :class="{'open border-r': open}">
        <div class="panel-container">
            <div class="text-[12px] text-gray-600 flex z-0 ">
                <div class="p-2 text-nowrap z-0">
                    Filter Teams
                </div>
                <div class="ml-auto p-1 ">
                    <FilterOptions/>
                </div>
            </div>
            <PerfectScrollbar class="panel-inside">
                <div class="p-3">
                    <TeamItem v-for="team in topLevelTeams" :huddle="team" :key="team.huddle_id"/>
                </div>
            </PerfectScrollbar>
        </div>
        
    </div>

</template>
<script setup lang="ts">
//npm
import { computed} from 'vue';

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
<style lang="scss" scoped>
.canvas-filter-panel {
    position: absolute;
    bottom: 0px;
    width: 0px;
    left: 0px;
    top: 0px;
    transition: 200ms ease all;

    .panel-container {
        position: absolute;
        top: 0px;
        right: 0px;
        height: 100%;
        width: 100%;
        overflow: hidden;
        .panel-inside {
            position: absolute;
            width: 300px;
            top: 30px;
            bottom: 0px;
            right: 0px;
            user-select: none;
        }
    }

    &.open {
        width: 300px!important;
        .panel-container {
            overflow: default!important;
        }
    }
    

    .toggle-btn-container {
        position: absolute;
        left: 100%;
    }
}
</style>