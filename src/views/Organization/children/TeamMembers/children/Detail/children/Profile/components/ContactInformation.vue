<template>
  <div>
    <div class="mb-4 pb-4 border-b-[1px] text-sm">
      <p class="text-gray-800 mb-4" style="font-size: 15px">Contact Information</p>
      <div class="w-full flex b-3">
        <div class="w-[50%] position-relative">
          <p class="mb-4 text-gray-600">
            Work Email Address <span class="text-gray-400">(Primary)</span>
            <FormInput :form="form" :field="field" class="w-[300px]"  :placeholder="'--'"></FormInput>
          </p>
        </div>
        <div class="w-[50%] position-relative">
          <p class="mb-1 text-gray-600">
            Personal Email Address <span class="text-gray-400">(Optional)</span>
            <FormInput :form="form" :field="field" class="w-[300px]"  :placeholder="'--'"></FormInput>
          </p>
        </div>
      </div>
      <div class="w-full flex mb-3">
        <div class="w-[50%] position-relative">
          <p class="mb-1 text-gray-600">
            Mobile Number
            <span class="text-sm text-gray-400">(press enter to update)</span>
            <VueTelInput v-model="phone"></VueTelInput>
          </p>
        </div>
        <div class="w-[50%]">
          <div class="position-relative">
            <p class="mb-1 text-gray-600">
              Phone Number
              <span class="text-gray-400">(Optional)</span>
              <FormInput :form="form" :field="field" class="w-[300px]" :placeholder="'--'"></FormInput>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
//npm
import { ref } from 'vue';

import { VueTelInput } from 'vue3-tel-input'
import 'vue3-tel-input/dist/vue3-tel-input.css'

//components
import FormInput from './FormInput.vue';


const form = ref({
  first_name:'',
  mobile:''
})

const phone= ref(null)


const field = ref('first name')

</script>