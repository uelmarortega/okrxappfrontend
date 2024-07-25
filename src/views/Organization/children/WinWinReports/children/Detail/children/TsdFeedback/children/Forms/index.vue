<template>
  <div>
    <LoaderPlaceholder v-if="!isLoaded" />
    <div v-else>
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

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import TsdFeedbackForm from './components/TsdFeedbackForm/index.vue'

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
    (entry) => entry.tsd_feedback_id === props.winWinReport.tsd_feedback_id && !entry.is_auto_assign_client
  )
)

// methods
async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.winWinReport.tsd_feedback_id,
      not_auto_assign_client: true,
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
