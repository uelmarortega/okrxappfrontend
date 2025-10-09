<template>
  <div v-if="isAuthCanViewClientFeedback">
    <LoaderPlaceholder v-if="!isLoaded" />
    <div v-else>
      <ClientPocTsdFeedbackForm class="mb-3" v-if="winWinClientPoc" :winWinClientPoc="winWinClientPoc" :winWinReport="winWinReport" />
    </div>
  </div>
  <div v-else>
    <div class="p-3 dark:text-black-400">You are not authorized to view this page.</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, watch } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// enums
import Model from '@/enum/modules/Model';
import SessionStatus from '@/enum/modules/session/SessionStatus';

// composables
import usePermission from '@/composables/usePermission';

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc'
import { sessionStore } from '@/stores/session/session';
import { authStore } from '@/stores/auth'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import ClientPocTsdFeedbackForm from './components/ClientPocTsdFeedbackForm/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// states
const isLoaded = ref(false)

// computed
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.win_win_report_id === props.winWinReport.win_win_report_id))
const isAuthFacilitator = computed(() => props.winWinReport.facilitator_id == authStore().user_id || (authStore().user_id === props.winWinReport.facilitator_id && usePermission().isAdmin()))
const currentSession = computed(() => sessionStore().entries.find(i => i.sessionable_id == props.winWinReport.win_win_report_id && i.sessionable_type == Model.WinWinReport))

const isAuthCanViewClientFeedback = computed(() => {
  if (isAuthFacilitator.value) {
    return true
  }

  if (
    props.winWinReport.user_id == authStore().user_id && 
    (props.winWinReport.status === 'completed' || currentSession.value?.status === SessionStatus.InProgress || currentSession.value?.status === SessionStatus.Completed)
  ) {
    return true
  }

  return false
})

// methods
async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.winWinReport.tsd_feedback_id,
      is_auto_assign_client: 1,
      eager_loads: ['form.formFields.formResponses']
    },
    use_fetch_history: true
  })

  isLoaded.value = true
}

watch(
  () => props.winWinReport.win_win_report_id,
  () => {
    if (isAuthCanViewClientFeedback.value) {
      fetch()
    }
  },
  { immediate: true }
)
</script>
