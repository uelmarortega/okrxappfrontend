<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900 dark:text-white">WIN:WIN Type</h6>
    <div class="space-y-4">
      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Select from template
        </label>
        <Select v-model="form.tsd_feedback_id" :options="templateOptions" />
      </div>

      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Select type of review
        </label>
        <Select :form="form" field="review_type" :options="review_options" />
      </div>

      <div class="space-y-1" v-if="authStore().isCurrentOrganizationGoTeam">
        <label for="client" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Client
        </label>
        <ClientSearchSelect ref="clientSelect" id="client" @selected-item="handleSelectClient"
          @clearItem="handleRemoveClient" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
      </div>

      <h1 class="text-gray-900 text-[.875rem] leading-normal dark:text-black-400">Report Overview</h1>
      <div class="flex items-start space-x-2">
        <div class="space-y-1 w-full">
          <label for="employee_name" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Employee Name
          </label>
          <SearchSelect ref="employeeSelect" id="employee_name" label="Team Member" @selectedItem="handleSelectEmployee"
            @clearItem="handleRemoveEmployee" :excludeUserIds="excludedFacilitatorId"
            :addition-query="filterMemberByClient" :form="form" field="user_id" />
        </div>

        <div class="space-y-1 w-full">
          <label for="reviewer" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Reviewer/Facilitator
          </label>
          <SearchSelect ref="facilitatorSelect" id="reviewer" label="Reviewer/Facilitator"
            @selectedItem="handleSelectFacilitator" @clearItem="handleRemoveFacilitator" :excludeUserIds="excludedTMId"
            :addition-query="filterLeaderByClient" :form="form" field="facilitator_id" />
        </div>
      </div>

      <div class="space-y-1 w-1/2">
        <label for="role" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Role/Position
        </label>
        <FormInput id="role" :form="form" field="role" />
      </div>

      <div class="flex space-x-2">
        <div class="space-y-1 w-1/2">
          <label for="employment_date" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Employee Start Date
          </label>
          <DatePicker id="employment_date" :form="form" field="employment_date" :expanded="false" />
        </div>
        <div class="space-y-1">
          <label for="period_covered" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Period Covered <span class="text-sm text-gray-500">(for this report)</span>
          </label>
          <div class="flex gap-x-2">
            <DatePicker id="period_start_date" :form="form" field="period_start_date" format="iii, MMM d, yyyy"
              :expanded="false" />
            <Fa :icon="['fal', 'arrow-right']" class="self-center dark:text-black-400" />
            <DatePicker id="period_end_date" :form="form" field="period_end_date" format="iii, MMM d, yyyy"
              :expanded="false" />
          </div>
        </div>
      </div>

      <div class="space-y-1">
        <label for="name" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Custom Title
        </label>
        <FormInput id="name" :form="form" field="name" />
      </div>
      <div class="space-y-3">
        <label for="observers" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Observers
        </label>
        <UserList label="Add Observer" :user-list="form.observer_users" @remove="handleRemoveObserver"
          @add-user="multipleUserSelectorModal?.show" />
      </div>
    </div>
    <MultipleSelectorModal ref="multipleUserSelectorModal" label="Select Observers" :exclude-user-ids="selectedUserIds"
      @submit="handleSelectedObserver" />
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import UserList from './components/UserList.vue'
import MultipleSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

// constants
import reviewTypes from '@/configs/WinWinReport/ReviewTypes'

//vue
import { computed, nextTick, onMounted, ref, watch } from 'vue'

//store
import { authStore } from '@/stores/auth'

//types
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientName = ref('')
const employeeFullName = ref('')
const selectedUserIds = ref<Array<Number>>([])

const clientSelect = ref<typeof ClientSearchSelect | null>(null)
const employeeSelect = ref<typeof SearchSelect | null>(null)
const facilitatorSelect = ref<typeof SearchSelect | null>(null)
const selectObserver = ref<InstanceType<typeof SearchSelect> | null>(null)
const multipleUserSelectorModal = ref<typeof MultipleSelectorModal | null>(null)

const review_options = reviewTypes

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

const filterLeaderByClient = computed(() => {
  return {
    include_with_client_id: props.form.client_id
  }
})

