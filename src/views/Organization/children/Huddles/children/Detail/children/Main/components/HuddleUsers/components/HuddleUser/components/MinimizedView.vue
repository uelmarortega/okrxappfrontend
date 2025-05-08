<template>
  <Popper ref="popper" trigger="click-to-toggle" placement="right"
    :popperProps="{ class: 'shadow-lg rounded z-20 bg-white' }">
    <template #trigger>
      <div v-if="user" @click="() => {
        if (!selectable) return
        userSelector.selectUser(true)
      }
        " :class="computedClass"
        class="border bg-white items-center ease-in-out duration-100 relative hover:shadow-md">
        <div v-if="userSelector.inControlView.value" class="absolute top-[1px] left-[1px]"
          v-tippy="{ content: 'In Control View' }">
          <ControlIcon class="warning h-[15px]" />
        </div>

        <div>
          <div class="relative">
            <Webrtc :huddle-user="huddleUser" />
            <UserAvatar :user="user" :size="40" />
            <div v-tippy="huddleUser.role === HuddleUserRole.Leader ? 'Leader' : 'Secondary Leader'"
              v-if="huddleUser.role === HuddleUserRole.Leader || huddleUser.role === HuddleUserRole.SecondaryLeader"
              class="absolute w-[12px] h-[12px] bg-white rounded-full top-0 right-[-4px]">
              <Fa :icon="['fal', 'flag']" :class="huddleUser.role === HuddleUserRole.Leader ? 'text-success' : ''"
                class="text-[10px] absolute-center"></Fa>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template #default>
      <div v-if="user" class="p-3 grow relative rounded border dark:bg-black-600 dark:border-gray-600">
        <div class="relative mb-1">
          <div class="max-w-[300px] flex items-center">
            <div class="mr-2 font-medium grow text-ellipsis whitespace-nowrap overflow-hidden dark:text-white">
              {{ user.profile?.full_name }}
            </div>
            <BirdProfileIcon class="opacity-40 hover:opacity-100" height="h-4" :user="user" />
            <LoveLanguageIcon height="h-4" :user="user" />
            <div v-if="hasPermission(huddleUser)" class="ml-1">
              <Options :huddleUser="huddleUser" :hasPermission="!readonly" />
            </div>
          </div>
        </div>
        <div class="flex h-[18px] relative">
          <div class="grow text-slate-400 text-[.7rem] relative">
            <div class="flex items-center">
              <div class="mr-2 w-[200px] text-ellipsis whitespace-nowrap overflow-hidden dark:text-black-400"
                v-tippy="{ content: `${user.profile?.role || 'Unassigned'}`, placement: 'top' }">
                {{ user.profile?.role || 'Unassigned' }}
              </div>
              <div class="flex ml-auto space-x-1">
                <LeaveStatusIcon v-if="latest_user_leave" :leave_type="latest_user_leave.type" />
                <Timer :huddleUser="props.huddleUser" :huddle="huddle" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { endOfDay, isWithinInterval, startOfDay } from 'date-fns'

// composables
import useUserSelector from '@/composables/utils/Session/useUserSelector'

// store
import { authStore } from '@/stores/auth'
import { userLeaveStore } from '@/stores/user_leave'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { Huddle } from '@/types/Huddle/Huddle'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'
import BirdProfileIcon from '@/components/atomic-design/molecules/User/BirdProfileIcon.vue'
import LoveLanguageIcon from '@/components/atomic-design/molecules/User/LoveLanguageIcon.vue'
import LeaveStatusIcon from '@/components/atomic-design/molecules/User/LeaveStatusIcon.vue'
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import Timer from './Timer.vue'
import Options from './Options/index.vue'
import Webrtc from './Webrtc.vue'
import type { User } from '@/types/User/User'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  selectable: {
    type: Boolean,
    default: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  user: {
    type: Object as PropType<User>,
    required: true
  },
  readonly: {
    type: Boolean
  },
})

// computed
const latest_user_leave = computed(() => {
  const leave_entry = userLeaveStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id)
  if (leave_entry) {
    const start = startOfDay(new Date(leave_entry.start_date))
    const end = endOfDay(new Date(leave_entry.end_date))
    if (isWithinInterval(new Date(), { start: start, end: end })) {
      return leave_entry
    }
  }

  return null
})

const userSelector = computed(() => useUserSelector(props.huddleUser.user_id))
const computedClass = computed(() => {
  let class_string = 'inline-block rounded-full'

  if (userSelector.value.isSelectedInControlView.value) {
    class_string += ' shadow-md'
    class_string += ' ring-2 ring-warning'
  } else if (userSelector.value.isSelected.value) {
    class_string += ' shadow-md'
    class_string += ' ring-2 ring-primary'
  }

  if (props.selectable) {
    class_string += ' cursor-pointer'
  }

  return class_string
})

function hasPermission(huddle_user: HuddleUser) {
  return (authStore().user?.user_id === huddle_user.user_id) || !props.readonly
}
</script>
