<template>
  <div>
    <div class="py-2">
      <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
        Name
      </label>
      <FormInput :form="form" field="title" />
    </div>

    <div class="flex">
      <div class="py-2 w-[50%] mr-4">
        <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Employee Name
        </label>
        <SearchSelect ref="leaderSearchSelect" label="Team Member" :form="form" field="user_id"
          @selectedItem="handleSelectedMember"
          :exclude-user-ids="participants.users.map((participant: any) => participant.user.user_id)"
          @clearItem="clearMember" />
      </div>

      <div class="py-2 w-[50%]">
        <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Reviewer/Facilitator
        </label>
        <SearchSelect ref="searchSelect" label="Team Member" :form="form" field="facilitator_id"
          @selectedItem="handleSelectedLeader"
          :exclude-user-ids="participants.users.map((participant: any) => participant.user.user_id)"
          @clearItem="clearLeader" />
      </div>
    </div>

    <div class="flex">
      <div class="py-2 w-[50%] mr-4">
        <label for="role" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Role Position
        </label>
        <FormInput :form="form" field="role" />
      </div>

      <div class="py-2 w-[50%]">
        <label for="employment_date"
          class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Employment Start Date
        </label>
        <DatePicker id="employment_date" :form="form" field="employment_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" isFormInput/>
      </div>
    </div>

    <div class="flex">
      <div class="py-2 w-[50%]">
        <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Period Covered <span class="text-gray-500">(for this report)</span>
        </label>

        <div class="flex">
          <DatePicker id="period_start_date" :form="form" field="period_start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="mr-4 w-[50%]" isFormInput/>
          <DatePicker id="period_end_date" :form="form" field="period_end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="mr-2 w-[50%]" isFormInput/>
        </div>
      </div>
    </div>

    <DateTime :form="form" />
  </div>
</template>

<script setup lang="ts">
// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// relative components
import DateTime from '../../../../../DateTime/index.vue'
import { onMounted, ref } from 'vue';
import { authStore } from '@/stores/auth';

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

// state
const leaderSearchSelect = ref<InstanceType<typeof SearchSelect>>()

function handleSelectedMember(item: any) {
  props.participants.users.push({
    user: item,
    role: 'member'
  })

  //set user_id
  props.form.user_id = item.user_id

  //set role
  props.form.role = item.profile.role
}

function handleSelectedLeader(item: any) {
  props.participants.users.push({
    user: item,
    role: 'leader'
  })

  //set facilitator_id
  props.form.facilitator_id = item.user_id
}

function clearLeader() {
  // clear in participants
  props.participants.users = props.participants.users.filter(
    (i: any) => i.user.user_id !== props.form.leader_user_id
  )
  // clear in form
  props.form.leader_user_id = null
}

function clearMember() {
  // clear in participants
  props.participants.users = props.participants.users.filter(
    (i: any) => i.user.user_id !== props.form.member_user_id
  )
  // clear in form
  props.form.member_user_id = null
  props.form.role = null
}

onMounted(() => {
  leaderSearchSelect.value?.select(authStore().user)

  props.form.is_recurring = false
  props.form.frequency = null
  props.form.frequency_number = 1
  props.form.frequency_days = null
})
</script>
