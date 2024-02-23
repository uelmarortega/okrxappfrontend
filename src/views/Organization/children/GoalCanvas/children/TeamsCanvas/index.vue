<template>
    <div>
      <div class="flex items-center whitespace-nowrap" v-if="currentRoute == 'goal.teams'">
        <div class="mr-auto flex items-center p-3">
          <h6 class="text-gray-700 font-semibold mb-0 mr-2">Goal Canvas</h6>
        </div>
        <div class="absolute top-[50px] bottom-0 w-full bg-[#edeff3] page-content">
            <NodeOptions @show-team-filter="enableTeamFilter = !enableTeamFilter"/>
            <div class="absolute top-[50px] left-0 bottom-0 right-0 canvas-container"
            :class="{'left-[300px]' : showFilter}">
              <TeamCanvas />
            </div>
            <CanvasFilter :open="showFilter"/>
        </div>
      </div>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { computed, ref} from 'vue'
  import { useRoute } from 'vue-router'

  //related components
  import NodeOptions from './components/NodeOptions/index.vue'
  import CanvasFilter from './components/CanvasFilter/index.vue'
  import TeamCanvas from './components/Canvas/index.vue'
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'
  
  
  
  // state
  const route = useRoute()
  
  
  const currentRoute: any = computed(() => {
    return route.name
  })


  const enableTeamFilter = ref(false)

  const showFilter = computed(() => {
    return enableTeamFilter.value && goalCanvasStore().clip_for_reordering === null
  })
  
  
  </script>
<style scoped>
.page-content{
    background-repeat: repeat;
}

.canvas-container{
  transition: 200ms ease all;
}
</style>
  