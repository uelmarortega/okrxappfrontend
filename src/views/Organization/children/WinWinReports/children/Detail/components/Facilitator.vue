<template>
  <div class="pl-3">
    <div v-if="facilitator" class="flex items-center">
      <div class="mr-2">
        <UserAvatar :user="facilitator" />
      </div>
      <div>
        <div class="dark:text-white">
          {{ facilitator.profile?.full_name }}
        </div>
        <div class="text-gray-500 text-sm dark:text-black-400">
          {{ facilitator.profile?.role }}
        </div>
      </div>
    </div>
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
const facilitator = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.winWinReport.facilitator_id)
)
</script>
