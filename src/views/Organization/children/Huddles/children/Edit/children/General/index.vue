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
            <DepartmentSearchSelect id="department" ref="departmentSelect"
              @selected-item="form.department_id = $event.department_id" @clearItem="form.department_id = null" useSlot>
              <template v-slot:default="item">
                {{ item.name }}
              </template>
            </DepartmentSearchSelect>
          </div>
          <div class="space-y-2 w-full">
            <label for="leadership_coach" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Leadership Coach
            </label>
            <UserSearchSelect id="leadership_coach" ref="coachSelect" @selected-item="form.coach_id = $event.user_id"
              @clearItem="form.coach_id = null" :label="'Coach'" useSlot>
              <template v-slot:default="item">
                <div class="mr-1">
                  <UserAvatar class="rounded-full" :size="32" :user="item" />
                </div>
                <div class="cursor-pointer pl-0 dark:text-white">
                  {{ item.profile.full_name }}
                </div>
              </template>
            </UserSearchSelect>
          </div>
        </div>
      </div>

      <div class="space-y-2 w-1/2" v-if="authStore().isCurrentOrganizationGoTeam">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Client
        </label>
        <ClientSearchSelect id="client" ref="clientSelect" @selected-item="form.client_id = $event.organization_id"
          @clearItem="form.client_id = null" useSlot>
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

          <div class="flex items-start space-x-1 mt-2 p-4 bg-[#ffa9531f] rounded-md border border-[#ffa953]">
            <Fa :icon="['fas', 'info-circle']" class="text-warning" />
            <div class="text-sm text-warning font-semibold">
              Updating the Task Frequency or Check-in Format will result in the current format being hidden.
              Additionally,
              tasks will only be visible based on their priority dates.
            </div>
          </div>
        </div>

        <div class="space-y-2 w-1/2">
          <div class="flex items-center">
            <label for="task_frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Task Frequency
            </label>
            <Fa v-tippy="'Set how often the huddle will occur, choosing between daily or weekly sessions.'"
              class="text-gray-400 ml-2 dark:text-black-400" :icon="['fa', 'info-circle']" />
          </div>
          <div id="task_frequency" class="flex gap-x-4">
            <Radio name="task_frequency" value="daily" v-model="form.task_frequency">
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
            <Radio name="check_in_format" value="word_barometer" v-model="form.check_in_format">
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
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import DepartmentSearchSelect from '@/components/atomic-design/molecules/DepartmentSearchSelect.vue'

//vue
import { watchEffect, ref } from 'vue'

//store
import { authStore } from '@/stores/auth'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const departmentSelect = ref<typeof DepartmentSearchSelect | null>(null)
const clientSelect = ref<typeof ClientSearchSelect | null>(null)
const coachSelect = ref<typeof UserSearchSelect | null>(null)

const clientSharingOptions = [
  { text: 'Only Client Facing Team Member', value: 'only-client-facing-team-member' },
  { text: 'Share all info', value: 'all-info' }
]

watchEffect(() => {
  if (props.form.department) {
    departmentSelect.value?.select(props.form.department)
  }

  if (props.form.client) {
    clientSelect.value?.select(props.form.client)
  }

  if (props.form.coach) {
    coachSelect.value?.select(props.form.coach)
  }
})
</script>
