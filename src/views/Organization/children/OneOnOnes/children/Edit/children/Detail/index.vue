<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description
        </label>
        <FormTextarea id="description" :form="form" field="description" />
      </div>

      <div class="space-y-2">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal">Client</label>
        <ClientSearchSelect id="client" ref="clientSelect" @selected-item="form.client_id = $event.organization_id"
          @clearItem="form.client_id = null" useSlot>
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
            <UserSearchSelect id="leader" ref="leaderSelect" @selected-item="addLeader"
              @clearItem="form.leader_user_id = null" :selected-user-ids="excludedUsers" :label="'Leader'" useSlot>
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
            <UserSearchSelect id="member" ref="memberSelect" @selected-item="addMember" @clearItem="removeMember"
              :selected-user-ids="excludedUsers" :label="'Team Member'" useSlot>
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
          <div class="flex items-center justify-between border border-gray-300 px-3 py-2 rounded-md"
            v-for="observer in observers" :key="observer.user_id">
            <div class="flex items-center gap-x-2">
              <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
                :user="observer" />
              <div class="flex flex-col">
                <p class="text-gray-600 font-base leading-normal">
                  {{ observer.profile?.full_name }}
                </p>
                <p class="text-sm text-gray-500">{{ observer.profile?.role }}</p>
              </div>
            </div>
            <div class="cursor-pointer">
              <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="removeObserver(observer.user_id)" />
            </div>
          </div>
        </div>

        <div class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer"
          @click="showAddObserver = !showAddObserver">
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
          <h6 class="text-gray-700">Add Observer</h6>
        </div>

        <UserSearchSelect v-if="showAddObserver" :label="'Observer'" ref="selectObserver" @selected-item="addObserver"
          :selected-user-ids="excludedUsers" useSlot>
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

      <div class="mt-3 space-y-2">
        <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Frequency</label>
        <Frequency :form="form" />
      </div>

      <div class="mt-3 space-y-2">
        <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Time Slot</label>
        <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'

import { nextTick, ref, watchEffect } from 'vue'
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const clientSelect = ref<typeof ClientSearchSelect | null>(null)
const leaderSelect = ref<typeof UserSearchSelect | null>(null)
const memberSelect = ref<typeof UserSearchSelect | null>(null)
const observers = ref<User[]>([])
const selectObserver: any = ref(null)
const excludedUsers = ref<Array<Number>>([])
const showAddObserver: any = ref(false)

function addLeader(user: User) {
  props.form.leader_user_id = user.user_id
  excludedUsers.value.push(user.user_id)
}

function addMember(user: User) {
  props.form.member_user_id = user.user_id
  excludedUsers.value.push(user.user_id)
}

function removeMember() {
  props.form.member_user_id = null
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
  if (props.form.client) {
    clientSelect.value?.select(props.form.client)
  }

  if (props.form.one_on_one_users) {
    leaderSelect.value?.select(props.form.one_on_one_users.filter((user: { role: string }) => user.role === 'leader')[0])
    memberSelect.value?.select(props.form.one_on_one_users.filter((user: { role: string }) => user.role === 'member')[0])
    observers.value = props.form.one_on_one_users.filter((user: { role: string }) => user.role === 'observer')
  }
})
</script>
