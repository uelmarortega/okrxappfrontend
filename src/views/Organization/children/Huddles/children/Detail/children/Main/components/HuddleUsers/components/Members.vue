<template>
  <div>
    <div class="flex mb-3">
      <div class="text-slate-400">Members ({{ memberHuddleUsers.length }})</div>
      <div class="ml-auto">
        <button
          @click="expanded = !expanded"
          class="rounded-full h-[25px] w-[25px] bg-white border"
        >
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>

    <ControlViewLabel />
    <Draggable
      v-show="expanded"
      class="relative min-h-[50px]"
      :list="memberHuddleUsers"
      @sorted="handleSorted"
      group="huddle_users"
      identifier-field="huddle_user_id"
    >
      <template v-slot:body="{ item }">
        <HuddleUser :huddle-user="item" :huddle="huddle" />
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// store
import { authStore } from '@/stores/auth'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { sessionStore } from '@/stores/session/session'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import ControlViewLabel from '@/components/atomic-design/organisms/SessionControls/components/ControlViewLabel.vue'

// relative components
import HuddleUser from './HuddleUser/index.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import type { Huddle } from '@/types/Huddle/Huddle'

const props = defineProps({
  huddleUsers: {
    type: Array<any>,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const expanded = ref(true)

// computed
const memberHuddleUsers: any = computed(() =>
  props.huddleUsers
    .filter((i: any) => i.role != 'observer')
    .sort((a: any, b: any) => a.order - b.order)
)
const auth = computed(() => authStore().user)

// functions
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

  if (sessionStore().currentSession?.status != SessionStatus.InProgress) {
    if (authHuddleUser) {
      sessionStore().setMeta({
        current_user_id: authHuddleUser.user_id
      })
    } else if (props.huddleUsers.length > 0) {
      sessionStore().setMeta({
        current_user_id: memberHuddleUsers.value[0]?.user_id
      })
    }
  }
})
</script>
