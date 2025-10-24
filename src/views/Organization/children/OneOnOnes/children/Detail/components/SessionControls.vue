<template>
  <SessionControls
    :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds"
    v-if="authOneOnOneUser"
    :role="authOneOnOneUser.role"
    :sessionableId="oneOnOne.one_on_one_id"
    sessionableType="one_on_one"
    isOneSessionPerDay
    isChatDisabled
    isDefaultEmojiHidden
    sessionName="1on1"
    :doNotDisplayCompletedStatus="currentSession?.pmi_status != null"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import type { Session } from '@/types/Session/Session'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  currentSession: {
    type: Object as PropType<Session>
  },
})

// computed
const authOneOnOneUser = computed(() =>
  oneOnOneUserStore().entries.find(
    (i: any) =>
      i.one_on_one_id == props.oneOnOne.one_on_one_id && i.user_id == authStore().user?.user_id
  )
)
const disableFloatingVideoFeedForUserIds = computed(() =>
  oneOnOneUserStore()
    .entries.filter(
      (i: any) => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role != 'observer'
    )
    .map((i: any) => i.user_id)
)
</script>
