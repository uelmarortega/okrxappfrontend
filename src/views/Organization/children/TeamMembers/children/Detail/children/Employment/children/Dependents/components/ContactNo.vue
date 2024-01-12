<template>
  <FormInput
    class="mt-1 w-[170px]"
    :form="form"
    :field="'contact_no'"
    :placeholder="'--'"
    :noBorder="true"
    :noPadding="true"
    @change="updateEmploymentDependent"
  />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related component
import FormInput from '../../../../../components/FormInput.vue'

//type
import type { EmploymentDependent } from '@/types/Employment/EmploymentDependent'

//store
import { employmentDependentStore } from '@/stores/employment/employment_dependents'

const props = defineProps({
  employmentDependent: {
    type: Object as PropType<EmploymentDependent>,
    required: true
  }
})

const emits = defineEmits(['showSpiner'])

const form = ref<Form>(
  new Form({
    contact_no: ''
  })
)

function updateEmploymentDependent() {
  emits('showSpiner', true)
  employmentDependentStore()
    .patch(props.employmentDependent?.employment_dependent_id, form.value)
    .then(() => {
      emits('showSpiner', false)
      useToast().success('Dependent has been updated successfully.',{position: 'top-right'})
    })
}

onMounted(async () => {
  form.value.fill(props.employmentDependent)
})
</script>
