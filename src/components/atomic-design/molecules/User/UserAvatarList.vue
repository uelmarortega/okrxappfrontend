<template>
  <div>
    <ul class="flex flex-wrap py-0 pr-[0.35rem] pl-0 list-none [&>*:not(:first-child)]:-ml-[0.3rem]">
      <li v-for="user in users" :key="user.user_id" @mouseover="hoveredUser = user.user_id"
        @mouseleave="hoveredUser = null">
        <div class="inline-block">
          <div class="relative">
            <div class="relative">
              <UserAvatar :id="`observer_id_${user.user_id}`"
                class="rounded-full hover:ring-2 hover:ring-green-300 hover:z-[1]" :size="32" :user="user" v-tippy="{
                  content: `<span class='capitalize text-sm'>${user.profile?.full_name} </span>`,
                  placement: 'top'
                }" />
              <div v-if="!readonly" v-show="hoveredUser === user.user_id"
                class="absolute -top-1 -right-1 w-[14px] h-[14px] flex items-center justify-center bg-red-500 rounded-full z-10 cursor-pointer"
                @click="remove(user)">
                <Fa :icon="['fal', 'times']" size="xs" class="text-white" />
              </div>
            </div>
          </div>
        </div>
      </li>
      <li v-if="!readonly"
        class="flex items-center justify-center border border-dashed border-gray-300 bg-gray-200 text-gray-600 rounded-full h-7 w-7 hover:cursor-pointer hover:bg-gray-100 hover:text-primary dark:bg-black-600 dark:hover:text-white dark:text-black-400"
        @click="$emit('addUser', $event)" v-tippy="label">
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

const props = defineProps({
  label: String,
  users: {
    type: Array as PropType<User[]>,
    required: true
  },
  max: {
    default: 5
  },
  confirmRemove: {
    type: Boolean
  },
  readonly: {
    type: Boolean,
  },
})

const emits = defineEmits(['remove', 'addUser'])

// state
const hoveredUser = ref<Number | null>(null)

// functions
function remove(user: User) {
  if (props.confirmRemove) {
    /** Confirm remove with Sweet alert*/
    Swal.fire({
      title: 'Are you sure?',
      text: 'Remove Assignee',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Yes, remove it!',
    }).then((result: any) => {
      if (result.isConfirmed) {
        emits('remove', user)
      }
    })
  } else {
    emits('remove', user)
  }
}
</script>
