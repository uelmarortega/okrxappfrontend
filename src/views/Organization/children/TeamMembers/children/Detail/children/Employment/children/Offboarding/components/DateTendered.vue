<template>
  <div class="w-[200px]">
    <label class="mb-1 text-gray-600 dark:text-black-400">Date Tendered</label>
    <DatePicker format="MMMM d, yyyy" id="hire_date" @day-click="updateEmploymentOffboarding" :form="form" field="date_tendered" />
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
    date_tendered: null
  })
)

function updateEmploymentOffboarding() {
  showDatePicker.value = false
  form.value.date_tendered = format(new Date(form.value.date_tendered), 'yyyy-MM-dd')
  employmentOffboardingStore().patch(
    props.employmentOffboarding?.employment_offboarding_id,
    form.value
  ).then(() => {
    useToast().success('Date tendered has been updated successfully.', { position: 'top-right' })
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
