<template>
  <div>
    <div class="flex pt-3 mb-1">
      <div class="dark:text-black-400">
        Recurrences
      </div>
    </div>


    <YesNoToggle v-model="form.is_win_win_recurring" label="Is Recurring" />
    <div v-if="form.is_win_win_recurring">
      <div class="text-sm text-gray-500 mt-1 dark:text-black-400/80">
        This will only be saved if you click the "Initiate WIN:WIN Agreement" button.
      </div>
      <div v-if="form.recurrences_format == null" class="mt-3">
        <div class="mb-2 text-gray-500 dark:text-black-400">
          Select an Option:
        </div>

        <div class="flex gap-3">
          <div @click="create135" class="flex-1 cursor-pointer border rounded p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
            <div>
              End of Months 1, 3, 5 Review
            </div>
            <div class="text-sm">
              New Team Member will have WIN:WIN Reviews at the end of months 1, 3, and 5 from his employment date.
            </div>
          </div>

          <div @click="chooseSpecificDates" class="flex-1 cursor-pointer border rounded p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
            <div>
              Specific Dates
            </div>
            <div class="text-sm">
              Setup specific dates for the occurrence of this WIN:WIN Review
            </div>
          </div>
        </div>
      </div>

      <div class="mt-3" v-else>
        <div class="inline-block mr-2 mb-2 align-text-top"
          v-if="form.start_date && form.period_start_date && form.period_end_date">
          <Item :isAutoFilled="false" :form="form" :startDate="form.start_date"
            :period-start-date="form.period_start_date" :period-end-date="form.period_end_date"
            @updated="handleInitialOccurrenceUpdate" />
        </div>

        <div class="inline-block mr-2 mb-2 align-text-top" v-for="recurrence in sortRecurrences"
          :key="recurrence.start_date">
          <Item :editable="form.recurrences_format != '1-3-5'" :form="form" :startDate="recurrence.start_date"
            :period-start-date="recurrence.period_start_date" :period-end-date="recurrence.period_end_date"
            @removed="handleRemoved(recurrence)"
            @updated="$evt => handleEdited({ temp_id: recurrence.temp_id, ...$evt })" :tempId="recurrence.temp_id" />
        </div>

        <div v-if="form.recurrences_format != '1-3-5'" class="inline-block mr-2 mb-2 align-text-top">
          <AddItem :form="form" />
        </div>

        <div>
          <span @click="undoRecurrencesFormat" class="text-gray-500 text-sm underline cursor-pointer dark:text-black-400">
            Back to select a different option
          </span>
        </div>
      </div>
    </div>

    <EmploymentDateModal :form="form" ref="employmentDateModal" />
    <OccurrenceModal :form="form" :occurrence="initialOccurrence" ref="editInitialOccurrence" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { addDays, addMonths, addWeeks, endOfMonth, format, isWeekend, parseISO, startOfMonth, startOfWeek } from 'date-fns';

// common components
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'

// relative components
import Item from './components/Item.vue'
import EmploymentDateModal from './components/EmploymentDateModal.vue'
import OccurrenceModal from './components/OccurrenceModal.vue'
import AddItem from './components/AddItem.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
})

// refs
const employmentDateModal = ref<InstanceType<typeof EmploymentDateModal>>()
const editInitialOccurrence = ref<InstanceType<typeof OccurrenceModal>>()

// computed
const initialOccurrence = computed(() => ({
  start_date: props.form.start_date,
  period_start_date: props.form.period_start_date,
  period_end_date: props.form.period_end_date
}))
const sortRecurrences = computed(() => {
  return [...props.form.recurrences].sort((a: any, b: any) => {
    return new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
  })
})

// functions
function createRandomString(num: number) {
  return [...Array(num)].map(() => Math.random().toString(36)[2]).join('')
}
function create135() {
  employmentDateModal.value?.show()
    .then(() => {
      props.form.recurrences_format = '1-3-5'
      props.form.recurrences = []

      let end_of_first_month = endOfMonth(parseISO(props.form.employment_date))
      let end_of_third_month = endOfMonth(addMonths(startOfMonth(end_of_first_month), 3))
      let end_of_fifth_month = endOfMonth(addMonths(startOfMonth(end_of_third_month), 3))

      // set the original WIN:WIN Review dates
      props.form.start_date = format(end_of_first_month, 'yyyy-MM-dd')
      props.form.period_start_date = props.form.employment_date
      props.form.period_end_date = props.form.start_date

      props.form.recurrences.push({
        temp_id: createRandomString(10),
        start_date: format(correctWeekday(end_of_third_month), 'yyyy-MM-dd'),
        period_start_date: format(addDays(end_of_first_month, 1), 'yyyy-MM-dd'),
        period_end_date: format(correctWeekday(end_of_third_month), 'yyyy-MM-dd')
      })
      props.form.recurrences.push({
        temp_id: createRandomString(10),
        start_date: format(correctWeekday(end_of_fifth_month), 'yyyy-MM-dd'),
        period_start_date: format(addDays(end_of_third_month, 1), 'yyyy-MM-dd'),
        period_end_date: format(correctWeekday(end_of_fifth_month), 'yyyy-MM-dd')
      })
    })
}
function correctWeekday(date: Date) {
  if (isWeekend(date)) {
    return startOfWeek(addWeeks(date, 1))
  }

  return date
}
function chooseSpecificDates() {
  props.form.recurrences_format = 'specific_dates'
  if (initialOccurrence.value.start_date && initialOccurrence.value.period_start_date && initialOccurrence.value.period_end_date) {
    // 
  } else {
    editInitialOccurrence.value?.show()
      .then((occurrence: any) => {
        props.form.start_date = occurrence.start_date
        props.form.period_start_date = occurrence.period_start_date
        props.form.period_end_date = occurrence.period_end_date
        props.form.recurrences_format = 'specific_dates'
      })
  }
}
function handleRemoved(occurrence: any) {
  props.form.recurrences = props.form.recurrences.filter((i: any) => i.temp_id != occurrence.temp_id)
}
function handleEdited(occurrence: any) {
  props.form.recurrences = props.form.recurrences.map((i: any) => {
    if (i.temp_id == occurrence.temp_id) {
      return { ...i, ...occurrence }
    }
    return i
  })
}
function handleInitialOccurrenceUpdate(occurrence: any) {
  props.form.update(occurrence)
}
function undoRecurrencesFormat() {
  props.form.recurrences_format = null
  props.form.recurrences = []
}
</script>