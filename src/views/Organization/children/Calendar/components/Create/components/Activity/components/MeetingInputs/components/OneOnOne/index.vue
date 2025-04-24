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
          Leader
        </label>
        <SearchSelect ref="leaderSearchSelect" label="Leader" :form="form" field="leader_user_id"
          @selectedItem="handleSelectedLeader"
          :exclude-user-ids="participants.users.map((participant: any) => participant.user.user_id)"
          @clearItem="clearLeader" />
      </div>

      <div class="py-2 w-[50%]">
        <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Team Member
        </label>
        <SearchSelect ref="searchSelect" label="Member" :form="form" field="member_user_id"
          @selectedItem="handleSelectedMember"
          :exclude-user-ids="participants.users.map((participant: any) => participant.user.user_id)"
          @clearItem="clearMember" />
      </div>
    </div>

    <div class="py-2">
      <label for="observers" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
        Observers
      </label>
      <Observers :form="form" :participants="participants" />
    </div>

    <DateTime :form="form" />
    <div class="py-2">
      <label class="text-[.875rem] leading-normal text-gray-600 font-normal"> Frequency </label>
      <Frequency :form="form" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

// composables
import useDays from '@/composables/utils/Schedule/useDays'

// enums
import ScheduleFrequency from '@/enum/modules/schedule/ScheduleFrequency'

// stores
import { authStore } from '@/stores/auth'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

// relative components
import Observers from './components/Observers/index.vue'
import DateTime from '../../../../../DateTime/index.vue'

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
  //set user_id
  props.form.member_user_id = item.user_id

  props.participants.users.push({
    user: item,
    role: 'member'
  })
}

function handleSelectedLeader(item: any) {
  //set leader_id
  props.form.leader_user_id = item.user_id

  props.participants.users.push({
    user: item,
    role: 'leader'
  })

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
}

onMounted(() => {
  leaderSearchSelect.value?.select(authStore().user)

  props.form.is_recurring = true
  props.form.frequency = ScheduleFrequency.Week
  props.form.frequency_number = 2
  props.form.frequency_days = [useDays().getCurrentDay(props.form.start_date)]
})
</script>
