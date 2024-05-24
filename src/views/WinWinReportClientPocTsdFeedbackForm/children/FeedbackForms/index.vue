<template>
  <div>
    <div v-if="isAuthReviewer">
      <!-- iterate through the tsdForms -->
      <div v-for="tsd_feedback_form in tsdFeedbackForms" :key="tsd_feedback_form.tsd_feedback_form_id">
        <!-- iterate through the tsdFeedbackFormUsers -->
        <VTsdFeedbackForm readonly class="mb-3" :tsdFeedbackForm="tsd_feedback_form"
          :userId="tsd_feedback_form_user.user_id"
          v-for="tsd_feedback_form_user in getOtherTsdFeedbackFormUsers(tsd_feedback_form.tsd_feedback_form_id)"
          :key="tsd_feedback_form_user.tsd_feedback_form_user_id" />
      </div>
    </div>

    <VTsdFeedbackForm ref="authFeedbackForm" :tsdFeedbackForm="tsdFeedbackForm"
      :userId="authStore().user?.user_id || 0" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// stores
import { authStore } from '@/stores/auth'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'

// relative components
import VTsdFeedbackForm from './components/TsdFeedbackForm/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  },
})

// refs
const authFeedbackForm = ref<InstanceType<typeof VTsdFeedbackForm>>()

// computed
const isAuthReviewer = computed(
  () => props.winWinReport.facilitator_id === authStore().user?.user_id
)
const tsdFeedbackForms = computed(() => tsdFeedbackFormStore().entries.filter(i => i.tsd_feedback_id === props.tsdFeedback.tsd_feedback_id))

// functions
function getOtherTsdFeedbackFormUsers(tsd_feedback_form_id: number) {
  return tsdFeedbackFormUserStore().entries.filter(
    (i) => {
      const match = i.user_id != authStore().user?.user_id && i.tsd_feedback_form_id === tsd_feedback_form_id

      if (props.winWinReport.facilitator_id != authStore().user?.user_id) {
        return false
      }

      return match
    }
  )
}

onBeforeRouteLeave(async (to, from, next) => {
  if (authFeedbackForm.value?.checkIfUnsaved()) {
    var result = await confirm("There are unsaved changes, do you wish to discard them?")

    if (result) {
      next()
    } else {
      return false
    }
  }
  next()
})
onMounted(() => {
  window.addEventListener('beforeunload', (event) => {
    if (authFeedbackForm.value?.checkIfUnsaved()) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
})
</script>
