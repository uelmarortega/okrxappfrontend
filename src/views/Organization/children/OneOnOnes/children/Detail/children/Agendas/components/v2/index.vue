<template>
  <div>
    <AgendaItemsGroup class="mb-5" :title="`Agenda Items from ${leader?.profile?.first_name}`" owner="leader" :oneOnOne="oneOnOne" :session="session" />
    <AgendaItemsGroup :title="`Agenda Items from ${member?.profile?.first_name}`" owner="member" :oneOnOne="oneOnOne" :session="session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// common components
import AgendaItemsGroup from './components/AgendaItemsGroup/index.vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// store
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

// computed
const leader = computed(() => {
  let leader_user_id = sessionAttendanceStore().entries.find(i => i.session_id == props.session.session_id && i.role == 'leader')?.user_id

  if (!leader_user_id) {
    leader_user_id = oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Leader)?.user_id
  }

  if (leader_user_id) {
    return userStore().entries.find(i => i.user_id == leader_user_id)
  }

  return null
})
const member = computed(() => {
  let member_user_id = sessionAttendanceStore().entries.find(i => i.session_id == props.session.session_id && i.role == 'member')?.user_id

  if (!member_user_id) {
    member_user_id = oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Member)?.user_id
  }

  if (member_user_id) {
    return userStore().entries.find(i => i.user_id == member_user_id)
  }

  return
})
</script>
