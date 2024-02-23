<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4">
      Please assign the following forms, to be completed before the
      <span class="underline">Review Date</span>
    </h6>
    <div class="space-y-4">
      <div v-if="form.templates.length" class="space-y-4">
        <FeedbackForms 
          v-for="tsdFeedbackForm in tsdFeedbackForms" 
          :key="tsdFeedbackForm.tsd_feedback_form_id"
          :tsdFeedBackForms="tsdFeedbackForm" 
          :winWinFeedbackUsers="form.win_win_feedback_forms"
          @addFeedbackUsers="handleAddTeamFeedbackUser" 
          @removeFeedbackUser="handleRemoveTeamFeedbackUser" 
        />
      </div>

      <div>
        <div class="flex items-center justify-between">
          <div class="text-gray-900">Client Feedback</div>
          <YesNoToggle v-model="form.add_client_poc" />
        </div>
        <div class="text-gray-700">
          The client will receive a link of the feedback form once the team member completes his/her
          self evaluation form.
        </div>
      </div>

      <div class="space-y-5" v-if="form.add_client_poc">
        <div class="flex space-x-4">
          <RadioGroup v-model="form.client_poc_is_existing_user" :options="clientPocOptions" name="client_poc_options" />
        </div>
        <UserSearchSelect v-if="form.client_poc_is_existing_user" id="client_poc_user"
          @selected-item="form.client_poc_user_id = $event.user_id" @clearItem="form.client_poc_user_id = null"
          label="Team Member" useSlot>
          <template v-slot:default="item">
            <div class="mr-1">
              <UserAvatar class="rounded-full" :size="32" :user="item" />
            </div>
            <div class="cursor-pointer pl-0">
              {{ item.profile.full_name }}
            </div>
          </template>
        </UserSearchSelect>
        <div class="flex flex-col gap-y-4" v-if="!form.client_poc_is_existing_user">
          <div class="flex gap-x-6">
            <div class="w-full">
              <label for="client_poc_first_name" class="text-[.875rem] text-gray-600 font-normal leading-normal">
                First Name
              </label>
              <FormInput id="client_poc_first_name" name="add_client_poc_first_name" :form="form"
                field="client_poc_first_name" />
            </div>
            <div class="w-full">
              <label for="client_poc_last_name" class="text-[.875rem] text-gray-600 font-normal leading-normal">
                Last Name
              </label>
              <FormInput id="client_poc_last_name" name="add_client_poc_end_name" :form="form"
                field="client_poc_last_name" />
            </div>
          </div>
          <div class="flex gap-x-6">
            <div class="w-full">
              <label for="client_poc_role" class="text-[.875rem] text-gray-600 font-normal leading-normal">
                Role/Position Title
              </label>
              <FormInput id="client_poc_role" name="add_client_poc_role" :form="form" field="client_poc_role" />
            </div>
            <div class="w-full">
              <label for="client_poc_email" class="text-[.875rem] text-gray-600 font-normal leading-normal">
                Email
              </label>
              <FormInput id="client_poc_email" name="add_client_poc_end_name" :form="form" field="client_poc_email" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import FeedbackForms from './components/FeedbackForms.vue'

//types
import type { User } from '@/types/User/User'

//utils
import { ref, onMounted } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const tsdFeedbackForms = ref()
const clientPocOptions = [
  { text: 'HBA User', value: true },
  { text: 'Guest User', value: false }
]

function handleRemoveTeamFeedbackUser(user: User) {
  props.form.win_win_feedback_forms = props.form.win_win_feedback_forms.filter(
    (ff: { user: any }) => ff.user.user_id !== user.user_id
  )
}

function handleAddTeamFeedbackUser(users: User[]) {
  users.map((user) => {
    props.form.win_win_feedback_forms.push({
      assignee: user.user_id,
      is_auto_assign_facilitator: true,
      is_auto_assign_member: false,
      is_enabled: true,
      user: user
    })
  })
}

onMounted(() => {
  tsdFeedbackForms.value = props.form.templates.find((template: { tsd_feedback_id: number }) => template.tsd_feedback_id.toString() === props.form.tsd_feedback_id)?.tsd_feedback_forms
})
</script>
