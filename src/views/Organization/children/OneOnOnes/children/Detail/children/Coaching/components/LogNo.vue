<template>
  <div>
    <div class="flex mb-2">
      <div>
        <label for="exampleInputEmail1" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Coaching Log
          No.</label>
      </div>
      <div v-if="!coachingLog" class="ml-auto text-sm">
        <a v-if="!coachingLogForm.busy" @click="generateId" href="javascript:void(0)" class="text-primary dark:text-white">
          Generate ID
        </a>
        <span v-else class="text-muted dark:text-black-400">...</span>
      </div>
    </div>

    <div class="flex mb-1">
      <div class="flex items-center">
        <span class="inline-block px-3 py-2 bg-gray-200 border border-gray-300 text-gray-700 rounded-l dark:bg-black-600 dark:border-gray-600 dark:text-white"
          id="basic-addon1">Coaching-</span>
      </div>
      <input disabled :value="coachingLogNo" class="flex-1 p-2 bg-gray-200 border border-gray-300 rounded-r dark:bg-black-600 dark:border-gray-600 dark:text-white">
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref } from 'vue'
import { format } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// lib
import Form from '@/lib/Form'

// stores
import { sessionStore } from '@/stores/session/session';
import { coachingLogStore } from '@/stores/macro/coaching_log';
import { authStore } from '@/stores/auth'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object
  },
})

const sessionForm: any = ref(
  new Form({
    sessionable_id: null,
    session_date: null,
    sessionable_type: 'one_on_one'
  })
)
const coachingLogForm: any = ref(
  new Form({
    session_id: null,
    organization_id: null,

    // field requireds
    leader_id: null,
    member_id: null,
  })
)

const coachingLog = computed(() => {
  // @ts-ignore
  if (props.session) {
    return coachingLogStore().entries.find(i => i.session_id == props.session?.session_id || props.session?.coaching_log)
  }
  return
})

const oneOnOneUsers = computed<OneOnOneUser[]>(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const coachingLogNo = computed(() => {
  // @ts-ignore
  if (coachingLog.value) {
    if (coachingLog.value?.coaching_log_id < 1000) {
      return ('0000' + coachingLog.value?.coaching_log_id).slice(-4)
    } else {
      return coachingLog.value?.coaching_log_id
    }
  }
  return;
})

async function generateId() {
  if (!props.session) {
    await sessionStore().post(sessionForm.value).then((res: any) => {
      //assigning new session_id from generatedId
      coachingLogForm.value.session_id = res.session_id
    })
  } else {
    coachingLogForm.value.session_id = props.session.session_id
  }

  coachingLogForm.value.organization_id = authStore().currentOrganization?.organization_id
  coachingLogForm.value.leader_id = oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
  coachingLogForm.value.member_id = oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id

  // @ts-ignore
  coachingLogStore().post(coachingLogForm.value)
}

watch(
  () => props.session,
  () => {
    sessionForm.value.session_date = format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
    sessionForm.value.sessionable_id = props.oneOnOne.one_on_one_id

    coachingLogForm.value.reset()
  },
  { immediate: true }
)



</script>