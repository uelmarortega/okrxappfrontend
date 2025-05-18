<template>
  <label class="mb-1 text-gray-600 dark:text-black-400">Resignation Type</label>
  <div class="flex flex-row">
    <div class="flex items-center relative" v-if="form.busy">
      <spinner class="absolute left-[-21px] bottom-2" />
    </div>
    <FormSelect
      :size="'sm'"
      :options="useMemberUtility().resignationType"
      :style="2"
      :model-value="form.resignation_type"
      :for="'resignation_type'"
      :widthSize="'w-[200px] px-[2px]'"
      @update:modelValueFormSelect="updateEmploymentOffboarding"
      :disabled="!usePermission().hasPermission('Team Members.update-all')"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormSelect from '../../../../../components/FormSelect.vue'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//type
import type { EmploymentOffboarding } from '@/types/Employment/EmploymentOffboarding'
//store
import { employmentOffboardingStore } from '@/stores/employment/employment_offboarding'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  employmentOffboarding: {
    type: Object as PropType<EmploymentOffboarding>,
    default: null
  }
})
const form = ref<Form>(
  new Form({
    resignation_type: null
  })
)

function updateEmploymentOffboarding(value: any) {
  if (value.for === 'resignation_type') {
    form.value.resignation_type = value.value
    employmentOffboardingStore().patch(
      props.employmentOffboarding?.employment_offboarding_id,
      form.value
    ).then(() => {
      useToast().success('Resignation has been updated successfully.',{position: 'top-right'})
    }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
    
  }
}

onMounted(async () => {
  form.value.fill(props.employmentOffboarding)
})
</script>
