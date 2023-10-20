<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Participants</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4">
      Search a group or specify team members to participate during the retrospective
    </h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal"
          >Select from Huddle Group
        </label>
        <div class="flex items-center gap-x-1 border border-gray-300 rounded p-1">
          <div class="flex items-center gap-x-3 bg-gray-200 px-3 py-1.5 rounded cursor-auto">
            <p class="text-[.875rem] font-normal leading-relaxed text-gray-600">Rosabel Ypil</p>
            <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer" />
          </div>
          <div class="flex items-center gap-x-3 bg-gray-200 px-3 py-1.5 rounded cursor-auto">
            <p class="text-[.875rem] font-normal leading-relaxed text-gray-600">Team Sample</p>
            <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer" />
          </div>
        </div>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Individuals
        </label>
        <div
          class="flex items-center justify-between border border-gray-300 px-4 py-3 rounded-md"
          v-for="user in users"
          :key="user.user_id"
        >
          <div class="flex items-center gap-x-2">
            <UserAvatar
              id="retro_user_participant"
              class="text-base font-semibold !text-gray-500"
              :size="35"
              :user="user"
            />
            <div class="flex flex-col">
              <p class="text-gray-600 font-medium leading-normal">{{ user.profile.full_name }}</p>
              <p class="text-sm text-gray-500">{{ user.profile.role }}</p>
            </div>
          </div>
          <div class="cursor-pointer">
            <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" />
          </div>
        </div>
        <div
          class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer"
          @click="showAddMember = !showAddMember"
        >
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
          <h6 class="text-gray-700">Add Member</h6>
        </div>
        <div v-if="showAddMember">
          <FormInput :form="form" field="name" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

import { authStore } from '@/stores/auth'
import { onMounted, ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddMember = ref(false)
const users: any = ref([])

onMounted(() => {
  users.value.push({
    ...authStore().user
  })
})
</script>
