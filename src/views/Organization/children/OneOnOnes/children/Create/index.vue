<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format } from 'date-fns'

const menuItems = ref<{ name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'one_on_ones.create.general'
  },
  {
    name: 'Schedule',
    link: 'one_on_ones.create.schedule'
  },
  {
    name: 'Macro',
    link: 'one_on_ones.create.macro'
  }
]

const moduleName = ref('1:1 Meeting Room')
const moduleList = ref('one_on_ones.list')

function dayInitial() {
  let dayToday = format(new Date(), 'iiiiii')

  return !['Th', 'Sa', 'Su'].includes(dayToday) ? dayToday.charAt(0) : dayToday
}

const form: any = ref(
  new Form({
    enable_reminder: true,
    start_time: start_time,
    end_time: end_time,
    remind_minutes: 15,

    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      {
        alias: dayInitial(),
        name: format(new Date(), 'iiii'),
        day_of_week: 'day-' + format(new Date(), 'e')
      }
    ]
  })
)
</script>
