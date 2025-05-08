<template>
  <Popper disableTeleport ref="popper" trigger="click-to-toggle" placement="right-start"
    :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
    <template #trigger>
      <list-group-item class="dark:hover:!bg-gray-700">
        <template #prefix>
          <div class="h-[15px] w-[15px] rounded border border-gray-600" :style="{ background: task.color }"></div>
        </template>
        Color
        <div class="ml-auto">
          <Fa :icon="['fal', 'chevron-right']" />
        </div>
      </list-group-item>
    </template>
    <template #default>
      <div class="bg-white border rounded p-3 dark:bg-black-700 dark:border-gray-600">
        <div class="dark:text-white">
          Colors
          <div class="mt-1 text-sm text-gray-500 dark:text-black-400">
            Recently used
          </div>
        </div>

        <div class="mt-3">
          <button @click="selectColor(color)" v-for="color in recentlyUsedColors" :key="color" :style="{ background: color }" class="mr-2 mb-2 border h-[22px] w-[22px] rounded" :disabled="form.color == color" :class="form.color == color ? 'border-primary' : ''"></button>
        </div>
        <div class="border-t dark:border-t-gray-600 my-3"></div>
        <ColorPicker :form="form" @submit="selectColor" />
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem } from 'flowbite-vue'
import { onMounted, ref, type PropType } from 'vue';

// custom types
import type { Task } from '@/types/Task/Task';

// 
import { taskStore } from '@/stores/task/task';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import ColorPicker from './components/ColorPicker.vue';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
})

const emits = defineEmits(['close'])

// refs
const recentlyUsedColors = ref<string[]>([
  '#fff',
  '#FF7F00',
  '#FFFF00',
  '#00FF00',
  '#0000FF',
  '#4B0082',
  '#8B00FF',
]);
const form = ref(new Form({
  color: null
}))

// functions
function selectColor(color: string) {
  addColor(color)
  form.value.color = color
  taskStore().patch(props.task.task_id, form.value, null, true)
  emits('close')
}
function addColor(color: string) {
  if (!recentlyUsedColors.value.includes(color)) {
    recentlyUsedColors.value.unshift(color)
  }

  recentlyUsedColors.value = recentlyUsedColors.value.slice(0, 12)

  window.localStorage.setItem(`recently_used_colors`, JSON.stringify(recentlyUsedColors.value))
}

onMounted(() => {
  form.value.color = props.task.color || '#fff'
  try {
    recentlyUsedColors.value = JSON.parse(window.localStorage.getItem('recently_used_colors') || '') || recentlyUsedColors.value
  } catch (e) {
    // 
  }
})
</script>