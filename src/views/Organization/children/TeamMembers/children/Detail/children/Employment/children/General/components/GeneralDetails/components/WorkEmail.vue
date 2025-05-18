<template>
  <div class="mb-6">
    <label class="mb-1 text-gray-600 dark:text-black-400">
      Work Email <span class="text-gray-400 dark:text-black-500">(Primary)</span>
    </label>
    <FormInput
      class="mt-1 w-[200px]"
      :form="form"
      :field="'work_email'"
      :placeholder="'--'"
      :noBorder="true"
      :noPadding="true"
      :readonly="true"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'

//related components
import FormInput from '../../../../../../../components/FormInputVersionTwo.vue'

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<EmploymentProfile>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    work_email: ''
  })
)

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>
