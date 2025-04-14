<template>
  <div v-if="currentDate">
    <div class="flex p-3">
      <div class="font-medium dark:text-white" v-if="isPrevious">Previous Day <span v-if="isToday" class="text-success">(Today)</span>
      </div>
      <div class="font-medium dark:text-white" v-else>Selected Date <span v-if="isToday" class="text-success">(Today)</span> </div>
      <div class="ml-auto font-medium dark:text-white" v-if="!isPrevious">
        {{ useDateFormatter().formatDate(currentDate) }}
      </div>
      <DatePicker class="ml-auto font-medium" v-else v-model="currentDate" @update:modelValue="fetch" />
    </div>
    <WordBarometer :date="currentDate" :huddleUser="huddleUser" />
    <div v-if="!isLoading">
      <Group class="mb-3 border-b" :readOnly="isDatePassed" :limit="3" :huddleUser="huddleUser"
        :currentDate="currentDate" priority="top-3" label="Top Commitments" :taskPriorities="taskPriorities" />

      <ClearAPath :huddleUser="huddleUser" :taskPriorities="taskPriorities" :readOnly="isDatePassed" />
    </div>
    <div v-else class="animate-pulse space-y-6">
      <div class="mb-3 border-b p-3 dark:border-b-gray-600">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded dark:bg-gray-700"></div>
        </div>
      </div>
      <div class="mb-3 border-b p-3">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded dark:bg-gray-700"></div>
        </div>
      </div>
      <div class="p-3">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded dark:bg-gray-700"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref, computed, watch, type PropType } from 'vue'
import { isSameDay, parseISO, startOfDay } from 'date-fns'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'
import { taskStore } from '@/stores/task/task'
import { sessionStore } from '@/stores/session/session'

// custom types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// components
import DatePicker from '../135Model/components/DatePicker.vue'
import WordBarometer from '../135Model/components/WordBarometer/index.vue'
import Group from '../135Model/components/Group/index.vue'
import ClearAPath from '../135Model/components/ClearAPath/index.vue'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  date: {
    type: String,
    default: null
  },
  isPrevious: {
    type: Boolean,
    default: false
  },
})

// state
const isLoading = ref(false)
const abortController: any = ref(null)
const currentDate = ref()
const isToday = computed(() => isSameDay(parseISO(currentDate.value), new Date()))

// computed
const isDatePassed = computed(() => {
  const date = parseISO(currentDate.value)

  return date.getTime() < startOfDay(new Date()).getTime()
})

const taskPriorities = computed(() =>
  taskPriorityStore()
    .entries.filter(
      (i) =>
        i.priority_date == currentDate.value &&
        i.user_id == props.huddleUser.user_id &&
        i.huddle_id == props.huddleUser.huddle_id
    )
)

// methods
function getCurrentOrEarlierPriorityDate() {
  if (!isDatePassed.value) return props.date

  const task_priorities = taskPriorityStore()
    .entries.filter((i: any) => i.user_id === sessionStore().meta?.current_user_id && i.huddle_id === props.huddleUser.huddle_id)
    .sort((a: any, b: any) => b.priority_date.localeCompare(a.priority_date))
  return task_priorities.find((i: any) => i.priority_date <= currentDate.value)?.priority_date
}

function fetch() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  isLoading.value = true
  const params: any = {
    user_id: props.huddleUser.user_id,
    not_paginated: true,
    eager_loads: ['task.powerMoves.okrx', 'task.taskLinks.linkedTask.assignee.profile'],
    huddle_id: props.huddleUser.huddle_id
  }

  if (isDatePassed.value) {
    params.or_earlier_priority_date = currentDate.value
  } else {
    params.priority_date = currentDate.value
  }

  taskPriorityStore()
    .get({
      params,
      use_fetch_history: true,
      abort_controller: abortController.value
    })
    .then(() => {
      if (props.isPrevious) {
        const date = getCurrentOrEarlierPriorityDate()
        if (date) {
          currentDate.value = date
        }
      }
      isLoading.value = false
    })
}

onMounted(async () => {
  await taskPriorityStore().listen(props.huddleUser.huddle_id)
  await taskStore().listen(props.huddleUser.organization_id)
  currentDate.value = props.date

  fetch()
})

watch(
  () => [props.date, props.huddleUser],
  () => {
    currentDate.value = props.date
    fetch()
  }
)
</script>