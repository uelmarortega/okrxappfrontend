<template>
  <div class="flex items-center p-2 border-b dark:border-b-gray-600">
    <div class="mr-2">
      <TaskIcon v-if="task.type == 'task'" />
      <PowerMoveIcon v-else-if="task.type == 'power-move'" />
      <RoadBlockIcon v-else-if="task.type == 'road-block'" />
    </div>
    <div class="dark:text-white">
      {{ task.title }}
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import TaskIcon from '@/components/atomic-design/atoms/icons/task/Task.vue'
import PowerMoveIcon from '@/components/atomic-design/atoms/icons/task/PowerMove.vue'
import RoadBlockIcon from '@/components/atomic-design/atoms/icons/task/RoadBlock.vue'

defineProps({
  task: {
    type: Object,
    required: true
  }
})
</script>
