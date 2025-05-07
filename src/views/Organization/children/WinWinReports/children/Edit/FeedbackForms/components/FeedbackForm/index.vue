<template>
  <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md dark:border-gray-600">
    <div class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300 dark:border-r-gray-600">
      <div class="flex items-center justify-between dark:text-black-400">
        {{ form?.title }}
        <!-- <div id="self_evaluation_member" v-if="selfEvaluationUser"
          v-tippy="{ content: selfEvaluationUser?.profile?.full_name, placement: 'top' }">
          <UserAvatar :size="32" :user="selfEvaluationUser" />
        </div> -->
        <UserAvatarList :users="users" confirmRemove @remove="handleRemoveAssignee" :readonly="tsdFeedbackForm.is_auto_assign_member"
                @add-user="selectAssignees?.show()" />
      </div>
    </div>
    <div class="px-4">
      <Fa :icon="['fal', 'eye']" size="lg" class="dark:text-black-400" />
    </div>

    <SelectAssignees ref="selectAssignees"
        :exclude-user-ids="users.map(i => i.user_id)" @submit="handleAssignees" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// custom types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm';
import { formStore } from '@/stores/form/form';
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user';

// stores
import { userStore } from '@/stores/user';

// common components
import UserAvatarList from '@/components/atomic-design/molecules/User/UserAvatarList.vue';

// relative components
import SelectAssignees from './components/SelectAssignees.vue'
import type { User } from '@/types/User/User';

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  },
})

// state
const selectAssignees = ref<InstanceType<typeof SelectAssignees>>()
  const assigneeForm = ref<Form>(
  new Form({
    items: [],
    tsd_feedback_form_id: null
  })
)

// computed
const form = computed(() => formStore().entries.find(i => i.form_id === props.tsdFeedbackForm.form_id))
const tsdFeedbackFormUsers = computed(() => tsdFeedbackFormUserStore().entries.filter(i => i.tsd_feedback_form_id === props.tsdFeedbackForm.tsd_feedback_form_id))
const users = computed(() => userStore().entries.filter(i => tsdFeedbackFormUsers.value.find(j => j.user_id === i.user_id)))

// functions
function handleRemoveAssignee(user: User) {
  tsdFeedbackFormUserStore().delete(tsdFeedbackFormUsers.value.find(i => i.user_id === user.user_id)?.tsd_feedback_form_user_id || 0, {}, null, true)
}
function handleAssignees(users: User[]) {
  assigneeForm.value.items = users.map((user) => ({ user_id: user.user_id }))
  assigneeForm.value.tsd_feedback_form_id = props.tsdFeedbackForm.tsd_feedback_form_id

  // store selected users and store
  tsdFeedbackFormUserStore().bulkStore(assigneeForm.value)
}
</script>