<template>
  <div class="mt-3" v-if="isEnabled">
    <div class="text-sm font-medium mb-2 dark:text-white">
      <Catchup class="inline-block mr-2" />
      <span class="text-danger font-medium">{{ catchUpTaskPriorities.length }}</span> Catch Up
    </div>
    <div v-if="catchUpTaskPriorities.length === 0"
      class="absolute w-full bg-gray-50 rounded border border-dashed border-slate-300 p-3 dark:bg-black-900">
      <span class="text-gray-500 text-sm dark:text-black-400"> Drag task from previous day </span>
    </div>
    <div class="relative">
      <Draggable hideHandle class="relative min-h-[50px]" :list="catchUpTaskPriorities" @sorted="handleSorted"
        :sort="!isDatePassed" identifier-field="task_priority_id" :group="group">
        <template v-slot:body="{ item }">
          <TaskPriority :taskPriority="item" :firstDateInWeek="firstDateInWeek" :lastDateInWeek="lastDateInWeek" />
        </template>
      </Draggable>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// composables
import useSort from '@/composables/utils/useSort'

// common components
import Catchup from '@/components/atomic-design/atoms/icons/task/Catchup.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import TaskPriority from './TaskPriority/index.vue'

const props = defineProps({
  taskPrioritiesCount: {
    type: Number,
    required: true
  },
  catchUpTaskPriorities: {
    type: Array,
    required: true
  },
  isDatePassed: {
    type: Boolean
  },
  limit: {
    type: Number,
    default: 1
  },
  priority: {
    type: String,
    required: true
  },
  currentDate: {
    type: [String],
    required: true
  },
  firstDateInWeek: {
    type: String
  },
  lastDateInWeek: {
    type: String
  }
})

// computed
const group = computed(() => {
  if (props.isDatePassed) {
    return { name: 'catch-up-tasks', pull: 'clone', put: false }
  } else if (props.limit <= props.taskPrioritiesCount) {
    return { name: 'catch-up-tasks', put: false }
  } else {
    return 'catch-up-tasks'
  }
})
const isEnabled = computed(() => {
  return (
    props.catchUpTaskPriorities.length > 0 ||
    (props.taskPrioritiesCount < props.limit && !props.isDatePassed)
  )
})

// methods
function handleSorted(data: Array<object>) {
  useSort()
    .sortTaskPriorities(data, {
      props: {
        priority_date: props.currentDate,
        priority: props.priority
      }
    })
    .then(() => {
      //
    })
}
</script>
