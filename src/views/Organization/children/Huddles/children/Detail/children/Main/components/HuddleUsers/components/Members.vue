<template>
  <div>
    <div v-if="!isMinimized" class="flex mb-3">
      <div class="text-slate-400 dark:text-black-400">Members ({{ memberHuddleUsers.length }})</div>
      <div class="ml-auto">
        <button @click="expanded = !expanded" class="rounded-full h-[25px] w-[25px] bg-white border dark:border-gray-600 dark:bg-black-700 dark:text-black-400">
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>

    <ControlViewLabel />
    <Draggable v-show="expanded" class="relative min-h-[50px]" :list="memberHuddleUsers" @sorted="handleSorted"
      :sort="!readonly"
      group="huddle_users" identifier-field="huddle_user_id">
      <template v-slot:body="{ item }">
        <HuddleUser :isMinimized="isMinimized" :readonly="readonly" :huddle-user="item" :huddle="huddle" />
      </template>
    </Draggable>

    <AddMembers v-if="!readonly" :huddle="huddle" :role="HuddleUserRole.Member" :huddleUsers="huddleUsers" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { authStore } from '@/stores/auth'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { sessionStore } from '@/stores/session/session'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import ControlViewLabel from '@/components/atomic-design/organisms/SessionControls/components/ControlViewLabel.vue'

// relative components
import HuddleUser from './HuddleUser/index.vue'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'
import AddMembers from './AddMembers.vue'

const props = defineProps({
  huddleUsers: {
    type: Array<any>,
    required: true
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

// state
const expanded = ref(true)

// computed
const memberHuddleUsers: any = computed(() =>
  props.huddleUsers
    .filter((i: any) => i.role != 'observer')
)
const auth = computed(() => authStore().user)

// methods
function handleSorted(data: Array<any>) {
  huddleUserStore().sort({
    sort_data: data.map((i: any, index: number) => ({
      huddle_user_id: i.huddle_user_id,
      order: index + 1,
      role: i.role == 'observer' ? 'member' : i.role
    }))
  })
}

onMounted(() => {
  const authHuddleUser: any = memberHuddleUsers.value.find(
    (i: any) => i.user_id === auth?.value?.user_id
  )

  sessionStore().reset()
  if (sessionStore().meta?.current_user_id == null) {
    if (sessionStore().currentSession?.status == SessionStatus.InProgress) {
      sessionStore().setMeta({
        current_user_id: memberHuddleUsers.value[0]?.user_id
      })
    } else {
      sessionStore().setMeta({
        current_user_id: authHuddleUser?.user_id || memberHuddleUsers.value[0]?.user_id
      })
    }
  }
})
</script>
