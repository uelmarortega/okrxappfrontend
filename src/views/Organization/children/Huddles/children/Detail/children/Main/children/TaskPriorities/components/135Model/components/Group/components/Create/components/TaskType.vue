<template>
  <dropdown text="Bottom">
    <template #trigger>
      <div class="flex items-center cursor-pointer">
        <TaskIcon v-if="modelValue === 'task'" class="inline-block mr-2" />
        <PowerMoveIcon v-else-if="modelValue === 'power-move'" class="inline-block mr-2" />
        <RoadBlockIcon v-else-if="modelValue === 'road-block'" class="inline-block mr-2" />
        <Fa icon="fal fa-chevron-down" class="dark:text-black-400 dark:hover:text-white" />
      </div>
    </template>
    <list-group>
      <list-group-item :disabled="modelValue === 'task'" @click="change('task')" class="dark:bg-black-600">
        <template #prefix>
          <TaskIcon class="w-4 h-4 fill-current" />
        </template>
        Task
      </list-group-item>
      <list-group-item :disabled="modelValue === 'power-move'" @click="change('power-move')" class="dark:bg-black-600">
        <template #prefix>
          <PowerMoveIcon class="w-4 h-4 fill-current" />
        </template>
        Power Move
      </list-group-item>
      <list-group-item :disabled="modelValue === 'road-block'" @click="change('road-block')" class="dark:bg-black-600">
        <template #prefix>
          <RoadBlockIcon class="w-4 h-4 fill-current" />
        </template>
        Road Block
      </list-group-item>
    </list-group>
  </dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// common components
import TaskIcon from '@/components/atomic-design/atoms/icons/task/Task.vue'
import PowerMoveIcon from '@/components/atomic-design/atoms/icons/task/PowerMove.vue'
import RoadBlockIcon from '@/components/atomic-design/atoms/icons/task/RoadBlock.vue'

defineProps(['modelValue'])
const emits = defineEmits(['update:modelValue'])

function change(type: any) {
  emits('update:modelValue', type)
}
</script>
