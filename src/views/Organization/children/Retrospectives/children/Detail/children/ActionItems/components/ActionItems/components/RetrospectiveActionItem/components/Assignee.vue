<template>
  <div v-if="user" class="flex items-center">
    <UserAvatar :user="user" />
    <div class="pl-2">
      <div class="dark:text-white">{{ user.profile?.full_name }}</div>
      <div class="text-sm text-gray-500 dark:text-black-400">{{ user.profile?.role }}</div>
    </div>
  </div>
  <div v-else-if="huddle">
    <div class="dark:text-white">
      {{ huddle.name }}
    </div>
    <div class="text-sm text-gray-500 dark:text-black-400">{{ huddle.team_name }}</div>
  </div>
  <div v-else-if="originalAssignee" class="flex items-center">
    <UserAvatar :user="originalAssignee" />
    <div class="pl-2">
      <div class="dark:text-white">{{ originalAssignee.profile?.full_name }}</div>
      <div class="text-sm text-gray-500 dark:text-black-400">{{ originalAssignee.profile?.role }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem';
import type { User } from '@/types/User/User';

// enums
import Model from '@/enum/modules/Model';

// stores
import { okrxStore } from '@/stores/okrx/okrx';
import { taskPriorityStore } from '@/stores/task/task_priority';
import { userStore } from '@/stores/user';
import { huddleStore } from '@/stores/huddle/huddle';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  },
  originalAssignee: {
    type: Object as PropType<User>,
  },
})

// computed
const user = computed(() => {
  switch (props.retrospectiveActionItem?.action_itemable_type) {
    case 'okr':
    case 'xfactor':
      var okrx = okrxStore().entries.find(i => i.okrx_id === props.retrospectiveActionItem.action_itemable_id)

      if (okrx && okrx?.okrxable_type == Model.User) {
        return userStore().entries.find(i => i.user_id === okrx?.okrxable_id)
      }
      break
    case 'task_priority':
      var task_priority = taskPriorityStore().entries.find(i => i.task_priority_id == props.retrospectiveActionItem.action_itemable_id)
      if (task_priority) {
        return userStore().entries.find(i => i.user_id === task_priority?.user_id)
      }
      break
  }
  return
})
const huddle = computed(() => {
  switch (props.retrospectiveActionItem?.action_itemable_type) {
    case 'okr':
    case 'xfactor':
      var okrx = okrxStore().entries.find(i => i.okrx_id === props.retrospectiveActionItem.action_itemable_id)

      if (okrx?.okrxable_type == Model.Huddle) {
        return huddleStore().entries.find(i => i.huddle_id === okrx?.okrxable_id)
      }
      break
  }
  return
})
</script>