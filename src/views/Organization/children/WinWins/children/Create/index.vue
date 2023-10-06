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
  }
]

const moduleName = ref('WIN:WIN Agreement')

const form: any = ref(
  new Form({
    is_during_1_on_1: false,
    start_time: start_time,
    end_time: end_time,
    add_client_poc: false,
    client_poc_is_existing_user: true,
    call_to_action_format: 'textarea',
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
