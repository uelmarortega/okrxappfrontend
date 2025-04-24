<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal dark:text-white">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="huddle_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Huddle Name
        </label>
        <FormInput id="huddle_name" :form="form" field="name" />
      </div>

      <div class="space-y-2">
        <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Team Name
        </label>
        <FormInput id="team_name" :form="form" field="team_name" />
      </div>

      <div class="space-y-2">
        <div class="flex gap-x-6">
          <div class="space-y-2 w-full">
            <label for="department" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Department
            </label>
            <DepartmentSearchSelect ref="departmentSelect" id="department" @selected-item="handleSelectDepartment"
              @clearItem="handleRemoveDepartment" useSlot>
              <template v-slot:default="item">
                {{ item.name }}
              </template>
            </DepartmentSearchSelect>
          </div>
          <div class="space-y-2 w-full">
            <label for="leadership_coach" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Leadership Coach
            </label>
            <SearchSelect ref="coachSelect" label="Coach" @selectedItem="handleSelectCoach"
              @clearItem="handleRemoveCoach" :form="form" field="coach_id" />
          </div>
        </div>
      </div>

      <div class="space-y-2 w-1/2" v-if="authStore().isCurrentOrganizationGoTeam">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Client
        </label>
        <ClientSearchSelect ref="clientSelect" id="client" @selected-item="handleSelectClient"
          @clearItem="handleRemoveClient" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
        <div class="mt-1" v-if="form.client_id">
          <label for="data_sharing_client" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Data Sharing to Client
          </label>
          <div class="flex mt-1 gap-x-4">
            <RadioGroup id="data_sharing_client" v-model="form.client_data_sharing" :options="clientSharingOptions"
              name="data_sharing_client" />
          </div>
        </div>
      </div>

      <div class="space-y-2 w-1/2">
        <label for="huddle_format" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Huddle Format
        </label>
        <div id="huddle_format" class="flex gap-x-4">
          <Radio name="huddle_format" value="1-3-5-model" v-model="form.task_priority_format" checked>
            <span class="flex items-center gap-x-2">
              <Task135Icon class="muted" />
              1-3-5 Model
            </span>
          </Radio>
          <Radio name="huddle_format" value="top-3" v-model="form.task_priority_format">
            <span class="flex items-center gap-x-2">
              <Top3Icon class="muted" />
              Top 3 Daily
            </span>
          </Radio>
        </div>
      </div>

      <div class="space-y-5 p-4 bg-blue-200/25 rounded-md dark:bg-black-900/25" v-show="form.task_priority_format == '1-3-5-model'">
        <div class="border-b pb-4 dark:border-b-gray-600">
          <div class="text-[.875rem] leading-normal text-gray-600 font-medium dark:text-black-400">
            Configure Your 1-3-5 Model Format
          </div>
          <p class="text-base text-gray-500 dark:text-black-400/80">Choose your tasks format and set the frequency to align with your huddle
            goals.
          </p>
        </div>

        <div class="space-y-2 w-1/2">
          <div class="flex items-center">
            <label for="task_frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Task Frequency
            </label>
            <Fa v-tippy="'Set how often the huddle will occur, choosing between daily or weekly sessions.'"
              class="text-gray-400 ml-2 dark:texte-black-400" :icon="['fa', 'info-circle']" />
          </div>
          <div id="task_frequency" class="flex gap-x-4">
            <Radio name="task_frequency" value="daily" v-model="form.task_frequency" checked>
              <span class="flex items-center gap-x-2">
                Daily
              </span>
            </Radio>
            <Radio name="task_frequency" value="weekly" v-model="form.task_frequency">
              <span class="flex items-center gap-x-2">
                Weekly
              </span>
            </Radio>
          </div>
        </div>

        <div class="space-y-2 w-1/2">
          <div class="flex items-center">
            <label for="check_in_format" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Check-In Format
            </label>
            <Fa v-tippy="'Select the focus of your huddle: share your Two Word Barometer or highlight your Top Wins.'"
              class="text-gray-400 ml-2 dark:text-black-400" :icon="['fa', 'info-circle']" />
          </div>
          <div id="check_in_format" class="flex gap-x-4">
            <Radio name="check_in_format" value="word_barometer" v-model="form.check_in_format" checked>
              <span class="flex items-center gap-x-2">
                Two-word Barometer
              </span>
            </Radio>
            <Radio name="check_in_format" value="wins" v-model="form.check_in_format">
              <span class="flex items-center gap-x-2">
                Top Wins
              </span>
            </Radio>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Top3Icon from '@/components/atomic-design/atoms/icons/huddle/Top3.vue'
import Task135Icon from '@/components/atomic-design/atoms/icons/huddle/1-3-5.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import DepartmentSearchSelect from '@/components/atomic-design/molecules/DepartmentSearchSelect.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//vue
import { ref, onMounted } from 'vue'

//store
import { authStore } from '@/stores/auth'

//types
import type { Department } from '@/types/Department/Department'
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const departmentSelect = ref<typeof DepartmentSearchSelect | null>(null)
const coachSelect = ref<typeof SearchSelect | null>(null)
const clientSelect = ref<typeof ClientSearchSelect | null>(null)
const clientSharingOptions = [
  { text: 'Only Client Facing Team Member', value: 'only-client-facing-team-member' },
  { text: 'Share all info', value: 'all-info' }
]

function handleSelectDepartment(department: Department) {
  props.form.department = department
  props.form.department_id = department.department_id
}

function handleRemoveDepartment() {
  props.form.department = null
  props.form.department_id = null
}

function handleSelectCoach(user: User) {
  props.form.coach = user
  props.form.coach_id = user.user_id
}

function handleRemoveCoach() {
  props.form.coach = null
  props.form.coach_id = null
}

function handleSelectClient(organization: any) {
  props.form.client = organization
  props.form.client_id = organization.organization_id
}

function handleRemoveClient() {
  props.form.client = null
  props.form.client_id = null
}

onMounted(() => {
  if (props.form.department) {
    departmentSelect.value?.select(props.form.department)
  }

  if (props.form.coach) {
    coachSelect.value?.select(props.form.coach)
  }

  if (props.form.client) {
    clientSelect.value?.select(props.form.client)
  }
})
</script>
