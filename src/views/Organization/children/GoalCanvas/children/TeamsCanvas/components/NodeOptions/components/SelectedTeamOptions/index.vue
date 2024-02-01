<template>
    <div class="flex">
        <AddOptions :huddle="selectedHuddle"/>
        <Button class="px-7 text-sm text-gray-500 flex items-center hover:text-black" @click="editModal.show()">
            <Fa :icon="['fal', 'pen-to-square']" class="text-[11px] mr-3"/> Edit
        </Button>
        <button class="px-5 text-sm text-gray-500 flex items-center hover:text-black">
            <Fa :icon="['fas', 'arrows-up-down-left-right']" class="text-[11px] mr-3"/>  Move
        </button>
        <button class="px-5 text-sm text-gray-500 flex items-center hover:text-black">
            <Fa :icon="['fal', 'trash-alt']" class="text-[11px] mr-3"/> Delete
        </button>
    </div>
    <EditModal ref="editModal" :huddle="selectedHuddle" v-if="selectedHuddle"/>
</template>
<script setup lang="ts">
//npm
import { computed, ref } from 'vue';
//related component
import EditModal from '../../../Canvas/components/EditModal/index.vue'
import AddOptions from './components/AddOptions/index.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'

const editModal=ref()

const selectedHuddle = computed(() => {
    return goalCanvasStore().current_item
})
</script>