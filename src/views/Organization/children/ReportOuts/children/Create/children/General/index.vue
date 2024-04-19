<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label
          for="report_out_name"
          class="text-[.875rem] leading-normal text-gray-600 font-normal"
        >
          Report Out Name
        </label>
        <FormInput id="report_out_name" :form="form" field="name" />
      </div>

      <div class="space-y-2">
        <label for="date_coverage" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Date Coverage
        </label>
        <div class="flex w-1/4" id="date_coverage">
          <select
            id="selects"
            class="select-icon px-2 py-1 rounded-l-sm border-r-0 border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300"
            v-model="form.coverage.quarter"
          >
            <option
              v-for="(quarter, index) in quarterOptions"
              :key="index"
              :value="quarter.value"
              :selected="quarter.value === form.coverage.quarter"
            >
              {{ quarter.label }}
            </option>
          </select>
          <select
            id="selects"
            class="select-icon px-2 py-1 rounded-r-sm border border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300"
            v-model="form.coverage.year"
          >
            <option
              v-for="(year, index) in yearIntervalOptions"
              :key="index"
              :value="year.value"
              :selected="year.value === form.coverage.year"
            >
              {{ year.label }}
            </option>
          </select>
        </div>
      </div>

      <div class="space-y-2">
        <label for="schedule" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Schedule
        </label>
        <div class="flex items-start space-x-2" id="schedule">
          <div class="">
            <DatePicker :form="form" field="start_date" :expanded="false" :min-date="new Date()" />
          </div>
          <div class="">
            <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
          </div>
        </div>
      </div>

      <Integration v-model="form.send_to_microsoft_teams" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Integration from '@/components/atomic-design/molecules/Schedule/Integration.vue'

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

const yearIntervalOptions = eachYearOfInterval({
  start: subYears(new Date(), 4),
  end: addYears(new Date(), 4)
}).map((interval) => {
  return { label: format(interval, 'y'), value: format(interval, 'y') }
})
</script>

<style type="scss" scoped>
.select-icon {
  background: #fff
    url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E")
    no-repeat right 0.75rem center/8px 10px;
}
</style>
