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
  const leader = oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Leader)

  if (leader) {
    return userStore().entries.find(i => i.user_id == leader.user_id)
  }

  return
})
const member = computed(() => {
  const member = oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Member)

  if (member) {
    return userStore().entries.find(i => i.user_id == member.user_id)
  }

  return
})
</script>
