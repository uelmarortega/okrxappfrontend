<template>
  <div>
    <div class="bg-white border border-gray-200 rounded shadow-md p-2 mb-2 dark:border-gray-600 dark:bg-black-800" v-if="huddle">
      <div class="border-b border-gray-200 flex items-center space-x-2 pb-2 mb-2 dark:border-gray-600">
        <!-- @vue-ignore -->
        <div class="flex" v-if="user">
          <div class="relative">
            <UserAvatar :user="user" :size="32" />
          </div>
          <div class="ml-3">
            <div class="font-medium text-left dark:text-white">
              {{ user.profile?.full_name }}
            </div>
            <span class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400"
              v-tippy="{ content: `${user.profile?.role || 'unassigned'}`, placement: 'bottom' }">
              {{ user.profile?.role || 'unassigned' }}
            </span>
          </div>
        </div>
      </div>

      <div class="flex justify-between">
        <div class="border border-gray-200 rounded-sm dark:border-gray-600">
          <p class="text-gray-700 text-center font-bold text-[12px] px-4 mb-1 dark:text-black-400">Objectives/KR1</p>
          <!-- @vue-ignore -->
          <GoalsProgressLine :label="'Objective/KR1'" :huddle="huddle"
            :teamOkrxBrainstorms="huddleUser.active_okrxs.filter(i => i.type === 'okr')"
            :individualOkrxBrainstorms="huddleUser.active_okrxs.filter(i => i.type == 'okr')" :placement="'right'" />
        </div>
        <div class="border border-gray-200 rounded-sm">
          <p class="text-gray-700 text-center font-bold text-[12px] px-4 mb-1 dark:text-black-400">XFactors</p>
          <!-- @vue-ignore -->
          <GoalsProgressLine :label="'XFactors'" :huddle="huddle"
            :teamOkrxBrainstorms="huddleUser.active_okrxs.filter(i => i.type === 'xfactor')"
            :individualOkrxBrainstorms="huddleUser.active_okrxs.filter(i => i.type == 'xfactor')" :placement="'top'" />
        </div>
        <div class="border border-gray-200 rounded-sm">
          <p class="text-gray-700 text-center font-bold text-[12px] px-4 mb-1 dark:text-black-400">Attendance</p>
          <AttendanceProgressLine :huddle="huddleUser" />
        </div>
        <div class="border border-gray-200 rounded-sm">
          <p class="text-gray-700 text-center font-bold text-[12px] px-4 mb-1 dark:text-black-400"> Task Priority Completion
          </p>
          <TaskPriorityCompletionProgressLine class="my-auto" :huddle="huddleUser" />
        </div>
        <div class="border border-gray-200 rounded-sm text-center">
          <p class="text-gray-700 text-center font-bold text-[12px] px-4 mb-1 dark:text-black-400"> Task Priorities
          </p>
          <div class="my-auto dark:text-white">
            {{ useReadable().makeHumanReadable(huddleUser?.task_priorities_count) }} <span
              class="text-gray-500 dark:text-black-400">Task(s)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, type PropType } from 'vue'

//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//relative components
import GoalsProgressLine from './GoalProgressLine/index.vue'
import AttendanceProgressLine from './AttendanceProgressLine.vue'
import TaskPriorityCompletionProgressLine from './TaskPriorityCompletionProgressLine.vue'

// store
import { userStore } from '@/stores/user'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

//composables
import useReadable from '@/composables/utils/useReadable'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  huddleUser: {
    type: Object,
    required: true
  }
})

const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id)
)

</script>