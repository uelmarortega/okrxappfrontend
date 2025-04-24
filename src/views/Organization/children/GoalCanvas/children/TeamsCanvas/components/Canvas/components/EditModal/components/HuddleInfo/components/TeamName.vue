<template>
  <div class="space-y-2">
    <label for="huddle_name" class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400">
      Team Name
    </label>
    <FormInput id="team_name" :form="form" field="team_name" />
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