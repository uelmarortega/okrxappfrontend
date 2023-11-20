<template>
  <div
    v-if="user"
    @click="
      () => {
        if (!selectable) return
        userSelector.selectUser()
      }
    "
    :class="
      (userSelector.isSelectedInControlView.value
        ? 'border-warning border-l-4 shadow-md'
        : userSelector.isSelected.value
        ? 'border-primary border-l-4 shadow-md'
        : '') + (selectable ? ' cursor-pointer' : '')
    "
    class="p-2 rounded border bg-white flex items-center ease-in-out duration-100 hover:shadow-md relative"
  >
    <div
      v-if="userSelector.inControlView.value"
      class="absolute top-[1px] left-[1px]"
      v-tippy="{ content: 'In Control View' }"
    >
      <ControlIcon class="warning h-[15px]" />
    </div>

    <UserAvatar :user="user" :size="32" />
    <div class="ml-3 grow relative h-[42px]">
      <div class="relative h-[21px]">
        <div class="absolute w-full flex">
          <div class="font-medium grow text-ellipsis whitespace-nowrap overflow-hidden">
            {{ user.profile?.full_name }}
          </div>
          <div>
            <Options :huddleUser="huddleUser" />
          </div>
        </div>
      </div>
      <div class="flex h-[18px] relative">
        <div class="grow text-slate-400 text-sm relative">
          <div class="absolute w-full text-ellipsis whitespace-nowrap overflow-hidden">
            {{ user.profile?.role || 'Unassigned' }}
          </div>
        </div>
        <div class="pl-4">
          <Timer :huddleUser="props.huddleUser" :huddle="huddle" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// composables
import useUserSelector from '@/composables/utils/Session/useUserSelector'

// store
import { userStore } from '@/stores/user'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'

// relative components
import Timer from './components/Timer.vue'
import Options from './components/Options/index.vue'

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
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.huddleUser.user_id)
)
const userSelector = computed(() => useUserSelector(props.huddleUser.user_id))

// states
</script>
