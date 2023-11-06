<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900">WIN:WIN Type</h6>
    <div class="space-y-4">
      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select from template
        </label>
        <Select v-model="form.tsd_feedback_id" :options="template_options" />
      </div>

      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select type of review
        </label>
        <Select v-model="form.review_type" :options="review_options" />
      </div>

      <div class="space-y-1">
        <label for="client" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Client
        </label>
        <ClientSearchSelect id="client" @selected-item="handleSelectClient" @clearItem="handleRemoveClient" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
      </div>

      <h1 class="text-gray-900 text-[.875rem] leading-normal">Report Overview</h1>
      <div class="flex items-center space-x-2">
        <div class="space-y-1 w-full">
          <label for="employee_name" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Employee Name
          </label>
          <UserSearchSelect id="employee_name" @selected-item="handleSelectEmployee" @clearItem="handleRemoveEmployee"
            :selected-user-ids="selectedUserIds" label="Team Member" useSlot>
            <template v-slot:default="item">
              <div class="mr-1">
                <UserAvatar class="rounded-full" :size="32" :user="item" />
              </div>
              <div class="cursor-pointer pl-0">
                {{ item.profile.full_name }}
              </div>
            </template>
          </UserSearchSelect>
        </div>

        <div class="space-y-1 w-full">
          <label for="reviewer" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Reviewer/Facilitator
          </label>
          <UserSearchSelect id="reviewer" @selected-item="handleSelectReviewer" @clearItem="handleRemoveReviewer"
            :selected-user-ids="selectedUserIds" label="Reviewer/Facilitator" useSlot>
            <template v-slot:default="item">
              <div class="mr-1">
                <UserAvatar class="rounded-full" :size="32" :user="item" />
              </div>
              <div class="cursor-pointer pl-0">
                {{ item.profile.full_name }}
              </div>
            </template>
          </UserSearchSelect>
        </div>
      </div>

      <div class="space-y-1 w-1/2">
        <label for="role" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Role/Position
        </label>
        <FormInput id="role" :form="form" field="role" />
      </div>

      <div class="flex space-x-2">
        <div class="space-y-1 w-1/2">
          <label for="employee_start_date" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Employee Start Date
          </label>
          <DatePicker
            id="employee_start_date"
            :form="form"
            field="employee_start_date"
            :expanded="false"
          />
        </div>
        <div class="space-y-1">
          <label for="period_covered" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Period Covered <span class="text-sm text-gray-500">(for this report)</span>
          </label>
          <div class="flex gap-x-2">
            <DatePicker id="period_start_date" :form="form" field="period_start_date" format="iii, MMM d, yyyy"
              :expanded="false" />
            <Fa :icon="['fal', 'arrow-right']" class="self-center" />
            <DatePicker id="period_end_date" :form="form" field="period_end_date" format="iii, MMM d, yyyy"
              :expanded="false" />
          </div>
        </div>
      </div>

      <div class="space-y-1">
        <label for="name" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Custom Title
        </label>
        <FormInput id="name" :form="form" field="name" />
      </div>
      <div class="space-y-3">
        <label for="observers" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Observers
        </label>
        <UserList :user-list="selectedObservers" @remove="handleRemoveObserver"
          @add-user="multipleUserSelectorModal?.show" />
        <Tooltip ref="tooltip" placement="right" triggerElId="add_observer" size="sm" class="w-[105px]">
          <span class="capitalize">Add Observer</span>
        </Tooltip>
      </div>
    </div>
    <MultipleSelectorModal ref="multipleUserSelectorModal" label="Select Observers" :exclude-user-ids="selectedUserIds"
      @submit="handleSelectedObserver" />
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'
import UserList from './components/UserList.vue'
import MultipleSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

//vue
import { computed, nextTick, ref, watch, onMounted } from 'vue'

//types
import type { User } from '@/types/User/User'

//store
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientName = ref('')
const employeeFullName = ref('')
const selectedUserIds = ref<Array<Number>>([])

