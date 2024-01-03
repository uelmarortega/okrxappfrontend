<template>
    <div class="relative">
      <div class="flex flex-row">
        <FormInput
          class="mt-1 w-[130px]"
          :form="nextAccrual"
          :field="'nextAccrual'"
          :noBorder="true"
          :noPadding="true"
          :placeholder="'--'"
          :readonly="true"
          @click="enableShowDatePicker"
        />
      </div>
      <div v-if="showDatePicker" class="absolute w-[300px]">
        <datepicker
          class="z-40"
          calendar-class="hideTopBar !shadow-none !w-full border "
          @input="updateEmploymentLeave"
          v-model="form.next_accrual"
          :inline="true"
        />
      </div>
    </div>
  </template>
  <script setup lang="ts">
  //npm
  // @ts-ignore
  import Datepicker from 'vuejs3-datepicker'
  import { computed, ref, onMounted, type PropType } from 'vue'
  import { format } from 'date-fns'
  
  
  //related component
  import FormInput from '../../../../../../../components/FormInput.vue'
  
//type
import type { EmploymentLeave } from '@/types/Employment/EmploymentLeave'
//store
import { employmentLeaveStore } from '@/stores/employment/employment_leaves'

  
  //use
  import usePermission from '@/composables/usePermission'
  
  const props = defineProps({
    employmentLeave: {
      type: Object as PropType<EmploymentLeave>,
      required: true
    }
  })
  

  const showDatePicker = ref(false)
  
  const form = ref<Form>(
    new Form({
       next_accrual: null
    })
  )

  const emits = defineEmits(['showSpiner'])
  
  const nextAccrual = computed(() => {
    return form.value.next_accrual
      ? { nextAccrual: format(new Date(form.value.next_accrual), 'dd MMM yyyy') }
      : { nextAccrual: null }
  })
  
  function enableShowDatePicker() {
    if (usePermission().hasPermission('Team Members.update-all')) {
      showDatePicker.value = !showDatePicker.value
    }
  }
  
  function updateEmploymentLeave() {
    showDatePicker.value = false
    emits('showSpiner', true)
    form.value.next_accrual = format(new Date(form.value.next_accrual), 'yyyy-MM-dd')
    employmentLeaveStore().patch(props.employmentLeave?.employment_leave_id, form.value).then(() => {
        emits('showSpiner', false)
  })
}
  
  onMounted(async () => {
    form.value.fill(props.employmentLeave)
  })
  </script>
  
  <style>
  .hideTopBar .vuejs3-datepicker__calendar-topbar {
    display: none;
  }
  </style>
  