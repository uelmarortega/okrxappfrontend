<template>
  <div class="text-base flex items-center w-full" v-tippy="{ content: `${membersCount} Members` }">
    <span class="text-primary font-bold mr-1">{{ `${membersCount}` }}</span> <span
      class="text-gray-500 text-ellipsis whitespace-nowrap overflow-hidden">
      Members
    </span>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

//type
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'


const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  isMinimized: {
    type: Boolean
  },
})

const membersCount = computed(() => {
  const members = huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id).sort((a: any, b: any) => a.order - b.order)
  return members.filter((i: any) => i.role != 'observer').length
})
</script>