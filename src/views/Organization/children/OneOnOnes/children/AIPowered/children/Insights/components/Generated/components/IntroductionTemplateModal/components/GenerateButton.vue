<template>
  <Button @click="$emit('generate')" variant="primary" class="rounded-md" :class="{'opacity-60 cursor-not-allowed': !form.tone}" :disabled="!form.tone">
    <div class="flex items-center">
      Generate
    </div>
  </Button>
</template>

<script setup lang="ts">
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
});

defineEmits(['generate']);
</script> 