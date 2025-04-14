<template>
  <div class="flex">
    <AddOptions :huddle="selectedHuddle" />
    <button type="button" class="px-7 text-sm text-gray-500 flex items-center hover:text-black dark:text-black-400"
      @click="editModal.show()">
      <Fa :icon="['fal', 'pen-to-square']" class="text-[11px] mr-3" /> Edit
    </button>
    <button type="button" class="px-5 text-sm text-gray-500 flex items-center hover:text-black dark:text-black-400"
      @click="moveModal.show()">
      <Fa :icon="['fas', 'arrows-up-down-left-right']" class="text-[11px] mr-3" /> Move
    </button>
    <button type="button" class="px-5 text-sm text-gray-500 flex items-center hover:text-black dark:text-black-400"
      @click="deleteModal.show()">
      <Fa :icon="['fal', 'trash-alt']" class="text-[11px] mr-3" /> Delete
    </button>
  </div>
  <EditModal ref="editModal" :huddle="selectedHuddle" v-if="selectedHuddle" />
  <MoveNodeOptions ref="moveModal" />
  <DeleteTeamModal ref="deleteModal" />
</template>
<script setup lang="ts">
//npm
import { computed, ref } from 'vue';
//related component
import EditModal from '../../../Canvas/components/EditModal/index.vue'
import AddOptions from './components/AddOptions/index.vue'
import MoveNodeOptions from './components/MoveNodeOptions.vue';
import DeleteTeamModal from './components/DeleteTeamModal.vue';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'

const editModal = ref()
const moveModal = ref()
const deleteModal = ref()

const selectedHuddle = computed(() => {
  return goalCanvasStore().currentItem
})
</script>