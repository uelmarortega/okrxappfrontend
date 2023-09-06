<template>
  <XFactor :id="id" />
  <Tooltip ref="tooltip"
    :triggerElId="id" placement="top">
    <span class="whitespace-nowrap">
      {{ text }}
    </span>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies
import { getCurrentInstance, computed } from "vue";

// atoms
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import XFactor from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'; 

const props = defineProps({
  text: {
    type: String,
    default: 'XFactor'
  }
})

// computed
const id = computed(() => 'icon'+getCurrentInstance()?.uid)
</script>