<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal dark:text-white">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="report_out_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Report Out Name
        </label>
        <FormInput id="report_out_name" :form="form" field="name" @input="handleEditedName" />
      </div>

      <div class="space-y-2">
        <label for="date_coverage" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Date Coverage
        </label>
        <div>
          <RadioGroup v-model="coverage" :options="coverageOption" name="coverage" class="mt-1" />
        </div>
        <div class="flex w-1/3 space-x-1" id="date_coverage">
          <select v-if="form.coverage.coverage === 'quarter'" id="quarter_coverage"
            class="select-icon px-2 py-1 rounded-md border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0"
            v-model="coverage_quarter">
            <option v-for="(quarter, index) in quarterOptions" :key="index" :value="quarter.value"
              :selected="quarter.value === form.coverage.quarter">
              {{ quarter.label }}
            </option>
          </select>
          <select v-if="form.coverage.coverage === 'month'" id="month_coverage"
            class="select-icon px-2 py-1 rounded-md border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0" 
            v-model="coverage_month">
            <option v-for="(month, index) in monthOptions" :key="index" :value="month.value"
              :selected="month.value === form.coverage.month">
              {{ month.label }}
            </option>
          </select>
          <select id="selects"
            class="select-icon px-2 py-1 rounded-md border border-gray-300 text-gray-900 text-base block w-full no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:text-white dark:!bg-black-600 dark:focus:ring-0"
            v-model="coverage_year">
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
            <DatePicker :form="form" field="start_date" :expanded="false" :min-date="new Date()"
              @day-click="start_date" />
          </div>
          <div class="">
            <TimeSelect v-model:start-time="start_time" v-model:end-time="end_time" />
          </div>
        </div>
      </div>

      <IntegrationModal class="mt-3" :scheduleId="form.schedule_id"/>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import IntegrationModal from '@/components/atomic-design/molecules/Schedule/IntegrationModal.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'

//utils
import { addHours, addYears, eachYearOfInterval, format, subYears } from 'date-fns'
import { useRoute } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'
import { computed } from 'vue'

//store
import { reportOutStore } from '@/stores/report_out/report_out';
import { scheduleStore } from '@/stores/schedule/schedule'
import Model from '@/enum/modules/Model'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const route = useRoute()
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

const handleEditedName = useDebounceFn((name: string) => {
  updateReportOutDetails({ name }, 'Report Out Name Updated')
}, 700)

const coverage = computed({
  get() {
    return props.form.coverage.coverage
  },
  set(coverage: string) {
    updateReportOutDetails({ coverage: { ...props.form.coverage, coverage } }, 'Report Out Coverage Updated')
    props.form.coverage.coverage = coverage
  }
})

const coverage_quarter = computed({
  get() {
    return props.form.coverage.quarter
  },
  set(quarter: string) {
    updateReportOutDetails({ coverage: { ...props.form.coverage, quarter } }, 'Report Out Coverage Quarter Updated')
  }
})

const coverage_month = computed({
  get() {
    return props.form.coverage.month
  },
  set(month: string) {
    updateReportOutDetails({ coverage: { ...props.form.coverage, month } }, 'Report Out Coverage Month Updated')
  }
})

const coverage_year = computed({
  get() {
    return props.form.coverage.year
  },
  set(year: string) {
    updateReportOutDetails({ coverage: { ...props.form.coverage, year } }, 'Report Out Coverage Year Updated')
  }
})

const start_date = (start_date: string) => {
  updateSchedule({ start_date }, 'Report Out schedule updated')
}

const start_time = computed({
  get() {
    return props.form.start_time
  },
  set(start_time: string) {
    props.form.start_time = start_time
    updateSchedule({
      start_time,
      end_time: props.form.end_time,
    }, 'Report Out start time updated')
  }
})

const end_time = computed({
  get() {
    return props.form.end_time
  },
  set(end_time: string) {
    props.form.end_time = end_time
    updateSchedule({
      start_time: props.form.start_time,
      end_time
    }, 'Report Out end time updated')
  }
})
const reportOut = computed(() => reportOutStore().entries.find((i) => i.report_out_id == Number(route.params.report_out_id)))
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id == reportOut.value?.report_out_id && i.scheduleable_type == Model.ReportOut))

// functions
function updateReportOutDetails(details: {}, message: string) {
  reportOutStore()
    .patch(
      Number(route.params.report_out_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function updateSchedule(details: {}, message: string) {
  if (schedule.value) {
    scheduleStore()
      .patch(
        schedule.value.schedule_id,
        new Form({ ...details })
      )
      .then(() => {
        toast.success(message, {
          position: 'top-right',
        })
      })
      .catch(() => {
        toast.error('Something went wrong.', {
          position: 'top-right',
        })
      })
  } else {
    createSchedule(details, message)
  }
}

function createSchedule(details: {}, message: string) {
  const form = new Form({
    scheduleable_id: reportOut.value?.report_out_id,
    scheduleable_type: Model.ReportOut,
    title: reportOut.value?.name,
    start_date: format(new Date(), 'yyyy-MM-dd'),
    end_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: format(new Date(), 'HH:mm:ss'),
    end_time: format(addHours(new Date(), 1), 'HH:mm:ss'),
    is_recurring: false,
    status: 'on-schedule',
  })

  form.update(details)

  scheduleStore()
    .post(form)
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}
</script>

<style type="scss" scoped>
.select-icon {
  background: #fff url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E") no-repeat right 0.75rem center/8px 10px;
}
</style>
