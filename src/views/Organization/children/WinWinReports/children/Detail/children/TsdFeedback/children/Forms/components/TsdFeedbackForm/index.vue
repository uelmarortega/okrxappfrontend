<template>
  <div v-if="form" class="bg-gray-100 rounded">
    <div class="p-3 flex">
      <div class="mr-3">
        <Fa :icon="['fad', 'messages']" />
      </div>
      <div>
        {{ form.title }}
      </div>
      <div class="ml-5" v-if="!tsdFeedbackForm.is_auto_assign_member">
        <button
          :class="isShowAssignees ? 'bg-gray-300' : ''"
          class="px-1 rounded"
          @click="isShowAssignees = !isShowAssignees"
        >
          <Fa :icon="['fas', 'users']" />
        </button>
      </div>
    </div>
    <Assignees v-if="isShowAssignees" :tsdFeedbackForm="tsdFeedbackForm" />
    <div class="p-3">
      <TsdFeedbackFormUser
        class="mb-3"
        v-for="tsd_feedback_form_user in tsdFeedbackFormUsers"
        :key="tsd_feedback_form_user.tsd_feedback_form_user_id"
        :form="form"
        :userId="tsd_feedback_form_user.user_id"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

// stores
import { formStore } from '@/stores/form/form'
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'

// relative components
import TsdFeedbackFormUser from './components/TsdFeedbackFormUser/index.vue'
import Assignees from './components/Assignees/index.vue'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

// states
const isShowAssignees = ref(false)

// computed
const form = computed(() =>
  formStore().entries.find((i) => i.form_id === props.tsdFeedbackForm.form_id)
)
const tsdFeedbackFormUsers = computed(() =>
  tsdFeedbackFormUserStore().entries.filter(
    (i) => i.tsd_feedback_form_id === props.tsdFeedbackForm.tsd_feedback_form_id
  )
)
</script>
