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
          <CheckBox :checked="true">
            Auto-generate room name format after selecting the participants
          </CheckBox>
        </div>
      </div>

      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description
        </label>
        <Textarea id="description" v-model="form.description" />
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
              @selected-item="form.leader_user_id = $event.user_id"
              @clearItem="form.leader_user_id = null"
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
              @selected-item="form.member_user_id = $event.user_id"
              @clearItem="form.member_user_id = null"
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
        <div class="flex items-center gap-x-2" v-if="observers.length" v-for="observer in observers">
          <UserAvatar
            id="one_on_one_observer"
            class="text-base font-semibold !text-gray-500"
            :size="35"
            :user="observer"
          />
          <div class="flex flex-col">
            <p class="text-gray-600 font-medium leading-normal">
              {{ observer.profile.full_name }}
            </p>
            <p class="text-sm text-gray-500">{{ observer.profile.role }}</p>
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
          ref="searchSelect"
          @selected-item="addObserver"
          :selected-user-ids="observers.map((observer) => observer.user_id)"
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
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import { nextTick, ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddObserver: any = ref(false)
const observers: any = ref([])
const selectObserver: any = ref(null)

function addObserver(user: any) {
  observers.value.push(user)
  props.form.observers = user.user_id

  nextTick(() => {
    //clear search result
    selectObserver.value.clear()
  })
}
</script>
