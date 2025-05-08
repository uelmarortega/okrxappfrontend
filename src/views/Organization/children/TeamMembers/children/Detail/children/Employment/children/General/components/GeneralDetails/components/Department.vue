<template>
  <div class="mb-6">
    <label class="mb-1 mt-4 text-gray-600 dark:text-black-400">Department</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2" />
      </div>
      <FormSelect
        :size="'sm'"
        :options="useMemberUtility().departmentOptions"
        :widthSize="'w-[200px] px-[2px]'"
        :style="2"
        :model-value="initialValue(form.department)"
        :for="'department'"
        @update:modelValueFormSelect="updateEmploymentProfile"
        :disabled="!usePermission().hasPermission('Team Members.update-all')"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormSelect from '../../../../../../../components/FormSelect.vue'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<EmploymentProfile>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    department: null
  })
)

function initialValue(value: any) {
  if (!value) {
    return '--'
  } else {
    return value
  }
}

function updateEmploymentProfile(value: any) {
  if (value.for === 'department') {
    form.value.department = value.value === '--' ? null : value.value
    employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
      useToast().success('Department has been updated successfully.',{position: 'top-right'})
    }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
  }
}

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>
