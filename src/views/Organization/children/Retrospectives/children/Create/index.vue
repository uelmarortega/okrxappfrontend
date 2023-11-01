<template>
  <div>
    <Create
      :menus="menuItems"
      :module-name="moduleName"
      :module-list="moduleList"
      :form="form"
      :store="retrospectiveStore()"
      @successful="(data) => router.push({ name: 'retrospective', params: { retrospective_id: data.retrospective_id } })"
    />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import Form from '@/lib/Form'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { useRouter } from 'vue-router'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'retrospectives.create.general',
    fields: [
      'name',
      'description',
      'start_date',
      'start_time',
      'end_time',
      'participants'
    ],
  },
  {
    name: 'Participants',
    link: 'retrospectives.create.participants',
    fields: ['huddle_ids'],
  },
  {
    name: 'Retro Format',
    link: 'retrospectives.create.retro_format',
    fields: [
      'retrospective_format'
    ],
  },
  {
    name: 'Misc',
    link: 'retrospectives.create.misc',
    fields: [
      'is_anonymous_entries',
      'is_with_random_question'
    ],
  }
]

const router = useRouter()
const moduleName = ref('Retro Board')
const moduleList = ref('retrospectives.list')

const form: any = ref(
  new Form({
    name: null,
    description: null,
    start_date: null,
    start_time: start_time,
    end_time: end_time,
    participants: [],
    
    huddle_ids: [],

    retrospective_format: 'GoTeam Retro',
    is_using_custom_format: false,
    custom_retrospective_format: {
      img: null,
      name: null,
      description: null,
      retrospective_tabs: []
    },

    is_anonymous_entries: false,
    is_with_random_question: true,
  })
)
</script>
