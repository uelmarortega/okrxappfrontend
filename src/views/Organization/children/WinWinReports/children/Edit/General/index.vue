<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900">WIN:WIN Type</h6>
    <div class="space-y-4">
      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select from template
        </label>
        <Select v-model="form.tsd_feedback_id" :options="template_options" disabled />
      </div>

      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select type of review
        </label>
        <Select v-model="form.review_type" :options="review_options" />
      </div>

      <div class="space-y-1" v-if="authStore().isCurrentOrganizationGoTeam">
        <label for="client" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Client
        </label>
        <ClientSearchSelect id="client" ref="clientSearchSelect" @selected-item="handleSelectClient"
          @clearItem="handleRemoveClient" useSlot>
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
          <SearchSelect ref="employeeSelect" id="employee_name" label="Team Member" @selectedItem="handleSelectEmployee"
            @clearItem="handleRemoveEmployee" :excludeUserIds="[form.facilitator_id]"
            :addition-query="filterMemberByClient" :form="form" field="user_id" />
        </div>

        <div class="space-y-1 w-full">
          <label for="reviewer" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Reviewer/Facilitator
          </label>
          <SearchSelect ref="facilitatorSelect" id="reviewer" label="Reviewer/Facilitator"
            @selectedItem="handleSelectFacilitator" @clearItem="handleRemoveFacilitator" :excludeUserIds="[form.user_id]"
            :addition-query="filterLeaderByClient" :form="form" field="facilitator_id" />
        </div>
      </div>

      <div v-if="canShareToGoTeam" class="w-1/2">
        <div class="text-gray-300" v-if="form.organization_id === 1">
          This is created from the <b class="text-gray-700">GoTeam</b> instance.
        </div>
        <div v-else class="space-y-1">
          <p class="text-gray-900 font-semibold text-sm">
            Shared to <span class="font-bold">Go.team</span>
          </p>
          <div class="text-gray-500 font-semibold text-base">
            Since this WIN:WIN Agreement is for <span class="text-gray-700">Go.team</span> member. You can allow Go.team
            to
            access this.
          </div>
          <div class="flex items-center  gap-x-1">
            <input type="checkbox" id="checkbox" class="rounded border border-gray-300 focus:ring-0 focus:ring-transparent" value="all-info" v-model="form.client_data_sharing" />
            <label for="checkbox" class="text-base text-gray-900">Share data to Go.team</label>
          </div>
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
          <label for="employment_date" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Employee Start Date
          </label>
          <DatePicker id="employment_date" :form="form" field="employment_date" :expanded="false" />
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
        <UserList label="Add Observer" :user-list="selectedObservers" @remove="handleRemoveObserver"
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
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import UserList from './components/UserList.vue'
import MultipleSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

//vue
import { computed, nextTick, onMounted, ref, watch } from 'vue'

//types
import type { User } from '@/types/User/User'

//store
import { authStore } from '@/stores/auth'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientName = ref('')
const employeeFullName = ref('')
const selectedUserIds = ref<Array<Number>>([])
const clientSearchSelect = ref<typeof ClientSearchSelect | null>(null)
const facilitatorSelect = ref<typeof SearchSelect | null>(null)
const employeeSelect = ref<typeof SearchSelect | null>(null)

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

const canShareToGoTeam = computed(() => {
  let hasGoTeamMember = props.form.user.is_goteam_team_member

  return hasGoTeamMember && !authStore().isCurrentOrganizationGoTeam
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
}

function handleRemoveEmployee() {
  props.form.user_id = null
  employeeFullName.value = ''
}

function handleSelectFacilitator(user: User) {
  props.form.facilitator_id = user.user_id
  selectedUserIds.value.push(user.user_id)
}

function handleRemoveFacilitator() {
  props.form.facilitator_id = null
}

async function handleSelectedObserver(users: User[]) {
  props.form.observers_id.push(...users.map((user) => user.user_id))
  selectedObservers.value.push(...users.map((user) => ({ user: user })))
  users.forEach((user) => selectedUserIds.value.push(user.user_id))

  await nextTick
  selectObserver.value?.clear()
}

function handleRemoveObserver(observer: any) {
  props.form.observers_id = props.form.observers_id.filter(
    (observer_id: { observer_id: any }) => observer_id !== observer.user_id
  )
  selectedObservers.value = selectedObservers.value.filter(
    (i) => i.user.user_id !== observer.user_id
  )
}

watch(customTitle, () => (props.form.name = customTitle))

onMounted(() => {
  if (props.form.client) {
    clientSearchSelect.value?.select(props.form.client)
  }

  if (props.form.user) {
    facilitatorSelect.value?.defaultSelected(props.form.facilitator)
  }

  if (props.form.facilitator) {
    employeeSelect.value?.defaultSelected(props.form.user)
  }

  if (props.form.observers) {
    selectedObservers.value = (props.form.observers)
  }

  if (props.form.tsd_feedback) {
    template_options.value = [{ label: props.form.tsd_feedback.name, value: props.form.tsd_feedback.tsd_feedback_id }]
  }
})
</script>
