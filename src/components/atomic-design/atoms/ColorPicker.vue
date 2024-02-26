<template>
  <Sketch v-model="color" />
</template>
<script setup lang="ts">
// npm dependencies
import { Sketch } from '@ckpack/vue-color';
import { ref, watch } from 'vue';

const emits = defineEmits(['update:modelValue'])

// refs
const color: any = ref('#fff');

watch(() => color.value, () => {
  var hex8 = color.value.hex8

  if (hex8) {
    if (hex8.substring(7).toLowerCase() != 'ff') {
      emits('update:modelValue', hex8)
    } else {
      emits('update:modelValue', color.value.hex)
    }
  }
  console.log(
    color.value
  )
})
</script>