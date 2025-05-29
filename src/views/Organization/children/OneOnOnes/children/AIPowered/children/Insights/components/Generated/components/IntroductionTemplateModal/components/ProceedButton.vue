<template>
  <div class="relative inline-block">
    <button
      @click="$emit('start-session')"
      type="button"
      :disabled="(view === 'templates' && !selectedTemplate) || (view === 'insights' && !generatedTemplate)"
      :class="[
        'px-3 py-2 text-base font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
        ((view === 'templates' && selectedTemplate) || (view === 'insights' && generatedTemplate))
          ? 'text-white border border-[#4D11F6] bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer'
          : 'text-white border border-[#4D11F6] bg-[#4D11F6] cursor-not-allowed opacity-60'
      ]"
    >
      <span>Proceed to Session</span>
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>

    <SessionPopupInfo description="Click the button above to start the session!" v-if="isVisible && ((view === 'templates' && selectedTemplate) || (view === 'insights' && generatedTemplate))">
      <template #icon>
        <Fa :icon="['fal', 'chevron-up']" class="text-white relative inline-flex h-3 w-3" @click="$emit('hide-popover')"
          v-tippy="'Close'" />
      </template>
    </SessionPopupInfo>
  </div>
</template>

<script setup lang="ts">
import { type PropType } from 'vue';
import type { Template } from '../index.vue';
import SessionPopupInfo from '../../../../SessionPopupInfo.vue';


defineProps({
  selectedTemplate: {
    type: Object as PropType<Template | null>,
    default: null
  },
  generatedTemplate: {
    type: String as PropType<string | null>,
    default: null
  },
  isVisible: {
    type: Boolean,
    default: true
  },
  view: {
    type: String,
    default: 'templates',
    required: true
  }
});

defineEmits(['start-session', 'hide-popover']);
</script> 