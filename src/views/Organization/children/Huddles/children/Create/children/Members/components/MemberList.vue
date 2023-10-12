<template>
  <div class="space-y-4">
    <div
      class="flex justify-between p-2 border border-gray-200 rounded-md"
      v-for="member in members"
    >
      <div class="flex items-start gap-x-2">
        <UserAvatar
          id="huddle-members"
          class="bg-[#f3f4f7] text-base font-semibold !text-gray-500"
          :size="42"
          :user="member"
        />
        <div>
          <p class="text-gray-900 font-semibold leading-normal">
            {{ member.profile.full_name }}
            <span class="text-gray-500 text-sm" v-if="member.user_id === authStore().user.user_id">
              (You)
            </span>
          </p>
          <p class="text-sm text-gray-500">
            {{ member.profile.role }}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-x-2 self-end">
        <Fa :icon="['fal', 'clock']" class="text-gray-500" />
        <p class="text-gray-500 text-sm">2 mins</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { authStore } from '@/stores/auth'
import { userStore } from '@/stores/user'
import { onMounted, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Array,
    required: true
  }
})

const members = ref([])

onMounted(() => {
  let authMember = userStore().entries.find((i) => i.user_id == props.modelValue[0].user_id)

  members.value.push(authMember)
})
</script>
