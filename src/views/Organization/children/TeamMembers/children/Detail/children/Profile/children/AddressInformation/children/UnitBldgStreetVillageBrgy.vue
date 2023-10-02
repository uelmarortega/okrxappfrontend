<template>
   
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">
            Unit / Bldg / Street / Village / Brgy
          </p>
          <FormInput :form="form" :field="field" :placeholder="'--'"></FormInput>
        </div>
   
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//relative component
import FormInput from '../../../components/FormInput'




const form = ref({
    first_name:''
})

const field = ref('first_name')
</script>