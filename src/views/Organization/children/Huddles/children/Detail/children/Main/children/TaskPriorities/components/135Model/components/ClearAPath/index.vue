<template>
  <div class="p-3">
    <div class="text-sm font-medium mb-2 dark:text-white">
      <RoadBlockVue class="inline-block mr-2" />
      <span class="text-warning font-medium mr-2">{{ taskLinks.length }}</span> Clear-a-Path / Roadblocks
    </div>

    <div v-if="taskLinks.length === 0"
      class="bg-gray-50 rounded border border-dashed border-slate-300 p-3 text-gray-500 text-sm dark:bg-black-900 dark:text-black-400">
      No road blocks
    </div>
    <VTaskLink class="mb-3" v-for="task_link in taskLinks" :key="task_link.task_link_id" :task-link="task_link" />

    <Create v-if="!readOnly && taskPriorities.length > 0" class="mt-3" :tasks="tasks" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// store
import { taskStore } from '@/stores/task/task';
import { taskLinkStore } from '@/stores/task/task_link';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// common components
import RoadBlockVue from '@/components/atomic-design/atoms/icons/huddle/RoadBlock.vue';
import Create from './components/Create.vue';
import VTaskLink from './components/TaskLink/index.vue'

const props = defineProps({
  taskPriorities: {
    type: Array as PropType<TaskPriority[]>,
    required: true
  },
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  readOnly: {
    type: Boolean
  }
})

// computed
const tasks = computed(() => {
  let _tasks: Task[] = []

  let taskPriorities = props.taskPriorities

  if (props.huddleUser.task_priority_format === 'top-3') {
    taskPriorities = taskPriorities.filter(t => t.priority === 'top-3')
  } else {
    taskPriorities = taskPriorities.filter(t => t.priority !== 'top-3')
  }

  taskPriorities
    .map(i => {
      const task = taskStore().entries.find(task => task.task_id === i.task_id)
      if (task) {
        _tasks.push(task)
      }
    })

  return _tasks
})
const taskLinks = computed(() => taskLinkStore().entries.filter(task_link => tasks.value.find(task => task.task_id === task_link.task_id) != null))
</script>