const filterMemberByClient = computed(() => {
  return {
    client_id: props.form.client_id
  }
})
const excludedFacilitatorId = computed(() => {
  return props.form.facilitator_id ? [props.form.facilitator_id] : []

})
const excludedTMId = computed(() => {
  return props.form.user_id ? [props.form.user_id] : []

})

const templateOptions = computed(() => {
  return props.form.templates.map((template: { name: string; tsd_feedback_id: string }) => {
    return { label: template.name, value: template.tsd_feedback_id.toString() }
  })
})

const template = computed(() => {
  return props.form.templates.find((template: any) => template.tsd_feedback_id.toString() === props.form.tsd_feedback_id)
})

function handleSelectClient(client: any) {
  props.form.client = client
  props.form.client_id = client.organization_id
  clientName.value = client.name
}

function handleRemoveClient() {
  props.form.client = null
  props.form.client_id = null
  clientName.value = ''
}

function handleSelectEmployee(user: User) {
  props.form.user = user
  props.form.user_id = user.user_id
  props.form.role = user.profile?.role
  employeeFullName.value = user.profile?.full_name!
  selectedUserIds.value.push(user.user_id)

  props.form.tsd_feedback_forms.push({
    tsd_feedback_form_id: template.value.tsd_feedback_forms.find((tsd_feedback_form: { is_auto_assign_member: boolean }) => tsd_feedback_form.is_auto_assign_member === true).tsd_feedback_form_id,
    assignee: user.user_id,
    is_auto_assign_facilitator: false,
    is_auto_assign_member: true,
    is_enabled: true,
    user: user
  })
}

function handleRemoveEmployee() {
  props.form.user = null
  props.form.user_id = null
  employeeFullName.value = ''

  props.form.tsd_feedback_forms = props.form.tsd_feedback_forms.filter(
    (ff: { is_auto_assign_member: boolean }) => ff.is_auto_assign_member !== true
  )
}

function handleSelectFacilitator(user: User) {
  props.form.facilitator = user
  props.form.facilitator_id = user.user_id
  selectedUserIds.value.push(user.user_id)

  const feedback_form = template.value.tsd_feedback_forms.find((tsd_feedback_form: { is_auto_assign_facilitator: boolean }) => tsd_feedback_form.is_auto_assign_facilitator === true)

  if (feedback_form) {
    props.form.tsd_feedback_forms.push({
      tsd_feedback_form_id: feedback_form.tsd_feedback_form_id,
      assignee: [user.user_id],
      is_auto_assign_facilitator: true,
      is_auto_assign_member: false,
      is_enabled: true,
      users: [{ user: user }]
    })
  }
}

function handleRemoveFacilitator(user: User) {
  props.form.facilitator = null
  props.form.facilitator_id = null

  props.form.tsd_feedback_forms = props.form.tsd_feedback_forms.filter(
    (ff: { assignee: number }) => ff.assignee !== user.user_id
  )
}

async function handleSelectedObserver(users: User[]) {
  props.form.observers.push(...users.map((user) => user.user_id))
  props.form.observer_users.push(...users.map((user) => ({ user: user })))
  users.forEach((user) => selectedUserIds.value.push(user.user_id))

  await nextTick
  selectObserver.value?.clear()
}

function handleRemoveObserver(observer: any) {
  props.form.observers = props.form.observers.filter(
    (observer_id: { observer_id: any }) => observer_id !== observer.user_id
  )
  props.form.observer_users = props.form.observer_users.filter(
    (i: any) => i.user.user_id !== observer.user_id
  )
}

watch(customTitle, () => {
  props.form.name = customTitle

  if (props.form.errors.has('name')) {
    props.form.errors.clear('name')
  }
})

watch(
  () => props.form.role,
  (role: string) => {
    if (role && props.form.errors.has('role')) {
      props.form.errors.clear('role')
    }
  }
)

onMounted(() => {
  if (props.form.facilitator) {
    facilitatorSelect.value?.defaultSelected(props.form.facilitator)
  }

  if (props.form.user) {
    employeeSelect.value?.defaultSelected(props.form.user)
  }

  if (props.form.client) {
    clientSelect.value?.select(props.form.client)
  }
})
</script>
