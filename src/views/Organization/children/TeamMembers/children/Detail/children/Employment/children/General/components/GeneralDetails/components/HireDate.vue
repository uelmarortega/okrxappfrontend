<template>
  <div class="relative">
    <label class="mb-1 text-gray-600">Hire Date</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2" />
      </div>
      <FormInput
        class="mt-1 w-[250px]"
        :form="dateHired"
        :field="'dateHired'"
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
        @input="updateEmploymentProfile"
        v-model="form.hire_date"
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
    required: true
  }
})

const showDatePicker = ref(false)

const form = ref<Form>(
  new Form({
    hire_date: null
  })
)

const dateHired = computed(() => {
  return form.value.hire_date
    ? { dateHired: format(new Date(form.value.hire_date), 'dd MMM yyyy') }
    : { dateHired: null }
})

function enableShowDatePicker() {
  if (usePermission().hasPermission('Team Members.update-all')) {
    showDatePicker.value = !showDatePicker.value
  }
}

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
