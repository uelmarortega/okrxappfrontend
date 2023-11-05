<template>
  <div class="flex" v-if="user">
    <div class="member">
      <UserAvatar
        :id="winWinUser.user_id"
        class="rounded-full hover:ring-2 hover:ring-green-300"
        :size="32"
        :user="user"
      />
      <Tooltip
        ref="tooltip"
        :triggerElId="winWinUser.user_id"
        placement="top"
        size="sm"
        class="w-40"
      >
        <span class="capitalize">{{ user.profile?.full_name }} ({{ user.profile?.role }}) </span>
      </Tooltip>
    </div>

    <div class="ml-3">
      <div class="font-medium text-left">
        {{ user.profile?.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
        {{ user.profile?.role || 'Unassigned' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// store
import { userStore } from '@/stores/user'

const props = defineProps({
  winWinUser: {
    type: Object,
    required: true
  }
})

//computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.winWinUser.user_id)
)
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>
