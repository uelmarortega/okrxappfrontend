<template>
  <div>
    <div class="flex mb-3">
      <div class="font-medium">
        {{ label }}
      </div>

      <div class="ml-auto">
        <button class="rounded-full h-[25px] w-[25px] bg-white border">
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>
    <div v-if="expanded">
      <TaskPriority :taskPriority="task_priority" v-for="task_priority in taskPriorities" :key="task_priority.task_priority_id"/>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';

// store
import { taskPriorityStore } from '@/stores/task/task_priority';
import { huddleUserStore } from '@/stores/huddle/huddle_user'; 

// relative components
import TaskPriority from './components/TaskPriority.vue';

const props = defineProps({
  priority: {
    type: String,
    required: true
  },
  label: {
    type: String,
  },
})

const expanded = ref(true)

// computed
const label = computed(() => props.label || props.priority)
const taskPriorities = computed(() => taskPriorityStore().entries.filter(
  (i: any) => i.priority === props.priority
    && i.priority_date == taskPriorityStore().current_date
    && i.user_id == huddleUserStore().current_user_id
))
</script>