<template>
  <div>
    <div v-if="form.busy" class="flex"><Spinner color="purple" class="mr-3 dark:text-black-400" /> Adding...</div>
    <button v-else @click="add" class="hover:bg-gray-200 px-3 py-1 flex items-center rounded dark:bg-black-600 dark:text-white">
      <div class="mr-2">
        <Fa :icon="['fal', 'plus']" />
      </div>
      <div>Add Assignee</div>
    </button>

    <MultipleUserSelectorModal
      :exclude-user-ids="tsdFeedbackFormUsers.map((i) => i.user_id)"
      @submit="handleSubmit"
      ref="multipleUserSelectorModal"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import type { User } from '@/types/User/User'
import type { TsdFeedbackFormUser } from '@/types/TsdFeedback/TsdFeedbackFormUser'

// stores
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user'

// common components
import MultipleUserSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
  tsdFeedbackFormUsers: {
    type: Object as PropType<TsdFeedbackFormUser[]>,
    required: true
  }
})

// states
const multipleUserSelectorModal = ref<typeof MultipleUserSelectorModal>()
const form = ref<Form>(
  new Form({
    items: [],
    tsd_feedback_form_id: null
  })
)

// methods
function add() {
  if (multipleUserSelectorModal.value) {
    multipleUserSelectorModal.value.show()
  }
}
function handleSubmit(users: User[]) {
  form.value.items = users.map((user) => ({ user_id: user.user_id }))
  form.value.tsd_feedback_form_id = props.tsdFeedbackForm.tsd_feedback_form_id

  // store selected users and store
  tsdFeedbackFormUserStore().bulkStore(form.value)
}
</script>
