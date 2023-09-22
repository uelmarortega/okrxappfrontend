<template>
  <ul class="text-danger text-left">
    <li v-for="(error, index) in form.errors.all()" :key="index">
      {{ error[0] }}
    </li>
  </ul>
</template>
<script setup lang="ts">
// npm dependencies 
import { ref } from 'vue';

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
})

const tooltip: any = ref(null)

defineExpose({
  show() {
    tooltip.value.show()
  }
})
</script>