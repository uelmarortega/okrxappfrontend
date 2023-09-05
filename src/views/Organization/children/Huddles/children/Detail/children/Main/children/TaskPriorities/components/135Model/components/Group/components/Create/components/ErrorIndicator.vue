<template>
  <Tooltip ref="tooltip" :triggerElId="triggerElId" placement="left">
    <ul class="text-danger text-left">
      <li v-for="(error, index) in form.errors.all()" :key="index">
        {{ error[0] }}
      </li>
    </ul>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies 
import { ref } from 'vue';

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';

const props = defineProps({
  triggerElId: {
    type: String,
    required: true
  },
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