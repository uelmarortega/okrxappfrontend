<template>
  <div class="h-full relative">
    <PerfectScrollbar class="!absolute p-4 w-full h-full">
      <div v-if="winWinReport && isLoaded && isAllowed" class="max-w-[1140px] mx-auto pb-6">
        <div class="text-lg font-semibold py-3 dark:text-white">
          {{ winWinReport.name }}
        </div>
        <WinWinReportDetails class="mb-3" :win-win-report="winWinReport" />

        <div class="flex justify-center gap-3 mb-5 mt-5">
          <Button activeClass="!bg-gray-200 dark:!bg-primary dark:text-white" :to="{ name: 'tsd_feedback_form.forms' }"
            variant="light" class="rounded-full dark:!bg-black-600 dark:border-gray-600 dark:text-white">
            Feedback Form
          </Button>
          <Button activeClass="!bg-gray-200 dark:!bg-primary dark:text-white" :to="{ name: 'tsd_feedback_form.value_ratings' }" variant="light"
            class="rounded-full dark:!bg-black-600 dark:border-gray-600 dark:text-white">
            Company Values Rating
          </Button>
        </div>

        <router-view v-if="tsdFeedbackForm && tsdFeedback" :winWinReport="winWinReport" :tsdFeedbackForm="tsdFeedbackForm" :tsdFeedback="tsdFeedback" />
      </div>
      <UnableToAccessPage v-else-if="isLoaded && !isAllowed" />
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
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import WinWinReportDetails from './components/WinWinReportDetails/index.vue'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const route = useRoute()

// states
const isLoaded = ref(false)

// computed
const winWinReport = computed(() =>
  winWinReportStore().entries.find(
    (i) => i.win_win_report_id == parseInt(route.params.win_win_report_id.toString())
  )
)
const tsdFeedback = computed(() => tsdFeedbackStore().entries.find(i => i.tsd_feedback_id === winWinReport.value?.tsd_feedback_id))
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
      'tsdFeedback.tsdFeedbackForms.tsdFeedbackFormUsers.user.profile',
      'tsdFeedback.tsdFeedbackForms.form.formFields.formResponses',
      "coreValueRatings.rater",
      'organization.coreValues',
      'winWinClientPoc.user.profile',
      'winWinReportClient.organization.coreValues'
    ]
  })
}

onMounted(async () => {
  await fetchWinWinReport()
  isLoaded.value = true
})
</script>
