<template>
  <div>
    <div v-if="currentHuddleUser" class="p-4">
      <div class="mb-3 flex">
        <div class="dark:text-white">Task Priorities</div>
        <div class="mx-auto">
          <DateNavigation v-if="huddle.task_frequency == 'daily'" />
          <AdvancedDateNavigation Navigation v-else />
        </div>
      </div>
      <div class="bg-gray-100 rounded flex mb-10 dark:bg-black-600">
        <div class="w-full">
          <V135Model v-if="taskPriorityFormat === '1-3-5-model'" :huddleUser="currentHuddleUser" :date="previousDate"
            isPrevious />
          <VTop3 v-else-if="taskPriorityFormat === 'top-3'" :huddleUser="currentHuddleUser" :date="previousDate"
            isPrevious />
        </div>
        <div class="p-4 mt-10">
          <Fa :icon="['fal', 'arrow-right']" class="text-slate-500 dark:text-white" />
        </div>
        <div class="w-full">
          <V135Model v-if="taskPriorityFormat === '1-3-5-model'" :huddleUser="currentHuddleUser" :date="currentDate" />
          <VTop3 v-else-if="taskPriorityFormat === 'top-3'" :huddleUser="currentHuddleUser" :date="currentDate" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { format, parseISO, subDays, startOfWeek, subWeeks } from 'date-fns'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { sessionStore } from '@/stores/session/session'

// relative components
import V135Model from './components/135Model/index.vue'
import VTop3 from './components/Top3Model/index.vue'
import DateNavigation from './components/DateNavigation/index.vue'
import AdvancedDateNavigation from './components/AdvanceDateNavigation/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const currentHuddleUser = computed((): any =>
  huddleUserStore().entries.find((i: any) => i.huddle_id === props.huddle.huddle_id && i.user_id === sessionStore().meta?.current_user_id)
)
const taskPriorityFormat = computed(
  () => currentHuddleUser?.value?.task_priority_format || props.huddle.task_priority_format
)
const currentDate = computed(() => taskPriorityStore().current_date)
// const previousDate = computed(() => props.huddle.task_frequency == 'daily' ? format(subDays(parseISO(taskPriorityStore().current_date), 1), 'yyyy-MM-dd') : taskPriorityStore().current_date)

const previousDate = computed(() => {
  if (props.huddle.task_frequency === 'daily') {
    return format(subDays(parseISO(taskPriorityStore().current_date), 1), 'yyyy-MM-dd');
  }

  // Get the first day of the previous week (Monday)
  const currentDate = parseISO(taskPriorityStore().current_date);
  const startOfCurrentWeek = startOfWeek(currentDate, { weekStartsOn: 1 }); // Current week start (Monday)
  const startOfLastWeek = subWeeks(startOfCurrentWeek, 1); // Subtract one week to get last week's start
  return format(startOfLastWeek, 'yyyy-MM-dd');
});

</script>
