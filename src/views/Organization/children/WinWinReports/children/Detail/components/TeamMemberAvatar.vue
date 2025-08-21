<template>
  <div>
    <UserAvatar v-if="user" :user="user" :size="120" />
    <div class="flex justify-center mt-2">
      <BirdProfileIcon class="opacity-40 hover:opacity-100" height="h-4" :user="user" />
      <LoveLanguageIcon height="h-4" v-if="user?.love_language" :user="user" />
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
import BirdProfileIcon from '@/components/atomic-design/molecules/User/BirdProfileIcon.vue'
import LoveLanguageIcon from '@/components/atomic-design/molecules/User/LoveLanguageIcon.vue'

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
