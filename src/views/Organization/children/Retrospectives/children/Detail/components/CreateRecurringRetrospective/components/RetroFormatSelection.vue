<template>
  <div>
    <RetroFormat :form="form" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// relative components
import RetroFormat from '../../../../Create/RetroFormat/index.vue'
import { end_time, start_time } from '@/composables/utils/useDefaultScheduleTime';
import axios from 'axios';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// refs
const form = ref(
  new Form({
    name: null,
    description: null,
    start_date: null,
    start_time: start_time,
    end_time: end_time,
    send_to_microsoft_teams: false,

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
  })
)

// functions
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
})
</script>
