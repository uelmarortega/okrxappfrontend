<template>
  <div></div>
</template>
<script setup lang="ts">
import type { Okrx } from '@/types/Okrx/Okrx';
import { type PropType } from 'vue';

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})
</script>