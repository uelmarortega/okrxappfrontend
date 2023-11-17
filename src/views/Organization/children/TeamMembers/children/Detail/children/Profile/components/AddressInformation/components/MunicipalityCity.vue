<template>
  <div class="w-[50%]">
    <p class="mb-1 text-gray-600">Municipality / City</p>
    <FormInput
      :form="form"
      :field="field"
      class="w-[300px]"
      :placeholder="'--'"
      :noBorder="true"
      :noPadding="true"
    ></FormInput>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue'

//relative component
import FormInput from '../../../../../components/FormInput.vue'

const form = ref({
  municipality_city: ''
})

const field = ref('municipality_city')
</script>
