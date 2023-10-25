<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import Form from '@/lib/Form'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

const menuItems = ref<{ name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'retrospectives.create.general'
  },
  {
    name: 'Participants',
    link: 'retrospectives.create.participants'
  },
  {
    name: 'Retro Format',
    link: 'retrospectives.create.retro_format'
  },
  {
    name: 'Misc',
    link: 'retrospectives.create.misc'
  }
]

const moduleName = ref('Retro Board')
const moduleList = ref('retrospectives.list')

const form: any = ref(
  new Form({
    name: null,
    description: null,

    start_date: null,

    retrospective_format: 'GoTeam Retro',

    is_anonymous_entries: false,
    is_with_random_question: true,

    participants: [],
    huddle_ids: [],
    custom_retrospective_format: {
      img: null,
      name: null,
      description: null,
      retrospective_tabs: []
    },
    is_using_custom_format: false,

    // schedule fields
    start_time: start_time,
    end_time: end_time
  })
)
</script>
