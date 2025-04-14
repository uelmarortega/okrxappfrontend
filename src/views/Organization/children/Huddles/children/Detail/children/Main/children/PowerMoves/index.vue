<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full">
      <div class="p-3 container !max-w-[1200px] mx-auto">
        <div class="text-md dark:text-white capitalize dark:text-white">
          Power Move Tasks
        </div>
        <div v-if="currentHuddleUser" class="pt-2">
          <TaskGroup class="mb-3" v-for="status in statuses" :key="status.status" :user-id="currentHuddleUser.user_id"
            :not-paginated="status.not_paginated" :status="status.status" :label="status.label"
            :can-create="status.can_create" :huddleUser="currentHuddleUser" />
        </div>
      </div>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { sessionStore } from '@/stores/session/session'

// relative components
import TaskGroup from './TaskGroup/index.vue'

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

const statuses = computed(() => {
  return [
    { status: 'todo', label: 'Todo', not_paginated: true, can_create: true },
    { status: 'today', label: 'Today', not_paginated: true, can_create: true },
    { status: 'this-week', label: 'This Week', not_paginated: true, can_create: true },
    { status: 'in-progress', label: 'In Progress', not_paginated: true, can_create: true },
    { status: 'for-review', label: 'For Review', not_paginated: true },
    { status: 'done', label: 'Done', },
    { status: 'completed', label: 'Completed' },
  ]
})


</script>
