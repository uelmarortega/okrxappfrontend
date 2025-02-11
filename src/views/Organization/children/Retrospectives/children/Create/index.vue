<template>
  <div>
    <Create
      :menus="menuItems"
      :module-name="moduleName"
      :module-list="moduleList"
      :form="form"
      :store="retrospectiveStore()"
      @successful="
        (data) =>
          router.push({
            name: 'retrospective',
            params: { retrospective_id: data.retrospective_id }
          })
      "
    />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format } from 'date-fns'
import { onMounted, ref } from 'vue'
import axios from 'axios'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'

//utils
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import Form from '@/lib/Form'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { useRouter } from 'vue-router'
import { authStore } from '@/stores/auth'
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'retrospectives.create.general',
    fields: ['name', 'description', 'start_date', 'start_time', 'end_time', 'participants']
  },
  {
    name: 'Participants',
    link: 'retrospectives.create.participants',
    fields: ['huddle_ids']
  },
  {
    name: 'Retro Format',
    link: 'retrospectives.create.retro_format',
    fields: [
      'custom_retrospective_format_name',
      'custom_retrospective_format_retrospective_tabs',
    ]
  },
  {
    name: 'Misc',
    link: 'retrospectives.create.misc',
    fields: ['is_anonymous_entries', 'is_with_random_question']
  }
]

const router = useRouter()
const moduleName = ref('Retro Board')
const moduleList = ref('retrospectives.list')
const form = ref<Form>(
  new Form({
    name: null,
    description: null,
    start_date: null,
    start_time: start_time,
    end_time: end_time,
    send_to: {
      microsoft: false,
      google: false,
    },

    huddles: [],
    facilitators: [],
    members: [],

    participants: [],

    huddle_ids: [],

    retrospective_format: 'GoTeam Retro',
    is_using_custom_format: false,
    custom_retrospective_format_name: null,
    custom_retrospective_format_description: null,
    custom_retrospective_format_img: null,
    custom_retrospective_format_retrospective_tabs: [],
    
    templates: [],

    is_anonymous_entries: false,
    is_with_random_question: true,

    is_recurring: false,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      {
        alias: dayInitial(),
        name: format(new Date(), 'iiii'),
        day_of_week: 'day-' + format(new Date(), 'e')
      }
    ],
  })
)

// functions
function dayInitial() {
  let dayToday = format(new Date(), 'iiiiii')

  return !['Th', 'Sa', 'Su'].includes(dayToday) ? dayToday.charAt(0) : dayToday
}
async function fetchRetroFormatTemplates() {
  await axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/retrospective_formats/templates`)
    .then((templates) => {
      form.value.templates = templates.data
    })
    .catch((error) => {
      console.log('error fetching retro formats', error)
    })
}

onMounted(() => {
  fetchRetroFormatTemplates()
  form.value.facilitators = [authStore().user]
  form.value.participants = [{user_id: authStore().user?.user_id, role: RetrospectiveUserRole.Facilitator}]
})
</script>
