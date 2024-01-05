<template>
  <div class="p-3">
    <div class="flex mb-2">
      <div class="font-medium">
        {{ label }}
      </div>

      <div class="ml-auto">
        <button
          @click="expanded = !expanded"
          class="rounded-full h-[25px] w-[25px] bg-white border"
        >
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>
    <div v-show="expanded" class="relative">
      <div v-if="noneCatchupTaskPriorities.length != 0 || taskPriorities.length < limit">
        <div
          v-if="noneCatchupTaskPriorities.length === 0"
          class="absolute w-full bg-gray-50 rounded border border-dashed border-slate-300 p-3"
        >
          <span class="text-gray-500 text-sm"> No Priority Tasks </span>
        </div>
        <Draggable
          hideHandle
          class="relative min-h-[50px]"
          :list="noneCatchupTaskPriorities"
          @sorted="handleSorted"
          :sort="!isDatePassed"
          :group="group"
          identifier-field="task_priority_id"
        >
          <template v-slot:body="{ item }">
            <TaskPriority :taskPriority="item" />
          </template>
        </Draggable>
      </div>
      <Create
        class="mt-2"
        v-if="canAddMore"
        :priority="priority"
        :priorityDate="currentDate"
        :huddleUser="huddleUser"
        :order="taskPriorities.length + 1"
      />
      <CatchUpTasks
        :taskPrioritiesCount="taskPriorities.length"
        :isDatePassed="isDatePassed"
        :catchUpTaskPriorities="catchUpTaskPriorities"
        :current-date="currentDate"
        :priority="priority"
        :limit="limit"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { isBefore, parseISO, startOfDay } from 'date-fns'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// composables
import useSort from '@/composables/utils/useSort'

// relative components
import TaskPriority from './components/TaskPriority/index.vue'
import Create from './components/Create/index.vue'
import CatchUpTasks from './components/CatchUpTasks.vue'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  priority: {
    type: String,
    required: true
  },
  label: {
    type: String
  },
  currentDate: {
    type: [String],
    required: true
  },
  readOnly: {
    type: Boolean,
    default: false
  },
  limit: {
    type: Number,
    default: 1
  }
})

const expanded = ref(true)

// computed
const label = computed(() => props.label || props.priority)
const taskPriorities = computed(() =>
  taskPriorityStore()
    .entries.filter(
      (i: any) =>
        i.priority === props.priority &&
        i.priority_date == props.currentDate &&
        i.user_id == props.huddleUser.user_id &&
        i.huddle_id == props.huddleUser.huddle_id
    )
    .sort((a: any, b: any) => a.order - b.order)
)
const noneCatchupTaskPriorities = computed(() =>
  taskPriorities.value.filter((i: any) => !i.is_catch_up)
)
const catchUpTaskPriorities = computed(() => taskPriorities.value.filter((i: any) => i.is_catch_up))
const canAddMore = computed(
  () =>
    !props.readOnly &&
    taskPriorities.value.length < props.limit &&
    props.currentDate
)
const isDatePassed = computed(() => isBefore(parseISO(props.currentDate), startOfDay(new Date())))
const group = computed(() => {
  if (isDatePassed.value) {
    return { name: 'catch-up-tasks', pull: 'clone', put: false }
  } else if (props.limit <= taskPriorities.value.length) {
    return { name: 'task-priorities', put: false }
  } else {
    return 'task-priorities'
  }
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
