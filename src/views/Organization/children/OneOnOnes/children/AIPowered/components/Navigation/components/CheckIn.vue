<template>
  <div @click="navigate" class="cursor-pointer flex items-center font-semibold text-gray-600">
    <div class="px-6 flex grow items-center">
      <div :class="isActive ? 'border-primary text-primary' : isDone ? 'bg-primary text-white' : ''"
        class="border rounded-full h-[30px] w-[30px] relative mr-3">
        <div class="absolute-center">
          <span v-if="!isDone">1</span>
          <span v-else>
            <Fa :icon="['fas', 'check']" />
          </span>
        </div>
      </div>

      <div :class="isActive || isDone ? 'text-primary' : ''">Check-In & Pre-meeting Insights</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// stores
import { sessionStore } from '@/stores/session/session'

// types
import type { Session } from '@/types/Session/Session'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  currentStepIndex: {
    type: Number,
    required: true
  },
})

const isActive = computed(() => props.index == props.currentStepIndex)
const isDone = computed(() => props.index < props.currentStepIndex)

function navigate() {

}


</script>