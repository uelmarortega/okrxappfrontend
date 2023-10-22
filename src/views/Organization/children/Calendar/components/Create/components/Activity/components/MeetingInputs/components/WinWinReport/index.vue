<template>
  <div>
    <div class="py-2">
      <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
        Name
      </label>
      <FormInput :form="form" field="name" />
    </div>

    <div class="flex">
      <div class="py-2 w-[50%] mr-4">
        <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Employee Name
        </label>
        <UserSearchSelect
          :label="'Team Member'"
          ref="searchSelect"
          @selected-item="handleSelectedMember"
          @clear-item="clearItem"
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

      <div class="py-2 w-[50%]">
        <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Reviewer/Facilitator
        </label>
        <UserSearchSelect
          :label="'Team Member'"
          ref="searchSelect"
          @selected-item="handleSelectedLeader"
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

    <div class="flex">
      <div class="py-2 w-[50%] mr-4">
        <label for="role" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Role Position
        </label>
        <FormInput :form="form" field="role" />
      </div>

      <div class="py-2 w-[50%]">
        <label
          for="employment_start_date"
          class="text-[.875rem] leading-normal text-gray-600 font-normal"
        >
          Employment Start Date
        </label>

        <FormInput
          :form="form"
          field="employment_start_date"
          type="date"
          class="bg-white bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]"
        />
      </div>
    </div>

    <div class="flex">
      <div class="py-2 w-[50%]">
        <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Period Covered <span class="text-gray-500">(for this report)</span>
        </label>

        <div class="flex">
          <FormInput
            :form="form"
            field="period_start_date"
            type="date"
            class="w-[50%] bg-white bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] mr-4"
          />
          <FormInput
            :form="form"
            field="period_end_date"
            type="date"
            class="w-[50%] bg-white bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] mr-2"
          />
        </div>
      </div>
    </div>

    <DateTime :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, nextTick } from 'vue'

// store
import { authStore } from '@/stores/auth'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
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

function clearItem() {
  props.form.role = null
}

// onMounted(() => {
//   props.participants.users = [
//     {
//       user: authStore().user,
//       role: 'leader'
//     }
//   ]
// })
</script>
