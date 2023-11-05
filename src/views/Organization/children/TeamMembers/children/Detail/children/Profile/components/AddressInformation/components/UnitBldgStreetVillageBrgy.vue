<template>
  <div class="w-[50%]">
    <p class="mb-1 text-gray-600">Unit / Bldg / Street / Village / Brgy</p>
    <FormInput
      :form="form"
      :field="'street_address'"
      :placeholder="'--'"
      :noBorder="true"
      :noPadding="true"
      class="pr-2"
    ></FormInput>
  </div>
</template>
<script setup lang="ts">
//npm
import { onMounted, ref } from 'vue'

//relative component
import FormInput from '@/views/Organization/children/TeamMembers/children/Detail/components/FormInput.vue'

const props = defineProps({
  current_address: {
    type: Object,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    street_address: ''
  })
)

onMounted(async () => {
  if (props.current_address?.street_address) {
    form.value.fill(props.current_address)
  }
})
</script>
