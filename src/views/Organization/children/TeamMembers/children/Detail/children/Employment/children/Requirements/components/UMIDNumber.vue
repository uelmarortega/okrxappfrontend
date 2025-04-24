<template>
  <div class="mb-5">
    <label class="mb-1 text-gray-600 dark:text-black-400"> UMID Number </label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-[9px]" />
      </div>
      <FormInput
        class="mt-1 w-[200px]"
        :form="form"
        :field="'umid'"
        :placeholder="'--'"
        :noBorder="true"
        :noPadding="true"
        @change="updateRequirement"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormInput from '@/views/Organization/children/TeamMembers/children/Detail/components/FormInput.vue'
//type
import type { EmploymentRequirement } from '@/types/Employment/EmploymentRequirement'

//store
import { employmentRequirementStore } from '@/stores/employment/employment_requirement'

const props = defineProps({
  employment_requirement: {
    type: Object as PropType<EmploymentRequirement>,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    umid: ''
  })
)

function updateRequirement() {
  employmentRequirementStore().patch(
    props.employment_requirement?.employment_requirement_id,
    form.value
  ).then(() => {
    useToast().success('UMID has been updated successfully.',{position: 'top-right'})
  }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
}

onMounted(async () => {
  if (props.employment_requirement) {
    form.value.fill(props.employment_requirement)
  }
})
</script>
