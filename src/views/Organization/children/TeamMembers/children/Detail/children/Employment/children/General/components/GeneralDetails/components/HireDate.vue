<template>
  <div class="w-[200px] space-y-1">
    <label class="mb-2 text-gray-600 dark:text-black-400">Hire Date</label>
    <DatePicker format="MMMM d, yyyy" id="hire_date" @day-click="updateEmploymentProfile" :form="form" field="hire_date"/>
  </div>
</template>
<script setup lang="ts">
//npm
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import { ref, onMounted, type PropType } from 'vue'
import { format } from 'date-fns'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<EmploymentProfile>,
    required: true
  }
})

const showDatePicker = ref(false)

const form = ref<Form>(
  new Form({
    hire_date: null
  })
)

function updateEmploymentProfile() {
  showDatePicker.value = false
  form.value.hire_date = format(new Date(form.value.hire_date), 'yyyy-MM-dd')
  employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
      useToast().success('Hire date has been updated successfully.',{position: 'top-right'})
    }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
}

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>

<style>
.hideTopBar .vuejs3-datepicker__calendar-topbar {
  display: none;
}
</style>
