<template>
  <div class="relative">
    <label class="mb-1 text-gray-600">Effect Date (Last Day)</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2" />
      </div>
      <FormInput
        class="mt-1 w-[250px]"
        :form="dateEffect"
        :field="'dateEffect'"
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
        v-model="form.date_effect"
        :value="form.date_effect"
        @input="updateEmploymentOffboarding"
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
import FormInput from '../../../../../components/FormInput.vue'
//type
import type { EmploymentOffboarding } from '@/types/Employment/EmploymentOffboarding'
//store
import { employmentOffboardingStore } from '@/stores/employment/employment_offboarding'
//use
import usePermission from '@/composables/usePermission'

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

function enableShowDatePicker() {
  if (usePermission().hasPermission('Team Members.update-all')) {
    showDatePicker.value = !showDatePicker.value
  }
}

const dateEffect = computed(() => {
  return form.value.date_effect
    ? { dateEffect: format(new Date(form.value.date_effect), 'EEEE, dd MMM yyyy') }
    : { dateEffect: null }
})

function updateEmploymentOffboarding() {
  showDatePicker.value = false
  form.value.date_effect = format(new Date(form.value.date_effect), 'yyyy-MM-dd')
  employmentOffboardingStore().patch(
    props.employmentOffboarding?.employment_offboarding_id,
    form.value
  ).then(() => {
    useToast().success('Effect date has been updated successfully.',{position: 'top-right'})
  }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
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
