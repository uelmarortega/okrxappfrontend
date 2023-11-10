<template>
  <div @click="navigate" class="cursor-pointer flex items-center font-semibold text-gray-600">
    <div class="px-6 flex grow items-center">
      <div
        :class="isActive ? 'border-primary text-primary' : isDone ? 'bg-primary text-white' : ''"
        class="border rounded-full h-[30px] w-[30px] relative mr-3"
      >
        <div class="absolute-center">
          <span v-if="!isDone">1</span>
          <span v-else>
            <Fa :icon="['fas', 'check']" />
          </span>
        </div>
      </div>
      <div :class="isActive || isDone ? 'text-primary' : ''">Introduction</div>
      <div class="ml-auto">
        <span> 0 of 5 </span>
        <span class="text-gray-500"> answers </span>
      </div>
    </div>
    <div>
      <img src="@/assets/images/shapes/arrow-right.svg" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { Session } from '@/types/Session/Session';
import { sessionStore } from '@/stores/session/session';

const props = defineProps({
  index: {
    type: Number,
    required: true
  },
  currentStepIndex: {
    type: Number,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const isActive = computed(() => props.index == props.currentStepIndex)
const isDone = computed(() => props.index < props.currentStepIndex)

// functions
function navigate() {
  sessionStore().setMeta({
    current_page: 'retrospective.introduction'
  })
}
</script>
