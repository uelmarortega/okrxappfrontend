<template>
  <div>
    <VTsdFeedbackForm v-if="teamMemberSelfEvaluationForm" readonly class="mb-3" :tsdFeedbackForm="teamMemberSelfEvaluationForm"
      :userId="winWinReport.user_id" />

    <VTsdFeedbackForm ref="authFeedbackForm" :tsdFeedbackForm="tsdFeedbackForm" :winWinClientPoc="winWinClientPoc"
      title="Client Feedback"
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
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc'

// stores
import { authStore } from '@/stores/auth'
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
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
    required: true
  },
})

// refs
const authFeedbackForm = ref<InstanceType<typeof VTsdFeedbackForm>>()

// computed
const tsdFeedbackForms = computed(() => tsdFeedbackFormStore().entries.filter(i => i.tsd_feedback_id === props.tsdFeedback.tsd_feedback_id))
const teamMemberSelfEvaluationForm = computed(() => tsdFeedbackForms.value.find(i => i.is_auto_assign_member))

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
