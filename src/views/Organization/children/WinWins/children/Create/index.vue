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
import { addMinutes, format, roundToNearestMinutes } from 'date-fns';


const menuItems = ref<{name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'win_wins.create.general'
  }, 
  {
    name: 'Schedule',
    link: 'win_wins.create.schedule'
  }, 
  {
    name: 'Feedback Forms',
    link: 'win_wins.create.feedback_forms'
  }, 
  {
    name: 'Components',
    link: 'win_wins.create.components'
  }, 
]

const moduleName = ref('WIN:WIN Agreement')
const start_time = roundToNearestMinutes(new Date(), { nearestTo: 5 })
const end_time = addMinutes(start_time, 30)

const form: any = ref(
  new Form({
    is_during_1_on_1: false,
    start_time: format(start_time, 'HH:mm:ss'),
    end_time: format(end_time, 'HH:mm:ss'),
    enable_reminder: true,
    frequency: 'week',
    frequency_days: null,
    frequency_number: null,
    frequency_on: null
  })
)
</script>
