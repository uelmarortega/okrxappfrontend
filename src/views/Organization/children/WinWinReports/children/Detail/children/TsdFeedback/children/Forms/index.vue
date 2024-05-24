<template>
  <div>
    <LoaderPlaceholder v-if="!isLoaded" />
    <div v-else>
      <ClientPocTsdFeedbackForm class="mb-3" v-if="winWinClientPoc" :winWinClientPoc="winWinClientPoc" :winWinReport="winWinReport" />
      <TsdFeedbackForm
        class="mb-3"
        :tsd-feedback-form="tsd_feedback_form"
        :winWinReport="winWinReport"
        v-for="tsd_feedback_form in tsdFeedbackForms"
        :key="tsd_feedback_form.tsd_feedback_form_id"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, watch } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import TsdFeedbackForm from './components/TsdFeedbackForm/index.vue'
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
const tsdFeedbackForms = computed(() =>
  tsdFeedbackFormStore().entries.filter(
    (entry) => entry.tsd_feedback_id === props.winWinReport.tsd_feedback_id
  )
)
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.win_win_report_id === props.winWinReport.win_win_report_id))

// methods
async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.winWinReport.tsd_feedback_id,
      eager_loads: ['form.formFields.formResponses', 'tsdFeedbackFormUsers.user.profile']
    },
    use_fetch_history: true
  })

  isLoaded.value = true
}

watch(
  () => props.winWinReport.win_win_report_id,
  () => {
    fetch()
  },
  { immediate: true }
)
</script>
