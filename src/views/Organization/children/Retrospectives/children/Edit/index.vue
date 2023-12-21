<template>
  <div>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :title="title" :form="form"
      :show-save-button="false" @delete="handleDelete" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue'
import axios from 'axios'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import Form from '@/lib/Form'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { useRouter, useRoute } from 'vue-router'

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

    templates: [],

    retrospective_format: null,
    retrospective_format_name: '',
    is_using_custom_format: false,
    custom_retrospective_format_name: '',
    custom_retrospective_format_description: '',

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
        form.value.huddles = retrospective.retrospective_huddles
      }

      if (retrospective.retrospective_format) {
        form.value.retrospective_format = retrospective.retrospective_format
        form.value.retrospective_format_name = retrospective.retrospective_format.name
        if (retrospective.is_using_custom_format) {
          form.value.custom_retrospective_format_name = retrospective.retrospective_format.name
          form.value.custom_retrospective_format_description = retrospective.retrospective_format.description
        }
      }
    })
    .catch(error => console.error('error fetching retrospective', error))
}

function handleDelete() {
  Swal.fire({
    title: 'Discard New Retro Board',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      retrospectiveStore()
        .delete(Number(route.params.retrospective_id))
        .then(() => {
          router.push({ name: 'retrospectives' })
        })
      Swal.close()
    }
  })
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
  fetchRetrospective()
  fetchRetroFormatTemplates()
})
</script>
