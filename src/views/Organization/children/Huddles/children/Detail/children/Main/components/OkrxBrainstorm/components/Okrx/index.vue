<template>
  <div>
    <ObjectiveStatement :okrx="okrx"/>
  </div>
</template>
<script setup lang="ts">
// relative components
import ObjectiveStatement from './components/ObjectiveStatement.vue';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})
</script>