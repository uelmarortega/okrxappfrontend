<template>
  <!-- z-10 -->
  <div
    class="border-b border-t absolute left-0 right-0 bg-white shadow-s flex items-center z-5 dark:bg-black-700 dark:border-b-gray-600 dark:border-t-gray-600"
    :class="{ 'left-[300px]': isTeamFilter }">
    <div class="flex items-center">
      <Fa :icon="['fal', 'filter']"
        class="text-[13px] p-5 border-r dark:border-r-gray-600 text-gray-500 dark:text-black-400"
        @click="clickTeamFilter" />
      <div class="px-3 border-r dark:border-r-gray-600 font-bold">
        <div class="px-5 text-sm text-indigo-700 cursor-pointer dark:text-white" @click="addModal.show()">
          + Create Team
        </div>
      </div>
    </div>
    <Search class="border-r dark:border-r-gray-600" />
    <div class="px-2" v-if="goalCanvasStore().currentItem">
      <SelectedTeamOptions />
    </div>
    <div class="ml-auto p-2 pr-3">
      <QuarterlyFilter />
    </div>
    <AddTeam ref="addModal" />
  </div>
  <div>
    <div
      class="flex-col border-b border-t absolute left-0 right-0 bg-white shadow-s dark:bg-black-700 dark:border-b-gray-600 dark:border-t-gray-600"
      v-if="clipForReordering">
      <div class="pt-2 px-6">
        <div class="text-gray-600 text-[11px] font-bold dark:text-black-400">Reorder Team Vertically</div>
        <div class="text-gray-700 text-[14px] font-bold dark:text-white">{{ clipForReordering.team_name }}</div>
      </div>

    </div>
    <div class="flex-col border-b border-t absolute left-0 right-0 bg-white shadow-s dark:bg-black-700 dark:border-b-gray-600 dark:border-t-gray-600" v-else-if="clipForReconnect">
      <div class="pt-2 px-6">
        <div class="text-gray-600 text-[11px] font-bold dark:text-black-400">Reconnect Team</div>
        <div class="text-gray-700 text-[14px] font-bold dark:text-white">{{ clipForReconnect.team_name }}</div>
      </div>
    </div>
    <div class="border-b border-t absolute left-0 right-0 bg-white shadow-s flex items-center dark:bg-black-700 dark:border-b-gray-600 dark:border-t-gray-600"
      :class="{ 'left-[300px]': clickedTeamFilter }" v-else>
      <div class="flex items-center">
        <Fa :icon="['fal', 'filter']" class="text-[13px] p-5 border-r text-gray-500 dark:border-r-gray-600" @click="clickTeamFilter" />
        <div class="px-3 border-r font-bold dark:border-r-gray-600">
          <div class="px-5 text-sm text-indigo-700 cursor-pointer dark:text-white" @click="addModal.show()">
            + Create Team
          </div>
        </div>
      </div>
      <Search class="border-r dark:border-r-gray-600" />
      <div class="px-2" v-if="goalCanvasStore().currentItem">
        <SelectedTeamOptions />
      </div>
      <div class="ml-auto p-2 pr-3">
        <QuarterlyFilter />
      </div>
      <AddTeam ref="addModal" />
    </div>
  </div>

</template>
<script setup lang="ts">
//npm
import { computed, ref } from 'vue';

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

const clickedTeamFilter = computed(() => {
  return goalCanvasStore().clipForReordering === null && isTeamFilter.value
})

const clipForReordering = computed(() => {
  return goalCanvasStore().clipForReordering
})

const clipForReconnect = computed(() => {
  return goalCanvasStore().clipForReconnect
})

function clickTeamFilter() {
  isTeamFilter.value = !isTeamFilter.value
  emits('showTeamFilter')
}
</script>