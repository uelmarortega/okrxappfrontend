<template>
  <div class="w-[200px]">
    <label class="mb-1 text-gray-600 dark:text-black-400">Effect Date (Last Day)</label>
    <DatePicker format="MMMM d, yyyy" id="hire_date" @day-click="updateEmploymentOffboarding" :form="form" field="date_effect" />
  </div>
</template>
<script setup lang="ts">
//npm
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import { ref, onMounted, type PropType } from 'vue'
import { format } from 'date-fns'
import { useToast } from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//type
import type { EmploymentOffboarding } from '@/types/Employment/EmploymentOffboarding'
//store
import { employmentOffboardingStore } from '@/stores/employment/employment_offboarding'

const showDatePicker = ref(false)

const props = defineProps({
  employmentOffboarding: {
    type: Object as PropType<EmploymentOffboarding>,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    date_effect: null
  })
)

function updateEmploymentOffboarding() {
  showDatePicker.value = false
  form.value.date_effect = format(new Date(form.value.date_effect), 'yyyy-MM-dd')
  employmentOffboardingStore().patch(
    props.employmentOffboarding?.employment_offboarding_id,
    form.value
  ).then(() => {
    useToast().success('Effect date has been updated successfully.', { position: 'top-right' })
  }).catch(() => {
    useToast().error('Error in updating the field.', { position: 'top-right' })
  })
}

onMounted(async () => {
  form.value.fill(props.employmentOffboarding)
})
</script>
<style>
.hideTopBar .vuejs3-datepicker__calendar-topbar {
  display: none;
}
</style>
