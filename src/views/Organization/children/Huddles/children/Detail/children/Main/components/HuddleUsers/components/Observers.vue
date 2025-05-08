<template>
  <div>
    <div v-if="!isMinimized" class="flex mb-3">
      <div class="text-slate-400">Observers ({{ memberHuddleUsers.length }})</div>
      <div class="ml-auto">
        <button @click="expanded = !expanded" class="rounded-full h-[25px] w-[25px] bg-white border dark:border-gray-600 dark:bg-black-700 dark:text-black-400">
          <Fa v-if="expanded" :icon="['fal', 'chevron-up']" />
          <Fa v-else :icon="['fal', 'chevron-down']" />
        </button>
      </div>
    </div>
    <Draggable v-show="expanded" class="relative min-h-[50px]" :list="memberHuddleUsers" @sorted="handleSorted"
      :sort="!readonly" group="huddle_users" identifier-field="huddle_user_id">
      <template v-slot:body="{ item }">
        <HuddleUser :isMinimized="isMinimized" :readonly="readonly" :huddle-user="item" :huddle="huddle" :selectable="false" />
      </template>
    </Draggable>

    <AddMembers v-if="!readonly" :huddle="huddle" :role="HuddleUserRole.Observer" :huddleUsers="huddleUsers" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import HuddleUser from './HuddleUser/index.vue'
import AddMembers from './AddMembers.vue'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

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
    .filter((i: any) => i.role == 'observer')
)

// methods
function handleSorted(data: Array<any>) {
  huddleUserStore().sort({
    sort_data: data.map((i: any, index: number) => ({
      huddle_user_id: i.huddle_user_id,
      order: index + 1,
      role: 'observer'
    }))
  })
}
</script>
