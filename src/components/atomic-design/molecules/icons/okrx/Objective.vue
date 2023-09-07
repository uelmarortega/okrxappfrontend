<template>
  <ObjectiveVue :id="id" />
  <Tooltip ref="tooltip"
    :triggerElId="id" placement="top">
    <span class="whitespace-nowrap">
      Objective
    </span>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies
import { getCurrentInstance, computed } from "vue";

// atoms
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import ObjectiveVue from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'; 

// computed
const id = computed(() => 'icon'+getCurrentInstance()?.uid)
</script>