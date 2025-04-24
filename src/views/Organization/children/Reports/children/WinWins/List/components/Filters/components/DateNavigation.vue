<template>
  <div>
    <div class="date-navigation flex justify-center items-center pb-1"
      :style="view == 'all-time' || view == 'custom' ? 'visibility: hidden' : ''" v-if="view != 'custom'">
      <button @click="prev">
        <Fa :icon="['fal', 'arrow-left']" class="dark:text-black-400" />
      </button>
      <div class="px-3">
        <Popper trigger="click-to-open">
          <template #trigger>
            <a href="javascript:void(0)" class="cursor-pointer text-primary dark:text-white">
              {{ dateFormatSelected }}
            </a>
          </template>

          <template #default="{ }">
            <CalendarPreview :view="view" />
          </template>
        </Popper>
      </div>
      <button @click="next">
        <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
      </button>
    </div>
    <div class="flex justify-center mb-[0.5px]" v-else>
      <!-- custom date picker -->
      <DatePicker id="start_date" :form="customDateForm" field="start_date" :format="'MM/dd/yyy'" isStaticStyle />
      <button class="mx-3">
        <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400"  />
      </button>
      <DatePicker id="end_date" :form="customDateForm" field="end_date" :min-date="customDateForm.start_date"
        :format="'MM/dd/yyy'" isStaticStyle />
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'
import { addDays, addMonths, addWeeks, endOfWeek, format, startOfMonth, startOfWeek, subDays, subMonths, subWeeks, subQuarters, addQuarters, subYears, addYears } from 'date-fns'
import Form from '@/lib/Form'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

//relative components
import CalendarPreview from './CalendarPreview.vue'

// store
import { winWinReportStore } from '@/stores/win_win/win_win_report';

const props = defineProps({
  view: {
    type: String,
    required: true
  },
})

const emits = defineEmits(['customDate'])
const customDateForm = ref<Form>(
  new Form({
    start_date: format(
      startOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd'),
    end_date: format(
      endOfWeek(winWinReportStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd')
  })
)

const dateFormatSelected = computed(() => {

  if (props.view == 'day') {
    return format(winWinReportStore().currentDate, 'dd MMMM yyyy')
  } else if (props.view == 'week') {
    return (
      format(startOfWeek(winWinReportStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(winWinReportStore().currentDate), 'dd MMMM yyyy')
    )
  }
  else if (props.view == 'month') {
    return format(startOfMonth(winWinReportStore().currentDate), 'MMMM yyyy')

  } else if (props.view == 'quarter') {
    const quarter = Math.floor((winWinReportStore().currentDate.getMonth() / 3)) + 1;
    const year = winWinReportStore().currentDate.getFullYear();

    return `Q${quarter}, ${year}`;
  } else if (props.view == 'year') {
    const year = winWinReportStore().currentDate.getFullYear();
    return year
  }
  return ''
})

// methods
function prev() {
  switch (props.view) {
    case 'day':
      return winWinReportStore().setCurrentDate(subDays(winWinReportStore().currentDate, 1))
    case 'week':
      return winWinReportStore().setCurrentDate(subWeeks(winWinReportStore().currentDate, 1))
    case 'month':
      return winWinReportStore().setCurrentDate(subMonths(winWinReportStore().currentDate, 1))
    case 'quarter':
      return winWinReportStore().setCurrentDate(subQuarters(winWinReportStore().currentDate, 1))
    case 'year':
      return winWinReportStore().setCurrentDate(subYears(winWinReportStore().currentDate, 1))
  }
}
function next() {
  switch (props.view) {
    case 'day':
      return winWinReportStore().setCurrentDate(addDays(winWinReportStore().currentDate, 1))
    case 'week':
      return winWinReportStore().setCurrentDate(addWeeks(winWinReportStore().currentDate, 1))
    case 'month':
      return winWinReportStore().setCurrentDate(addMonths(winWinReportStore().currentDate, 1))
    case 'quarter':
      return winWinReportStore().setCurrentDate(addQuarters(winWinReportStore().currentDate, 1))
    case 'year':
      return winWinReportStore().setCurrentDate(addYears(winWinReportStore().currentDate, 1))
  }
}

watch(customDateForm, (newValue) => {
  emits('customDate', newValue)
}, { immediate: true, deep: true })

</script>