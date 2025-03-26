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
        <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400"/>
      </button>
    </div>
    <div class="flex justify-center mb-[0.5px]" v-else>
      <!-- custom date picker -->
      <DatePicker id="start_date" :form="customDateForm" field="start_date" :format="'MM/dd/yyy'" isStaticStyle />
      <button class="mx-3">
        <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400"/>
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
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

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
      startOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd'),
    end_date: format(
      endOfWeek(oneOnOneStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd')
  })
)

const dateFormatSelected = computed(() => {

  if (props.view == 'day') {
    return format(oneOnOneStore().currentDate, 'dd MMMM yyyy')
  } else if (props.view == 'week') {
    return (
      format(startOfWeek(oneOnOneStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(oneOnOneStore().currentDate), 'dd MMMM yyyy')
    )
  }
  else if (props.view == 'month') {
    return format(startOfMonth(oneOnOneStore().currentDate), 'MMMM yyyy')

  } else if (props.view == 'quarter') {
    const quarter = Math.floor((oneOnOneStore().currentDate.getMonth() / 3)) + 1;
    const year = oneOnOneStore().currentDate.getFullYear();

    return `Q${quarter}, ${year}`;
  } else if (props.view == 'year') {
    const year = oneOnOneStore().currentDate.getFullYear();
    return year
  }
  return ''
})

// methods
function prev() {
  switch (props.view) {
    case 'day':
      return oneOnOneStore().setCurrentDate(subDays(oneOnOneStore().currentDate, 1))
    case 'week':
      return oneOnOneStore().setCurrentDate(subWeeks(oneOnOneStore().currentDate, 1))
    case 'month':
      return oneOnOneStore().setCurrentDate(subMonths(oneOnOneStore().currentDate, 1))
    case 'quarter':
      return oneOnOneStore().setCurrentDate(subQuarters(oneOnOneStore().currentDate, 1))
    case 'year':
      return oneOnOneStore().setCurrentDate(subYears(oneOnOneStore().currentDate, 1))
  }
}
function next() {
  switch (props.view) {
    case 'day':
      return oneOnOneStore().setCurrentDate(addDays(oneOnOneStore().currentDate, 1))
    case 'week':
      return oneOnOneStore().setCurrentDate(addWeeks(oneOnOneStore().currentDate, 1))
    case 'month':
      return oneOnOneStore().setCurrentDate(addMonths(oneOnOneStore().currentDate, 1))
    case 'quarter':
      return oneOnOneStore().setCurrentDate(addQuarters(oneOnOneStore().currentDate, 1))
    case 'year':
      return oneOnOneStore().setCurrentDate(addYears(oneOnOneStore().currentDate, 1))
  }
}

watch(customDateForm, (newValue) => {
  emits('customDate', newValue)
}, { immediate: true, deep: true })

</script>