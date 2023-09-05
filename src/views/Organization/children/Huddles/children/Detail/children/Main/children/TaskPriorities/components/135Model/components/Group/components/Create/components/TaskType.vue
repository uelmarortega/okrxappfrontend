<template>
  <dropdown text="Bottom">
    <template #trigger>
      <div class="flex items-center cursor-pointer">
        <TaskIcon v-if="modelValue === 'task'" class="inline-block mr-2" />
        <PowerMoveIcon v-else-if="modelValue === 'power-move'" class="inline-block mr-2" />
        <RoadBlockIcon v-else-if="modelValue === 'road-block'" class="inline-block mr-2" />
        <Fa icon="fal fa-chevron-down" />
      </div>
    </template>
    <list-group>
      <list-group-item :disabled="modelValue === 'task'" @click="change('task')">
        <template #prefix>
          <TaskIcon class="w-4 h-4 fill-current"/>
        </template>
        Task
      </list-group-item>
      <list-group-item :disabled="modelValue === 'power-move'" @click="change('power-move')">
        <template #prefix>
          <PowerMoveIcon class="w-4 h-4 fill-current"/>
        </template>
        Power Move
      </list-group-item>
      <list-group-item :disabled="modelValue === 'road-block'" @click="change('road-block')">
        <template #prefix>
          <RoadBlockIcon class="w-4 h-4 fill-current"/>
        </template>
        Road Block
      </list-group-item>
    </list-group>
</dropdown></template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// common components
import TaskIcon from '@/components/atomic-design/atoms/icons/task/Task.vue'
import PowerMoveIcon from '@/components/atomic-design/atoms/icons/task/PowerMove.vue'
import RoadBlockIcon from '@/components/atomic-design/atoms/icons/task/RoadBlock.vue'

const props = defineProps(['modelValue'])
const emits = defineEmits(['update:modelValue'])

function change(type) {
  emits('update:modelValue', type)
}


</script>