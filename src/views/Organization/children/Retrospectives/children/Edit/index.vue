<template>
  <div>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :title="title" :form="form"
      @delete="handleDelete" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onBeforeMount } from 'vue'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import Form from '@/lib/Form'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { useRouter, useRoute } from 'vue-router'

//types
import type { Huddle } from '@/types/Huddle/Huddle'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'retrospectives.edit.general',
    fields: ['name', 'description', 'start_date', 'start_time', 'end_time', 'participants']
  },
  {
    name: 'Participants',
    link: 'retrospectives.edit.participants',
    fields: ['huddle_ids']
  },
  {
    name: 'Retro Format',
    link: 'retrospectives.edit.retro_format',
    fields: ['retrospective_format']
  },
  {
    name: 'Misc',
    link: 'retrospectives.edit.misc',
    fields: ['is_anonymous_entries', 'is_with_random_question']
  }
]

const route = useRoute()
const router = useRouter()
const moduleName = ref('Retro Board')
const moduleList = ref('retrospectives.list')
const title = ref('Retro Board')

const form: any = ref(
  new Form({
    name: null,
    description: null,
    schedule_id: null,
    start_date: null,
    start_time: start_time,
    end_time: end_time,
    participants: [],

    huddles: [],

    retrospective_format: 'GoTeam Retro',
    is_using_custom_format: false,
    custom_retrospective_format: {
      img: null,
      name: null,
      description: null,
      retrospective_tabs: []
    },

    is_anonymous_entries: false,
    is_with_random_question: true
  })
)

function fetchRetrospective() {
  retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
      eager_loads: [
        'retrospectiveUsers.user.profile',
        'retrospectiveUsers.user.positions',
        'retrospectiveHuddles.huddle.huddleUsers',
        'retrospectiveFormat.retrospectiveTabs',
        'schedule'
      ]
    })
    .then((retrospective: any) => {
      form.value.name = retrospective.name
      form.value.description = retrospective.description
      form.value.is_using_custom_format = retrospective.is_using_custom_format
      form.value.is_anonymous_entries = retrospective.is_anonymous_entries

      if (retrospective.schedule) {
        form.value.update({
          'schedule_id': retrospective.schedule.schedule_id,
          'start_date': retrospective.schedule.start_date,
          'start_time': retrospective.schedule.start_time,
          'end_time': retrospective.schedule.end_time,
        })
      }

      if (retrospective.retrospective_users) {
        form.value.participants = retrospective.retrospective_users
      }

      if (retrospective.retrospective_huddles) {
        form.value.huddles = retrospective.retrospective_huddles.map((retro_huddles: { huddle: Huddle }) => {
          return { ...retro_huddles.huddle }
        })
      }

      if (retrospective.retrospective_format) {
        form.value.retrospective_format = retrospective.retrospective_format.name
        if (retrospective.is_using_custom_format) {
          form.value.custom_retrospective_format.img = retrospective.retrospective_format.img
          form.value.custom_retrospective_format.retrospective_tabs = retrospective.retrospective_format.retrospective_tabs
        }
      }
    })
    .catch(error => console.error('error fetching retrospective', error))
}

function handleDelete() {

}

onBeforeMount(() => fetchRetrospective())
</script>
