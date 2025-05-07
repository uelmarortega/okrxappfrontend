<template>
  <div class="mb-3">
    <label class="mb-1 text-gray-600 dark:text-black-400">Client Email</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2" />
      </div>
      <FormInput
        class="mt-1 w-[200px]"
        :form="form"
        :field="'client_email'"
        :placeholder="'--'"
        :noBorder="true"
        :noPadding="true"
        @change="updateEmploymentProfile"
        :readonly="!usePermission().hasPermission('Team Members.update-all')"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, onMounted, ref } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormInput from '../../../../../../../components/FormInputVersionTwo.vue'

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<EmploymentProfile>,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    client_email: ''
  })
)

function updateEmploymentProfile() {
  employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
    useToast().success('Client email has been updated successfully.',{position: 'top-right'})
  }).catch(() => {
    useToast().error('Error in updating the field.',{position: 'top-right'})
  })
}

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>