const selectObserver = ref<InstanceType<typeof UserSearchSelect> | null>(null)
const multipleUserSelectorModal = ref<typeof MultipleSelectorModal | null>(null)
const selectedObservers = ref<{ user: User }[]>([])

const template_options = ref<{ label: string, value: string }[]>([])
const review_options = [
  { label: 'Select Review Type', value: null },
  { label: 'No Cadence/Out-of-Period Review', value: 'No Cadence/Out-of-Period Review' },
  { label: '30 Days Performance Review', value: '30 Days Performance Review' },
  { label: '90 Days Performance Review', value: '90 Days Performance Review' },
  { label: '5th Month Performance Review', value: '5th Month Performance Review' },
  { label: 'Quarterly Review', value: 'Quarterly Review' },
  { label: 'Annual Performance Review', value: 'Annual Performance Review' }
]

onMounted(() => {
  fetchTemplates()
})

const customTitle = computed(() => {
  if (
    props.form.period_start_date &&
    props.form.period_end_date &&
    clientName.value &&
    employeeFullName.value
  ) {
    return `WIN:WIN ${props.form.period_start_date} to ${props.form.period_end_date} ${clientName.value} for ${employeeFullName.value} - ${props.form.role}`
  }

  return ''
})

function handleSelectClient(client: any) {
  props.form.client_id = client.organization_id
  clientName.value = client.name
}

function handleRemoveClient() {
  props.form.client_id = null
  clientName.value = ''
}

function handleSelectEmployee(user: User) {
  props.form.user_id = user.user_id
  employeeFullName.value = user.profile?.full_name!
  selectedUserIds.value.push(user.user_id)

  props.form.win_win_feedback_forms.push({
    assignee: user.user_id,
    is_auto_assign_facilitator: false,
    is_auto_assign_member: true,
    is_enabled: true,
    user: user
  })
}

function handleRemoveEmployee() {
  props.form.user_id = null
  employeeFullName.value = ''

  props.form.win_win_feedback_forms = props.form.win_win_feedback_forms.filter(
    (ff: { is_auto_assign_member: boolean }) => ff.is_auto_assign_member !== true
  )
}

function handleSelectReviewer(user: User) {
  props.form.facilitator_id = user.user_id
  selectedUserIds.value.push(user.user_id)

  props.form.win_win_feedback_forms.push({
    assignee: user.user_id,
    is_auto_assign_facilitator: true,
    is_auto_assign_member: false,
    is_enabled: true,
    user: user
  })
}

function handleRemoveReviewer(user: any) {
  props.form.facilitator_id = null

  props.form.win_win_feedback_forms = props.form.win_win_feedback_forms.filter(
    (ff: { assignee: number }) => ff.assignee !== user.user_id
  )
}

async function handleSelectedObserver(users: User[]) {
  props.form.observers = users.map((user) => user.user_id)
  selectedObservers.value = users.map((user) => ({ user: user }))
  users.forEach((user) => selectedUserIds.value.push(user.user_id))

  await nextTick
  selectObserver.value?.clear()
}

function handleRemoveObserver(observer: any) {
  props.form.observers = props.form.observers.filter(
    (observer_id: { observer_id: any }) => observer_id !== observer.user_id
  )
  selectedObservers.value = selectedObservers.value.filter(
    (i) => i.user.user_id !== observer.user_id
  )
}

function fetchTemplates() {
  tsdFeedbackStore()
    .get({
      params: {
        status: 'published',
        is_template: 1,
      }
    }).then((template) => {
      template_options.value = template.data.map((template: { name: string; tsd_feedback_id: string }) => {
        return { label: template.name, value: template.tsd_feedback_id }
      })

      props.form.tsd_feedback_id = template_options.value[0]['value']
    }).catch(error => {
      console.log('error fetching tsd tempalates', error)
    })
}

watch(customTitle, () => (props.form.name = customTitle))
</script>
