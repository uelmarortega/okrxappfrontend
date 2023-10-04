<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { addMinutes, format, roundToNearestMinutes } from 'date-fns'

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
const start_time = roundToNearestMinutes(new Date(), { nearestTo: 5 })
const end_time = addMinutes(start_time, 30)

const form: any = ref(
  new Form({
    is_recurring: true,
    enable_reminder: true,
    start_time: format(start_time, 'HH:mm:ss'),
    end_time: format(end_time, 'HH:mm:ss'),
    frequency: 'week',
    frequency_days: null,
    frequency_number: null,
    frequency_on: null,
    remind_minutes: 15,
  })
)
</script>
