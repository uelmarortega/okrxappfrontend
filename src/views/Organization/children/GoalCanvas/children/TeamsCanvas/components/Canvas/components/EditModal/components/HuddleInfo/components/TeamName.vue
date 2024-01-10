<template>
   <div class="space-y-2">
     <label for="huddle_name" class="text-sm leading-normal text-gray-700 font-bold">
          Team Name
     </label>
     <FormInput id="team_name" :form="form" field="team_name" />  
   </div>
</template>
<script setup lang="ts">
//related components 
import FormInput from './FormInput.vue'

defineProps({
    form:{
        type: Object,
        required: true
    }
})
</script>