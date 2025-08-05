<template>
  <div>
    <div v-if="user && !isMinimized" @click="() => {
      if (!selectable) return
      userSelector.selectUser(true)
    }
      " :class="computedClass" class="border bg-white items-center ease-in-out duration-100 relative hover:shadow-md dark:bg-black-700 dark:border-gray-600">
      <div v-if="userSelector.inControlView.value" class="absolute top-[1px] left-[1px]"
        v-tippy="{ content: 'In Control View' }">
        <ControlIcon class="warning h-[15px]" />
      </div>

      <div>
        <div class="relative">
          <Webrtc :huddle-user="huddleUser" />
          <UserAvatar :user="user" :size="avatarSize" />
          <div v-tippy="huddleUser.role === HuddleUserRole.Leader ? 'Leader' : 'Secondary Leader'"
            v-if="huddleUser.role === HuddleUserRole.Leader || huddleUser.role === HuddleUserRole.SecondaryLeader"
            class="absolute w-[12px] h-[12px] bg-white rounded-full top-0 right-[-4px]">
            <Fa :icon="['fal', 'flag']" :class="huddleUser.role === HuddleUserRole.Leader ? 'text-success' : ''"
              class="text-[10px] absolute-center"></Fa>
          </div>
        </div>
      </div>
      <div class="ml-3 grow relative h-[42px]">
        <div class="relative h-[21px] mb-1">
          <div class="absolute w-full flex items-center">
            <div v-tippy="user.profile?.full_name" class="font-medium grow text-ellipsis whitespace-nowrap overflow-hidden dark:text-white">
              {{ user.profile?.full_name }}
            </div>
            <BirdProfileIcon class="hover:opacity-100" :class="{'opacity-40' : !isDark}" height="h-4" :user="user" />
            <LoveLanguageIcon height="h-4" :user="user" />
            <div v-if="hasPermission(huddleUser)" class="ml-1">
              <Options :huddleUser="huddleUser" :hasPermission="!readonly" />
            </div>
          </div>
        </div>
        <div class="flex h-[18px] relative">
          <div class="grow text-slate-400 text-[.7rem] relative">
            <div class="flex items-center">
              <div class="absolute text-ellipsis whitespace-nowrap overflow-hidden left-0 right-[65px]"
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
    </div>
    <MinimizedViewVue :huddleUser="huddleUser" :user="user" :selectable="selectable" :huddle="huddle" :readonly="readonly" v-else-if="user" />
    <MuteUnMute :huddleUser="huddleUser" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { endOfDay, isWithinInterval, startOfDay } from 'date-fns'

// composables
import useUserSelector from '@/composables/utils/Session/useUserSelector'

// store
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'
import { userLeaveStore } from '@/stores/user_leave'
import { useThemeStore } from '@/stores/theme/theme';

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'
import BirdProfileIcon from '@/components/atomic-design/molecules/User/BirdProfileIcon.vue'
import LoveLanguageIcon from '@/components/atomic-design/molecules/User/LoveLanguageIcon.vue'
import LeaveStatusIcon from '@/components/atomic-design/molecules/User/LeaveStatusIcon.vue'

// relative components
import Timer from './components/Timer.vue'
import Options from './components/Options/index.vue'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'
import Webrtc from './components/Webrtc.vue'
import MinimizedViewVue from './components/MinimizedView.vue'
import MuteUnMute from './components/MuteUnMute.vue'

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
  readonly: {
    type: Boolean
  },
  isMinimized: {
    type: Boolean
  },
})

// computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id)
)
const isDark = computed(() => useThemeStore().theme === "dark")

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
const avatarSize = 32
const computedClass = computed(() => {
  let class_string = 'p-2 rounded flex '

  if (userSelector.value.isSelectedInControlView.value) {
    class_string += ' shadow-md'
    class_string += ' border-warning border-l-4'
  } else if (userSelector.value.isSelected.value) {
    class_string += ' shadow-md'
    class_string += ' border-primary border-l-4 dark:border-white dark:border-l-4'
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
