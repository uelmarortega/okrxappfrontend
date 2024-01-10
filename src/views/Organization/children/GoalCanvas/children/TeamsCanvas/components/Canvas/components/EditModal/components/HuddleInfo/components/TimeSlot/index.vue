<template>
    <div>
        <Time :form="form" />
        <div class="mt-2">
          <YesNoToggle v-model="form.start_automatically" />
          <span class="ml-1 text-gray-500 font-[400] text-sm">Automatically start huddle on the scheduled time</span>
        </div>
      </div>
  </template>
  <script setup lang="ts">
  // common components
  import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'

  //local components
  import Time from './components/Time.vue'

  
  defineProps({
    form: {
      type: Object,
      required: true
    },
  })
  
  
 </script>
  