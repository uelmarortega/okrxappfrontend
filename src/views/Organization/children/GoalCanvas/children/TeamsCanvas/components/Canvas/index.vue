<template>
    <div>
        <div ref="el" class="team-canvas absolute overflow-hidden h-full w-full mt-[3px] left-0 right-0 bg-[url('@/assets/images/angle.png')]" >
            <div class="node-container draggable zoomable">
                <div v-if="!canvasStartingPont">
                    <Node v-for="huddle in topLevelTeams" :key="huddle.huddle_id" :huddle="huddle" />
                </div>
            
            </div>
            <div v-if="busy" class="page-loading-overlay"></div>
        </div>
        <ReorderingInterface v-if="clipForReordering"/>
        <ClippedTeamForReconnect v-if="clipForReconnecting"/>
    </div>

</template>
<script setup lang="ts">
//npm
import { computed, onBeforeMount, onMounted, ref, onBeforeUnmount } from 'vue';
import jQuery from 'jquery';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'
//lib
import UnickZoom from '@/lib/UnickZoom.js' 
//related components
import Node from './components/Node/index.vue'
import ReorderingInterface from './components/ReorderingInterface/index.vue'
import ClippedTeamForReconnect from './components/ClippedTeamForReconnect.vue';


const unickZoom = ref<any>(null)
const el = ref<any>()

const busy = computed(() => {
    return goalCanvasStore().busy
})

const clipForReordering = computed(() => {
    return goalCanvasStore().clip_for_reordering
})

const clipForReconnecting = computed(() => {
    return goalCanvasStore().clip_for_reconnect
})

const canvasStartingPont = computed(() => {
    return goalCanvasStore().canvas_starting_point
})

const topLevelTeams = computed(() => {
    return goalCanvasStore().topLevelTeams
})




onBeforeMount(() => {
    goalCanvasStore().busy = true
})

onMounted(async() => {
    // @ts-ignore
    unickZoom.value = new UnickZoom(jQuery(el.value))
    goalCanvasStore().unick_zoom = unickZoom.value
    unickZoom.value.initialize()

      
  jQuery(el.value).css({
            'background':  "url(''../../src/assets/images/angle.png')",
            'background-image': "url(''../../src/assets/images/angle.png')",
        })

    goalCanvasStore().fetchHierarchy({}).then(() => {
        goalCanvasStore().busy = false
    })

})

onBeforeUnmount(() => {
  unickZoom.value.unbind()
})

</script>
<style scoped>
.node-container{
    position: absolute;
    padding: 30px;
}
.team-canvas{
    background-repeat: repeat;
}
.page-loading-overlay {
        position: absolute;
        top: 0px;
        left: 0px;
        height: 100%;
        width: 100%;
        cursor: progress;
        z-index: 1;
    }
</style>