<template>
  <div>
    <div v-if="currentHuddleUser" class="p-4">
      <div class="mb-3 flex">
        <div>Task Priorities</div>
        <div class="mx-auto">
          <DateNavigation />
        </div>
      </div>

      <div v-if="taskPriorityFormat === '1-3-5-model'" class="bg-gray-100 rounded flex mb-10">
        <div class="w-full">
          <V135Model :huddleUser="currentHuddleUser" :date="previousDate" isPrevious />
        </div>
        <div class="p-4 mt-10">
          <Fa :icon="['fal', 'arrow-right']" class="text-slate-500" />
        </div>
        <div class="w-full">
          <V135Model :huddleUser="currentHuddleUser" :date="currentDate" />
        </div>
      </div>
      <div v-else class="text-gray-500 p-3">
        Only 1-3-5 Model is supported at the moment.
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'
import { format, parseISO, subDays } from 'date-fns'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { sessionStore } from '@/stores/session/session'

// relative components
import V135Model from './components/135Model/index.vue'
import DateNavigation from './components/DateNavigation/index.vue'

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
const previousDate = computed(() => taskPriorityStore().previous_date)

watch(() => currentDate.value, () => {
  taskPriorityStore().previous_date = format(subDays(parseISO(taskPriorityStore().current_date), 1), 'yyyy-MM-dd')
})
</script>
