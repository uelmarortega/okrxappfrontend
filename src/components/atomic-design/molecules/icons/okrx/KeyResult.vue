<template>
  <KeyResultVue :id="id" />
  <Tooltip ref="tooltip"
    :triggerElId="id" placement="top">
    <span class="whitespace-nowrap">
      Key Result
    </span>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies
import { getCurrentInstance, computed } from "vue";

// atoms
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import KeyResultVue from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'; 

// computed
const id = computed(() => 'icon'+getCurrentInstance()?.uid)
</script>