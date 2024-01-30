<template>
  <div class="h-full relative">
    <PerfectScrollbar class="!absolute p-4 w-full h-full">
      <div v-if="winWinReport && isLoaded && isAllowed" class="max-w-[1140px] mx-auto pb-6">
        <div class="text-lg font-semibold py-3">
          {{ winWinReport.name }}
        </div>
        <WinWinReportDetails class="mb-3" :win-win-report="winWinReport" />

        <div class="py-4 text-gray-600 font-semibold">Feedback Form</div>

        <TsdFeedbackForms v-if="tsdFeedbackForm" :winWinReport="winWinReport" :tsdFeedbackForm="tsdFeedbackForm" />
      </div>
      <UnableToAccessPage v-else-if="isLoaded && !isAllowed"/>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, computed, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'
import { authStore } from '@/stores/auth'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import WinWinReportDetails from './components/WinWinReportDetails/index.vue'
import TsdFeedbackForms from './components/TsdFeedbackForms/index.vue'

const route = useRoute()

// states
const isLoaded = ref(false)

// computed
const winWinReport = computed(() =>
  winWinReportStore().entries.find(
    (i) => i.win_win_report_id == parseInt(route.params.win_win_report_id.toString())
  )
)
const tsdFeedbackForm = computed(() =>
  tsdFeedbackFormStore().entries.find(
    (i) => i.tsd_feedback_form_id == parseInt(route.params.tsd_feedback_form_id.toString())
  )
)
const isAllowed = computed(() =>
  tsdFeedbackFormUserStore().entries.find(
    (i) =>
      i.user_id == authStore().user?.user_id &&
      i.tsd_feedback_form_id === tsdFeedbackForm.value?.tsd_feedback_form_id
  ) != null
)

// methods
function fetchWinWinReport() {
  return winWinReportStore().find(route.params.win_win_report_id.toString(), {
    eager_loads: [
      'user.profile',
      'user.loveLanguage',
      'user.birdProfile',
      'facilitator.profile',
      'schedule',
      'tsdFeedback.tsdFeedbackForms.tsdFeedbackFormUsers.user.profile'
    ]
  })
}
function fetchTsdFeedbackForm() {
  let eager_loads = ['form.formFields.authFormResponse']

  if (winWinReport.value?.facilitator_id == authStore().user?.user_id) {
    eager_loads = ['form.formFields.formResponses']
  }

  return tsdFeedbackFormStore().find(route.params.tsd_feedback_form_id.toString(), {
    eager_loads
  })
}

onMounted(async () => {
  await fetchWinWinReport()
  await fetchTsdFeedbackForm()
  isLoaded.value = true
})
</script>
