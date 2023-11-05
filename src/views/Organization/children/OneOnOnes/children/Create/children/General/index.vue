<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label
          for="custom_room_name"
          class="text-[.875rem] leading-normal text-gray-600 font-normal"
        >
          Custom Room Name
        </label>
        <FormInput id="custom_room_name" :form="form" field="name" />
        <div>
          <CheckBox v-model="enableAutogenerate">
            Auto-generate room name format after selecting the participants
          </CheckBox>
        </div>
      </div>

      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description
        </label>
        <FormTextarea id="description" :form="form" field="description" />
      </div>

      <div class="space-y-2">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal"
          >Client</label
        >
        <ClientSearchSelect
          id="client"
          @selected-item="form.client_id = $event.organization_id"
          @clearItem="form.client_id = null"
          useSlot
        >
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
        <div class="text-gray-500 text-xs">
          This 1-on-1 will appear on the client instance you select
        </div>
      </div>

      <div class="space-y-2">
        <label for="participants" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Participants
        </label>
        <div class="flex space-x-4">
          <div class="space-y-2 w-full">
            <label for="leader" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Leader
            </label>
            <UserSearchSelect
              id="leader"
              @selected-item="addLeader"
              @clearItem="form.leader_user_id = null"
              :selected-user-ids="excludedUsers"
              :label="'Leader'"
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
          <div class="space-y-2 w-full">
            <label for="member" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Team Member
            </label>
            <UserSearchSelect
              id="member"
              @selected-item="addMember"
              @clearItem="removeMember"
              :selected-user-ids="excludedUsers"
              :label="'Team Member'"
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

      <div class="space-y-2">
        <label for="observers" class="text-sm text-gray-900 font-normal"> Observers </label>
        <div v-if="observers.length">
          <div
            class="flex items-center justify-between border border-gray-300 px-3 py-2 rounded-md"
            v-for="observer in observers"
            :key="observer.user_id"
          >
            <div class="flex items-center gap-x-2">
              <UserAvatar
                id="retro_user_participant"
                class="text-base font-semibold !text-gray-500"
                :size="35"
                :user="observer"
              />
              <div class="flex flex-col">
                <p class="text-gray-600 font-base leading-normal">
                  {{ observer.profile?.full_name }}
                </p>
                <p class="text-sm text-gray-500">{{ observer.profile?.role }}</p>
              </div>
            </div>
            <div class="cursor-pointer">
              <Fa
                :icon="['fal', 'trash-alt']"
                class="text-red-500"
                size="lg"
                @click="removeObserver(observer.user_id)"
              />
            </div>
          </div>
        </div>

        <div
          v-if="observers.length == 0"
          class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer"
          @click="showAddObserver = !showAddObserver"
        >
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
          <h6 class="text-gray-700">Add Observer</h6>
        </div>

        <UserSearchSelect
          v-if="showAddObserver"
          :label="'Observer'"
          ref="selectObserver"
          @selected-item="addObserver"
          :selected-user-ids="excludedUsers"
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
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

import { nextTick, ref, watchEffect } from 'vue'
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddObserver: any = ref(false)
const observers = ref<User[]>([])
const selectObserver: any = ref(null)
const excludedUsers = ref<Array<Number>>([])
const enableAutogenerate = ref(true)
const memberFirstName = ref('')

function addLeader(user: User) {
  props.form.leader_user_id = user.user_id
  excludedUsers.value.push(user.user_id)
}

function addMember(user: User) {
  props.form.member_user_id = user.user_id
  excludedUsers.value.push(user.user_id)
  memberFirstName.value = user.profile?.first_name!
}

function removeMember() {
  props.form.member_user_id = null
  memberFirstName.value = ''
}

async function addObserver(user: User) {
  observers.value.push(user)
  props.form.observers.push(user.user_id)
  excludedUsers.value.push(user.user_id)

  await nextTick()

  selectObserver.value.clear()
}

function removeObserver(user_id: Number) {
  observers.value = observers.value.filter(
    (observer: { user_id: Number }) => observer.user_id != user_id
  )
  props.form.observers = props.form.observers.filter(
    (observer_id: Number) => observer_id != user_id
  )

  excludedUsers.value = excludedUsers.value.filter((excluded_id: Number) => excluded_id != user_id)
}

watchEffect(() => {
  if (enableAutogenerate.value && memberFirstName.value) {
    props.form.name = `1 on 1 session with ${memberFirstName.value}`
  } else {
    props.form.name = null
  }
})
</script>
