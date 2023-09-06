<template>
  <div @click="selectUser" :class="{ 'border-primary border-l-4': isSelected, 'cursor-pointer': selectable }"
    class="p-2 rounded border bg-white flex items-center ease-in-out duration-100 hover:shadow-md">
    <UserAvatar :value="user" size="32" />
    <div class="ml-3">
      <div class="font-medium">
        {{ user.profile.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden">
        {{ user.profile.role || 'Unassigned' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { userStore } from '@/stores/user';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { huddleUserStore } from '@/stores/huddle/huddle_user';

const props = defineProps({
  huddleUser: {
    type: Object,
    required: true
  },
  selectable: {
    type: Boolean,
    default: true
  }
})

// computed
const user: any = computed(() => userStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id))
const isSelected = computed(() => props.huddleUser.user_id === huddleUserStore().current_user_id)

const selectUser = () => {
  if (props.selectable) {
    huddleUserStore().setCurrentUser(props.huddleUser.user_id)
  }
}

</script>