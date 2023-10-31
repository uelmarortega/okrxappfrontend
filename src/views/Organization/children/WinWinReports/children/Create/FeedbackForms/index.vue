<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4">
      Please assign the following forms, to be completed before the
      <span class="underline">Review Date</span>
    </h6>
    <div class="space-y-4">
      <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div
          class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300"
        >
          <div class="flex items-center justify-between">
            Self Evaluation
            <div id="self_evaluation_member" v-if="selfEvaluationUser">
              <UserAvatar :size="32" :user="selfEvaluationUser" />
            </div>
            <Tooltip
              ref="tooltip"
              triggerElId="self_evaluation_member"
              placement="bottom"
              size="sm"
              class="w-fit whitespace-nowrap !px-1"
            >
              <span class="capitalize"> {{ selfEvaluationUser?.profile?.full_name }} </span>
            </Tooltip>
          </div>
        </div>
        <div class="px-4"><Fa :icon="['fal', 'eye']" size="lg" /></div>
      </div>

      <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div
          class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300"
        >
          <div class="flex items-center justify-between">
            <div>Team Feedback</div>
            <div>
              <UserList
                :user-list="teamFeedbackUsers"
                @remove="handleRemoveTeamMembers"
                @add-user="selectTeamFeedbackUsers?.show()"
              />
            </div>
          </div>
        </div>
        <div class="px-4"><Fa :icon="['fal', 'eye']" size="lg" /></div>
      </div>

      <div>
        <div class="flex items-center justify-between">
          <div class="text-gray-900">Client Feedback</div>
          <YesNoToggle v-model="form.add_client_poc" />
        </div>
        <div class="text-gray-700">
          The client will recieve a link of the feedback form once the team member completes his/her
          self evaluation form.
        </div>
      </div>

      <div class="space-y-5" v-if="form.add_client_poc">
        <div class="flex space-x-4">
          <RadioGroup
            v-model="form.client_poc_is_existing_user"
            :options="clientPocOptions"
            name="client_poc_options"
          />
        </div>
        <UserSearchSelect
          v-if="form.client_poc_is_existing_user"
          id="client_poc_user"
          @selected-item="form.client_poc_user_id = $event.user_id"
          @clearItem="form.client_poc_user_id = null"
          label="Team Member"
          useSlot
        >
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
              <label
                for="client_poc_first_name"
                class="text-[.875rem] text-gray-600 font-normal leading-normal"
              >
                First Name
              </label>
              <FormInput
                id="client_poc_first_name"
                name="add_client_poc_first_name"
                :form="form"
                field="client_poc_first_name"
              />
            </div>
            <div class="w-full">
              <label
                for="client_poc_last_name"
                class="text-[.875rem] text-gray-600 font-normal leading-normal"
              >
                Last Name
              </label>
              <FormInput
                id="client_poc_last_name"
                name="add_client_poc_end_name"
                :form="form"
                field="client_poc_last_name"
              />
            </div>
          </div>
          <div class="flex gap-x-6">
            <div class="w-full">
              <label
                for="client_poc_role"
                class="text-[.875rem] text-gray-600 font-normal leading-normal"
              >
                Role/Position Title
              </label>
              <FormInput
                id="client_poc_role"
                name="add_client_poc_role"
                :form="form"
                field="client_poc_role"
              />
            </div>
            <div class="w-full">
              <label
                for="client_poc_email"
                class="text-[.875rem] text-gray-600 font-normal leading-normal"
              >
                Email
              </label>
              <FormInput
                id="client_poc_email"
                name="add_client_poc_end_name"
                :form="form"
                field="client_poc_email"
              />
            </div>
          </div>
        </div>
      </div>
      <SelectParticipants
        ref="selectTeamFeedbackUsers"
        @exclude-user-ids="form.win_win_feedback_forms.map((ff: any) => ff.assignee)"
        @submit="handleAddTeamMembers"
      />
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
import UserList from '../General/components/UserList.vue'
import SelectParticipants from './components/SelectParticipants.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

//vue
import { computed, ref } from 'vue'

//types
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const selectTeamFeedbackUsers = ref<typeof SelectParticipants | null>(null)
const clientPocOptions = [
  { text: 'HBA User', value: true },
  { text: 'Guest User', value: false }
]

const selfEvaluationUser = computed(() => {
  let member = props.form.win_win_feedback_forms.find(
    (ff: { is_auto_assign_member: boolean }) => ff.is_auto_assign_member === true
  )

  if (props.form.win_win_feedback_forms.length && member != null) {
    return member.user
  } else {
    return null
  }
})

const teamFeedbackUsers = computed(() => {
  let feedback_users = props.form.win_win_feedback_forms.filter(
    (ff: { is_auto_assign_member: boolean }) => ff.is_auto_assign_member === false
  )

  if (feedback_users) {
    return feedback_users
  } else {
    return null
  }
})

function handleRemoveTeamMembers(user: User) {
  props.form.win_win_feedback_forms = props.form.win_win_feedback_forms.filter(
    (ff: { user: any }) => ff.user.user_id !== user.user_id
  )
}

function handleAddTeamMembers(users: User[]) {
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
</script>
