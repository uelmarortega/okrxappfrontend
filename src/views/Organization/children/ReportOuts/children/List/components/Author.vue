<template>
  <div class="flex">
    <div class="member" v-if="user">
      <UserAvatar
        :id="author.user_id"
        class="rounded-full hover:ring-2 hover:ring-green-300"
        :size="32"
        :user="author"
      />
      <Tooltip ref="tooltip" :triggerElId="author.user_id" placement="top" size="sm" class="w-40">
        <span class="capitalize">{{ author.profile.full_name }} ({{ author.profile.role }}) </span>
      </Tooltip>
    </div>

    <div class="ml-3">
      <div class="font-medium text-left">
        {{ author.profile.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
        {{ author.profile.role || 'Unassigned' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// store
import { userStore } from '@/stores/user'

const props = defineProps({
  author: {
    type: Object as PropType<any>,
    required: true
  }
})

//computed
const user = computed(() => userStore().entries.find((i: any) => i.user_id == props.author.user_id))
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>
