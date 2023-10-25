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
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

const menuItems = ref<{ name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'win_win_reports.create.general'
  },
  {
    name: 'Schedule',
    link: 'win_win_reports.create.schedule'
  },
  {
    name: 'Feedback Forms',
    link: 'win_win_reports.create.feedback_forms'
  },
  {
    name: 'Components',
    link: 'win_win_reports.create.components'
  }
]

const moduleName = ref('WIN:WIN Agreement')

const form: any = ref(
  new Form({
    status: 'draft',
    name: null,
    role: null,
    review_type: null,
    user_id: null,

    employment_start_date: null,
    period_start_date: null,
    period_end_date: null,
   
    is_during_1_on_1: false,
    one_on_one_id: null,

    start_date: null,
    start_time: start_time,
    end_time: end_time,
    
    add_client_poc: false,
    client_poc_is_existing_user: true,
    client_poc_user_id: null,
    client_poc_first_name: null,
    client_poc_last_name: null,
    client_poc_role: null,
    client_poc_email: null,

    huddle_setting: {
      huddle_id: null,
      is_all_huddles_selected: true,
      scope: 'all-time',
      start_date: null,
      end_date: null
    },

    scoreboard_setting: {
      huddle_id: null,
      is_all_huddles_selected: true,
      scope: 'all-time',
      start_date: null,
      end_date: null
    }
  })
)
</script>
