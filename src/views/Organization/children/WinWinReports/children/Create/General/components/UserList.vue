<template>
  <div>
    <ul class="flex py-0 pr-[0.35rem] pl-0 list-none [&>*:not(:first-child)]:-ml-[0.3rem]">
      <li
        v-for="user in userList"
        :key="user.user.user_id"
        @mouseover="hoveredUser = user.user.user_id"
        @mouseleave="hoveredUser = null"
      >
        <div class="inline-block">
          <div class="relative">
            <div class="relative">
              <UserAvatar
                :id="`observer_id_${user.user.user_id}`"
                class="rounded-full hover:ring-2 hover:ring-green-300 hover:z-[1]"
                :size="32"
                :user="user.user"
                v-tippy="{
                  content: `<span class='capitalize text-sm'>${user.user?.profile?.full_name} </span>`,
                  placement: 'top'
                }"
              />
              <div
                v-show="hoveredUser === user.user.user_id"
                class="absolute -top-1 -right-1 w-[14px] h-[14px] flex items-center justify-center bg-red-500 rounded-full z-10 cursor-pointer"
                @click="$emit('remove', user.user)"
              >
                <Fa :icon="['fal', 'times']" size="xs" class="text-white" />
              </div>
              <Tooltip ref="tooltip" :triggerElId="`observer_id_${user.user.user_id}`" placement="bottom" size="sm"
                class="w-fit whitespace-nowrap !px-1">
                <span class="capitalize">
                  {{ user.user?.profile?.full_name }}
                </span>
              </Tooltip>
            </div>
          </div>
        </div>
      </li>
      <li
        class="flex items-center justify-center border border-dashed border-gray-300 bg-gray-200 text-gray-600 rounded-full h-7 w-7 hover:cursor-pointer hover:bg-gray-100 hover:text-primary"
        @click="$emit('addUser', $event)"
        v-tippy="'Add Observer'"
      >
        <Fa :icon="['fal', 'plus']" />
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
// components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//vue
import { ref, type PropType } from 'vue'

import { type User } from '@/types/User/User'

defineProps({
  label: String,
  userList: {
    type: Array as PropType<Array<{ user: User }>>,
    required: true
  },
  max: {
    default: 5
  }
})

const hoveredUser = ref<Number | null>(null)
</script>
