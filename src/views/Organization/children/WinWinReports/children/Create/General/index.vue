<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900">WIN:WIN Type</h6>
    <div class="space-y-4">
      <div class="space-y-1">
        <label for="review_type" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select type of review
        </label>
        <Select :form="form" :options="review_options" />
      </div>

      <div class="space-y-1">
        <label for="client" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Client
        </label>
        <ClientSearchSelect
          id="client"
          @selected-item="handleSelectClient"
          @clearItem="handleRemoveClient"
          useSlot
        >
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
      </div>

      <h1 class="text-gray-900 text-[.875rem] leading-normal">Report Overview</h1>
      <div class="flex items-center space-x-2">
        <div class="space-y-1 w-full">
          <label
            for="employee_name"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Employee Name
          </label>
          <UserSearchSelect
            id="employee_name"
            @selected-item="handleSelectEmployee"
            @clearItem="handleRemoveEmployee"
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
        </div>

        <div class="space-y-1 w-full">
          <label for="reviewer" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Reviewer/Facilitator
          </label>
          <UserSearchSelect
            id="reviewer"
            @selected-item="form.facilitator_id = $event.user_id"
            @clearItem="form.facilitator_id = null"
            label="Reviewer/Facilitator"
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
        </div>
      </div>

      <div class="space-y-1 w-1/2">
        <label for="role" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Role/Position
        </label>
        <FormInput id="role" :form="form" field="role" />
      </div>

      <div class="flex items-center space-x-2">
        <div class="space-y-1 w-1/2">
          <label
            for="employee_start_date"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Employee Start Date
          </label>
          <DatePicker id="employee_start_date" v-model="form.start_date" :expanded="false" />
        </div>
        <div class="space-y-1">
          <label
            for="period_covered"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Period Covered <span class="text-sm text-gray-500">(for this report)</span>
          </label>
          <div class="flex items-center gap-x-4">
            <DatePicker
              id="period_start_date"
              v-model="form.period_start_date"
              format="iii, MMM d, yyyy"
              :expanded="false"
            />
            <Fa :icon="['fal', 'arrow-right']" />
            <DatePicker
              id="period_end_date"
              v-model="form.period_end_date"
              format="iii, MMM d, yyyy"
              :expanded="false"
            />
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
        <div class="relative" v-if="selectedObservers.length">
          <MemberListView :members="selectedObservers" moduleType="huddle" />
        </div>
        <div
          id="add_observer"
          class="flex items-center justify-center border border-dashed border-gray-300 bg-gray-200 text-gray-600 rounded-full h-7 w-7 hover:cursor-pointer hover:bg-gray-100 hover:text-primary"
        >
          <Fa :icon="['fal', 'plus']" @click="isSelectObserverClicked = !isSelectObserverClicked" />
        </div>
        <Tooltip
          ref="tooltip"
          placement="right"
          triggerElId="add_observer"
          size="sm"
          class="w-[105px]"
        >
          <span class="capitalize">Add Observer</span>
        </Tooltip>
        <div v-if="isSelectObserverClicked">
          <UserSearchSelect
            id="observers"
            ref="selectObserver"
            @selected-item="handleSelectedObserver"
            label="Observer"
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
        </div>
      </div>
    </div>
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
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

//vue
import { computed, nextTick, ref, watch } from 'vue'

//types

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientName = ref('')
const employeeFullName = ref('')
const selectedUserIds = ref<Array<Number>>([])

const selectObserver = ref(null)
const isSelectObserverClicked = ref(false)
const selectedObservers = ref([])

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
})

function handleSelectClient(client: any) {
  props.form.client_id = client.organization_id
  clientName.value = client.name
}

function handleRemoveClient() {
  props.form.client_id = null
  clientName.value = ''
}

function handleSelectEmployee(user: any) {
  props.form.user_id = user.user_id
  employeeFullName.value = user.profile.full_name
  selectedUserIds.value.push(user.user_id)
}

function handleRemoveEmployee() {
  props.form.user_id = null
  employeeFullName.value = ''
}

async function handleSelectedObserver(user: any) {
  props.form.observers.push(user.user_id)
  selectedObservers.value.push({user: user})
  selectedUserIds.value.push(user.user_id)

  await nextTick
  selectObserver.value.clear()
}

watch(customTitle, () => (props.form.name = customTitle))
</script>
