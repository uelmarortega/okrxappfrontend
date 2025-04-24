<template>
  <div class="w-[50%] relative">
    <p class="mb-4 text-gray-600 dark:text-black-400">
      Work Email Address <span class="text-gray-400 dark:text-gray-600">(Primary)</span>
      <FormInput
        :form="form"
        :field="'email'"
        class="w-[300px]"
        :placeholder="'--'"
        :readonly="true"
        :noBorder="true"
        :noPadding="true"
      ></FormInput>
    </p>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted } from 'vue'

//relative components
import FormInput from '../../../../../components/FormInput.vue'

const props = defineProps({
  current_member: {
    type: Object
  }
})

const form = ref<Form>(
  new Form({
    email: ''
  })
)

onMounted(async () => {
  form.value.fill(props.current_member)
})
</script>
