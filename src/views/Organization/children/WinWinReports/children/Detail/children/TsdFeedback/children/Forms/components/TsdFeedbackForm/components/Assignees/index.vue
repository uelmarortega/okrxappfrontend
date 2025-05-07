<template>
  <div class="p-3">
    <div class="bg-white p-3 rounded hover:shadow dark:bg-black-800/50">
      <div class="flex items-center mb-3">
        <div class="font-semibold text-gray-600 dark:text-black-400">Manage Assignees</div>
        <div class="ml-3">
          <Create :tsdFeedbackFormUsers="tsdFeedbackFormUsers" :tsdFeedbackForm="tsdFeedbackForm" />
        </div>
      </div>
      <div class="flex">
        <Assignee
          class="mx-[-2px]"
          :tsd-feedback-form-user="tsd_feedback_form_user"
          v-for="tsd_feedback_form_user in tsdFeedbackFormUsers"
          :key="tsd_feedback_form_user.tsd_feedback_form_user_id"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

// stores
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'

// relative components
import Assignee from './components/Assignee.vue'
import Create from './components/Create.vue'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

// computed
const tsdFeedbackFormUsers = computed(() =>
  tsdFeedbackFormUserStore().entries.filter(
    (i) => i.tsd_feedback_form_id === props.tsdFeedbackForm.tsd_feedback_form_id
  )
)
</script>
