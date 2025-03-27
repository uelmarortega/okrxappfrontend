<template>
  <div class="p-3">
    <div class="flex mb-2">
      <div class="font-medium dark:text-white">
        {{ label }}
      </div>

      <div class="ml-auto">
        <button @click="expanded = !expanded" class="rounded-full h-[25px] w-[25px] bg-white border dark:border-gray-600 dark:bg-black-600 dark:text-white">
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>
    <div v-show="expanded" class="relative">
      <div v-if="noneCatchupTaskPriorities.length != 0 || filteredTaskPriorities.length < limit">
        <div v-if="noneCatchupTaskPriorities.length === 0"
          class="absolute w-full bg-gray-50 rounded border border-dashed border-slate-300 p-3 dark:bg-black-900">
          <span class="text-gray-500 text-sm dark:text-black-400"> No Priority Tasks </span>
        </div>
        <Draggable hideHandle class="relative min-h-[50px]" :list="noneCatchupTaskPriorities" @sorted="handleSorted"
          :sort="!isDatePassed" :group="group" identifier-field="task_priority_id">
          <template v-slot:body="{ item }">
            <VTaskPriority :taskPriority="item" :firstDateInWeek="firstDateInWeek" :lastDateInWeek="lastDateInWeek" />
          </template>
        </Draggable>
      </div>
      <Create class="mt-2" v-if="canAddMore" :priority="priority" :priorityDate="currentDate" :huddleUser="huddleUser"
        :order="filteredTaskPriorities.length + 1" :firstDateInWeek="firstDateInWeek"
        :lastDateInWeek="lastDateInWeek" />
      <CatchUpTasks :taskPrioritiesCount="filteredTaskPriorities.length" :isDatePassed="isDatePassed"
        :catchUpTaskPriorities="catchUpTaskPriorities" :current-date="currentDate" :priority="priority" :limit="limit"
        :firstDateInWeek="firstDateInWeek" :lastDateInWeek="lastDateInWeek" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { isBefore, parseISO, startOfDay } from 'date-fns'
import { useRoute } from 'vue-router'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { TaskPriority } from '@/types/Task/TaskPriority'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// composables
import useSort from '@/composables/utils/useSort'

// relative components
import VTaskPriority from './components/TaskPriority/index.vue'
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
  },
  taskPriorities: {
    type: Array as PropType<TaskPriority[]>,
    required: true
  },
  firstDateInWeek: {
    type: String,
  },
  lastDateInWeek: {
    type: String,
  },
})

const expanded = ref(true)
const route = useRoute()

// computed
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id)
)
const label = computed(() => props.label || props.priority)
const filteredTaskPriorities = computed(() =>
  props.taskPriorities
    .filter((i) => {
      const isWeekly = huddle.value?.task_frequency === 'weekly';
      const isWithinDateRange = isWeekly
        // @ts-ignore
        ? i.priority_date >= props.firstDateInWeek && i.priority_date <= props.lastDateInWeek
        : i.priority_date === props.currentDate;

      return (
        i.priority === props.priority &&
        isWithinDateRange &&
        i.user_id === props.huddleUser.user_id &&
        i.huddle_id === props.huddleUser.huddle_id
      );
    })
    .sort((a, b) => a.order - b.order)
);

const noneCatchupTaskPriorities = computed(() =>
  filteredTaskPriorities.value.filter((i: any) => !i.is_catch_up)
)
const catchUpTaskPriorities = computed(() => filteredTaskPriorities.value.filter((i: any) => i.is_catch_up))
const canAddMore = computed(
  () =>
    !props.readOnly &&
    filteredTaskPriorities.value.length < props.limit &&
    props.currentDate
)
const isDatePassed = computed(() => isBefore(parseISO(props.currentDate), startOfDay(new Date())))
const group = computed(() => {
  if (isDatePassed.value) {
    return { name: 'catch-up-tasks', pull: 'clone', put: false }
  } else if (props.limit <= filteredTaskPriorities.value.length) {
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
