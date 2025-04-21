<template>
  <div class="">
    <h6 class="font-normal text-gray-900 dark:text-white">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4 dark:text-black-400">
      Please assign the following forms, to be completed before the
      <span class="underline">Review Date</span>
    </h6>
    <div class="space-y-4">
      <FeedbackForm v-for="tsd_feedback_form in teamTsdFeedbackForms" :key="tsd_feedback_form.tsd_feedback_form_id"
        :tsd-feedback-form="tsd_feedback_form" />

      <!-- <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300">
          <div class="flex items-center justify-between">
            Self Evaluation
            <div id="self_evaluation_member" v-if="selfEvaluationUser"
              v-tippy="{ content: selfEvaluationUser?.profile?.full_name, placement: 'top' }">
              <UserAvatar :size="32" :user="selfEvaluationUser" />
            </div>
          </div>
        </div>
        <div class="px-4">
          <Fa :icon="['fal', 'eye']" size="lg" />
        </div>
      </div>

      <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div class="text-gray-700 px-3 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300">
          <div class="flex items-center justify-between">
            <div>Team Feedback</div>
            <div>
              <UserList :user-list="teamFeedbackUsers" @remove="handleRemoveTeamMembers"
                @add-user="selectTeamFeedbackUsers?.show()" />
            </div>
          </div>
        </div>
        <div class="px-4">
          <Fa :icon="['fal', 'eye']" size="lg" />
        </div>
      </div> -->

      <div v-if="clientFeedbackForm">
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
            <RadioGroup v-model="form.client_poc_is_existing_user" :options="clientPocOptions"
              name="client_poc_options" />
          </div>
          <SearchSelect v-if="form.client_poc_is_existing_user" ref="clientPocUser" id="client_poc_user"
            label="Team Member" @selectedItem="form.client_poc_user_id = $event.user_id"
            @clearItem="form.client_poc_user_id = null" :form="form" field="client_poc_user_id"
            :additionQuery="userSelectQuery" />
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

      <SelectParticipants ref="selectTeamFeedbackUsers"
        @exclude-user-ids="form.win_win_feedback_forms.map((ff: any) => ff.assignee)" @submit="handleAddTeamMembers" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

//types
import type { User } from '@/types/User/User'

// stores
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

// relative components
import SelectParticipants from './components/SelectParticipants.vue'
import FeedbackForm from './components/FeedbackForm/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientPocUser = ref<typeof SearchSelect | null>(null)
const selectTeamFeedbackUsers = ref<typeof SelectParticipants | null>(null)
const clientPocOptions = [
  { text: 'OKRx.app User', value: true },
  { text: 'Guest User', value: false }
]

const route = useRoute()

// computed
const winWinReport = computed(() => winWinReportStore().entries.find(i => i.win_win_report_id === Number(route.params.win_win_report_id)))
const tsdFeedbackForms = computed(() => tsdFeedbackFormStore().entries.filter(i => i.tsd_feedback_id === winWinReport.value?.tsd_feedback_id))
const teamTsdFeedbackForms = computed(() => tsdFeedbackForms.value.filter(i => !i.is_auto_assign_client))
const tsdFeedback = computed(() => tsdFeedbackStore().entries.find(i => i.tsd_feedback_id === winWinReport.value?.tsd_feedback_id))
const tsdFeedbackTemplate = computed(() => tsdFeedbackStore().entries.find(i => i.tsd_feedback_id ===  tsdFeedback.value?.origin_id) || tsdFeedbackStore().entries.find(i => i.is_template))
const clientFeedbackForm = computed(() => tsdFeedbackForms.value.find(i => i.is_auto_assign_client) || tsdFeedbackFormStore().entries.find(i => i.tsd_feedback_id === tsdFeedbackTemplate.value?.tsd_feedback_id && i.is_auto_assign_client))
const userSelectQuery = computed(() => {
  return {
    include_with_client_id: props.form.client_id
  }
})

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
function fetchTemplate() {
  tsdFeedbackStore().get({
    params: {
      status: 'published',
      is_template: 1,
      eager_loads: ['tsdFeedbackForms']
    },
    use_fetch_history: true
  })
}

onMounted(() => {
  fetchTemplate()
  if (props.form.client_poc_user) {
    clientPocUser.value?.defaultSelected(props.form.client_poc_user)
  }
})
</script>
