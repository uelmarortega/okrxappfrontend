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
    <div class="flex justify-between" v-else>
      <!-- custom date picker -->
      <DatePicker id="start_date" :form="customDateForm" field="start_date" :format="'MM/dd/yyy'" isStaticStyle />
      <button>
        <Fa :icon="['fal', 'arrow-right']" />
      </button>
      <DatePicker id="end_date" :form="customDateForm" field="end_date" :min-date="customDateForm.start_date"
        :format="'MM/dd/yyy'" isStaticStyle />
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'
import { addDays, addMonths, addWeeks, endOfWeek, format, startOfMonth, startOfWeek, subDays, subMonths, subWeeks } from 'date-fns'
import Form from '@/lib/Form'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

//relative components
import CalendarPreview from './CalendarPreview.vue'

// store
import { huddleStore } from '@/stores/huddle/huddle'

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
      startOfWeek(huddleStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd'),
    end_date: format(
      endOfWeek(huddleStore().currentDate, { weekStartsOn: 0 }),
      'yyyy-MM-dd')
  })
)

const dateFormatSelected = computed(() => {
  if (props.view == 'day') {
    return format(huddleStore().currentDate, 'dd MMMM yyyy')
  } else if (props.view == 'week') {
    return (
      format(startOfWeek(huddleStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(huddleStore().currentDate), 'dd MMMM yyyy')
    )
  } else if (props.view == 'month') {
    return format(startOfMonth(huddleStore().currentDate), 'MMMM yyyy')
  }
  return ''
})

// methods
function prev() {
  switch (props.view) {
    case 'day':
      return huddleStore().setCurrentDate(subDays(huddleStore().currentDate, 1))
    case 'week':
      return huddleStore().setCurrentDate(subWeeks(huddleStore().currentDate, 1))
    case 'month':
      return huddleStore().setCurrentDate(subMonths(huddleStore().currentDate, 1))
  }
}
function next() {
  switch (props.view) {
    case 'day':
      return huddleStore().setCurrentDate(addDays(huddleStore().currentDate, 1))
    case 'week':
      return huddleStore().setCurrentDate(addWeeks(huddleStore().currentDate, 1))
    case 'month':
      return huddleStore().setCurrentDate(addMonths(huddleStore().currentDate, 1))
  }
}

watch(customDateForm, (newValue) => {
  emits('customDate', newValue)
}, { immediate: true, deep: true })
</script>