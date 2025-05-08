<template>
  <div class="">
    <h6 class="font-normal text-gray-900 dark:text-white">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4 dark:text-black-400">
      Please assign the following forms, to be completed before the
      <span class="underline">Review Date</span>
    </h6>
    <div class="space-y-4">
      <div v-if="form.templates.length" class="space-y-4">
        <FeedbackForm v-for="tsdFeedbackForm in teamTsdFeedbackForms" :key="tsdFeedbackForm.tsd_feedback_form_id"
          :tsdFeedBackForm="tsdFeedbackForm" :tsdFeedbackUsers="form.tsd_feedback_forms"
          @addFeedbackUsers="handleAddTeamFeedbackUser" @removeFeedbackUser="handleRemoveTeamFeedbackUser" />
      </div>

      <div v-if="clientTsdFeedbackForm">
        <div>
          <div class="flex items-center justify-between">
            <div class="text-gray-900 dark:text-white">Client Feedback</div>
            <YesNoToggle v-model="form.add_client_poc" />
          </div>
          <div class="text-gray-700 dark:text-black-400">
            The client will receive a link of the feedback form once the team member completes his/her
            self evaluation form.
          </div>
        </div>

        <div class="space-y-5" v-if="form.add_client_poc">
          <div class="flex space-x-4">
            <RadioGroup v-model="form.client_poc_is_existing_user" :options="clientPocOptions" name="client_poc_options" />
          </div>
          <SearchSelect v-if="form.client_poc_is_existing_user" id="client_poc_user"
            :additionQuery="winWinClientPocQuery"
            :form="form" field="client_poc_user_id"
            @selected-item="form.client_poc_user_id = $event.user_id" @clearItem="form.client_poc_user_id = null"
            label="Team Member" useSlot>
            <template v-slot:default="item">
              <div class="mr-1">
                <UserAvatar class="rounded-full" :size="32" :user="item" />
              </div>
              <div class="cursor-pointer pl-0 dark:text-white">
                {{ item.profile.full_name }}
              </div>
            </template>
          </SearchSelect>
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
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import FeedbackForm from './components/FeedbackForm.vue'

//types
import type { User } from '@/types/User/User'

//utils
import { computed } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientPocOptions = [
  { text: 'OKRx.app User', value: true },
  { text: 'Guest User', value: false }
]

const winWinClientPocQuery = computed(() => {
  let query: any = {}
  if (props.form.client_id) {
    query.include_with_client_id = props.form.client_id
  }

  return query
})
const tsdFeedbackForms = computed(() => {
  return props.form.templates.find((template: { tsd_feedback_id: number }) => template.tsd_feedback_id.toString() == props.form.tsd_feedback_id)?.tsd_feedback_forms
})
const teamTsdFeedbackForms = computed(() => tsdFeedbackForms.value.filter((i: any) => !i.is_auto_assign_client))
const clientTsdFeedbackForm = computed(() => tsdFeedbackForms.value?.find((i: any) => i.is_auto_assign_client))

function handleRemoveTeamFeedbackUser(feedback_user: { tsd_feedback_form_id: number, user: User }) {
  const feedback_form = props.form.tsd_feedback_forms.find((ff: { tsd_feedback_form_id: number }) => ff.tsd_feedback_form_id === feedback_user.tsd_feedback_form_id)
  if (feedback_form) {
    feedback_form.users = feedback_form.users.filter((ff: { user: { user_id: number } }) => ff.user.user_id !== feedback_user.user.user_id)
  }
}

function handleAddTeamFeedbackUser(feedback_users: { tsd_feedback_form_id: number, users: User[] }) {
  const feedback_form = props.form.tsd_feedback_forms.find((ff: { tsd_feedback_form_id: number }) => ff.tsd_feedback_form_id === feedback_users.tsd_feedback_form_id)

  if (feedback_form) {
    for (const user of feedback_users.users) {
      const alreadyAdded = feedback_form.assignee.find((assignee: number) => assignee === user.user_id)

      if (alreadyAdded) {
        continue
      }

      feedback_form.assignee.push(user.user_id)
      feedback_form.users.push({ user: user })
    }
  } else {
    props.form.tsd_feedback_forms.push({
      tsd_feedback_form_id: feedback_users.tsd_feedback_form_id,
      assignee: feedback_users.users.map((user) => user.user_id),
      is_auto_assign_facilitator: true,
      is_auto_assign_member: false,
      is_enabled: true,
      users: feedback_users.users.map(user => {
        return { user: user }
      })
    })
  }
}
</script>
