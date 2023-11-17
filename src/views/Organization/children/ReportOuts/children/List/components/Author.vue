<template>
  <div class="flex">
    <div class="member">
      <UserAvatar
        :id="author.user_id"
        class="rounded-full hover:ring-2 hover:ring-green-300"
        :size="32"
        :user="author"
        v-tippy="{
          content: `<span class='capitalize text-sm'>${author.profile.full_name} </br>(${author.profile.role}) </span>`,
          placement: 'top'
        }"
      />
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
import { type PropType } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

defineProps({
  author: {
    type: Object as PropType<any>,
    required: true
  }
})
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>
