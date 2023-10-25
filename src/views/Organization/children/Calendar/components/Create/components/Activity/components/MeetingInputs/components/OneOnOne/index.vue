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
          Leader
        </label>
        <UserSearchSelect
          :label="'Leader'"
          ref="searchSelect"
          @selected-item="handleSelectedLeader"
          @clear-item="clearLeader"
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
          Team Member
        </label>
        <UserSearchSelect
          :label="'Team Member'"
          ref="searchSelect"
          @selected-item="handleSelectedMember"
          @clear-item="clearMember"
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

    <div class="py-2">
      <label for="observers" class="text-[.875rem] leading-normal text-gray-600 font-normal">
        Observers
      </label>
      <Observers :form="form" />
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
import { ref, onMounted } from 'vue'

// store
import { authStore } from '@/stores/auth'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Observers from './components/Observers/index.vue'
import DateTime from '../../../../../DateTime/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

function handleSelectedMember(item: any) {
  //set user_id
  props.form.member_user_id = item.user_id
}

function handleSelectedLeader(item: any) {
  //set leader_id
  props.form.leader_user_id = item.user_id
}

function clearLeader() {
  props.form.leader_user_id = null
}

function clearMember() {
  props.form.member_user_id = null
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
