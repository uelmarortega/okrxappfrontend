<template>
  <div class="space-y-2">
    <label for="huddle_name" class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400">
      Huddle Name
    </label>
    <FormInput :form="form" field="name" :placeholder="'Huddle Title'" />
  </div>
</template>
<script setup lang="ts">
//related components 
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>