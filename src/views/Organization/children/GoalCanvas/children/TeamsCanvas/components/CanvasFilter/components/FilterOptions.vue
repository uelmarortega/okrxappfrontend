<template>
    <Dropdown align="right" width="[180px]">
        <template #trigger>
          <button
              type="button"
              class="py-1 px-3"
            >  <Fa :icon="['fas', 'ellipsis-v']" class="text-gray-500 dark:text-black-400"/></button>
        </template>

        <template #content>
          <div class="p-2 flex items-center hover:bg-gray-300 text-[14px] ontop dark:hover:bg-gray-700" @click="selectAll">
            <div class="cursor-pointer dark:text-black-400">
                <Fa :icon="['fas', 'check']" class="mr-2 dark:text-black-400"/>
                Select All
            </div>
           
          </div>
          <div class="p-2 hover:bg-gray-300 text-[14px] cursor-pointer dark:text-black-400 dark:hover:bg-gray-700" @click="deselectAll">
            <Fa :icon="['fal', 'times']" class="mr-2 dark:text-black-400"/>
            Deselect All
          </div>
        </template>
      </Dropdown>
</template>
<script setup lang="ts">

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'

function selectAll(){
  findNestedAndHide(goalCanvasStore().topLevelTeams)
}

function deselectAll(){
  findNestedAndUnHide(goalCanvasStore().topLevelTeams)
}

function findNestedAndHide(list: any)  {
    list.filter((item:any) => {
        item.hide = false
        if(item.child_teams.length > 0){
          findNestedAndHide(item.child_teams)
        }
  })
}

function findNestedAndUnHide(list: any)  {
    list.filter((item:any) => {
        item.hide = true
        if(item.child_teams.length > 0){
          findNestedAndUnHide(item.child_teams)
        }
  })
}


</script>
<style scoped>
.ontop{
  z-index: 6;
}

</style>