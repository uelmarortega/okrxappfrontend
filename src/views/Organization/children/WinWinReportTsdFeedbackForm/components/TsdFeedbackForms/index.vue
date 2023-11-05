<template>
  <div>
    <div v-if="isAuthReviewer || true">
      <!-- iterate through the tsdFeedbackFormUsers -->
      <VTsdFeedbackForm
        readonly
        class="mb-3"
        :tsdFeedbackForm="tsdFeedbackForm"
        :userId="tsd_feedback_form_user.user_id"
        v-for="tsd_feedback_form_user in otherTsdFeedbackFormUsers"
        :key="tsd_feedback_form_user.tsd_feedback_form_user_id"
      />
    </div>

    <VTsdFeedbackForm :tsdFeedbackForm="tsdFeedbackForm" :userId="authStore().user?.user_id || 0" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

// stores
import { authStore } from '@/stores/auth'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'

// relative components
import VTsdFeedbackForm from './components/TsdFeedbackForm/index.vue'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

// computed
const isAuthReviewer = computed(
  () => props.winWinReport.facilitator_id === authStore().user?.user_id
)
const otherTsdFeedbackFormUsers = computed(() =>
  tsdFeedbackFormUserStore().entries.filter(
    (i) =>
      i.user_id != authStore().user?.user_id &&
      i.tsd_feedback_form_id === props.tsdFeedbackForm.tsd_feedback_form_id
  )
)
</script>
