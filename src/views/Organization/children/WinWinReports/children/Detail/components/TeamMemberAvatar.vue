<template>
  <div>
    <UserAvatar v-if="user" :user="user" :size="120" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.winWinReport.user_id)
)
</script>
