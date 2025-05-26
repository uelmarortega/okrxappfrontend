<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal dark:text-white">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="report_out_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Report Out Name
        </label>
        <FormInput id="report_out_name" :form="form" field="name" />
      </div>

      <div class="space-y-2">
        <label for="date_coverage" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Coverage
        </label>
        <div>
          <RadioGroup v-model="form.coverage.coverage" :options="coverageOption" name="coverage" class="mt-1" />
        </div>
        <div class="flex w-1/3 space-x-1" id="coverage">
          <select v-if="form.coverage.coverage === 'quarter'" id="quarter_coverage"
            class="select-icon px-2 py-1 rounded-md border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0"
            v-model="form.coverage.quarter">
            <option v-for="(quarter, index) in quarterOptions" :key="index" :value="quarter.value"
              :selected="quarter.value === form.coverage.quarter">
              {{ quarter.label }}
            </option>
          </select>
          <select v-if="form.coverage.coverage === 'month'" id="month_coverage"
            class="select-icon px-2 py-1 rounded-md border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0"
            v-model="form.coverage.month">
            <option v-for="(month, index) in monthOptions" :key="index" :value="month.value"
              :selected="month.value === form.coverage.month">
              {{ month.label }}
            </option>
          </select>
          <select id="selects"
            class="select-icon px-2 py-1 rounded-md border border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0"
            v-model="form.coverage.year">
            <option v-for="(year, index) in yearIntervalOptions" :key="index" :value="year.value"
              :selected="year.value === form.coverage.year">
              {{ year.label }}
            </option>
          </select>
        </div>
      </div>

      <div class="space-y-2">
        <label for="schedule" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Schedule
        </label>
        <div class="flex items-start space-x-2" id="schedule">
          <div class="">
            <!-- <DatePicker :form="form" field="start_date" :expanded="false" :min-date="new Date()" /> -->
            <FormInput :form="form" field="start_date" :min="new Date().toISOString().split('T')[0]" type="date" />
          </div>
          <div class="">
            <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
          </div>
        </div>
      </div>

      <Integration :form="form" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
// import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Integration from '@/components/atomic-design/molecules/Schedule/Integration.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'

//utils
import { addYears, eachYearOfInterval, format, subYears } from 'date-fns'

defineProps({
  form: {
    type: Object,
    required: true
  }
})

const quarterOptions = [
  { label: 'Q1', value: 1 },
  { label: 'Q2', value: 2 },
  { label: 'Q3', value: 3 },
  { label: 'Q4', value: 4 }
]

const coverageOption = [
  { text: 'Quarter', value: 'quarter' },
  { text: 'Month', value: 'month' },
]

const monthOptions = Array.from({ length: 12 }, (_, i) => {
  return { label: format(new Date(2000, i, 1), 'MMMM'), value: format(new Date(2000, i, 1), 'MMMM') }
})

const yearIntervalOptions = eachYearOfInterval({
  start: subYears(new Date(), 4),
  end: addYears(new Date(), 4)
}).map((interval) => {
  return { label: format(interval, 'y'), value: format(interval, 'y') }
})
</script>

<style type="scss" scoped>
.select-icon {
  background: #fff url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E") no-repeat right 0.75rem center/8px 10px;
}
</style>
