<template>
  <Button @click="$emit('generate')" variant="primary" class="rounded-md" :class="{'opacity-60 cursor-not-allowed': !form.tone}" :disabled="!form.tone || isGenerating">
    <div class="flex items-center">
      <span v-if="!isGenerating">Generate</span>
      <span v-else>Generating...</span>
      <Spinner v-if="isGenerating" color="white" class="inline-block ml-2" />
    </div>
  </Button>
</template>

<script setup lang="ts">
import { Spinner } from 'flowbite-vue'
import Button from '@/components/atomic-design/atoms/Button.vue';

defineProps({
  form: {
    type: Object,
    required: true
  },
  isGenerating: {
    type: Boolean,
    required: true
  }
});

defineEmits(['generate']);
</script> 