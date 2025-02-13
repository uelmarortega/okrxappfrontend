<template>
  <div
    v-if="isLoaded && retrospective"
    v-permission="useRetrospective().checkIfAuthCanEdit(retrospective)"
    possiblyRenderUnableToAccessPage
  >
    <Update
      :menus="menuItems"
      :module-name="moduleName"
      :module-list="moduleList"
      :title="title"
      :form="form"
      :show-save-button="false"
      @delete="handleDelete"
    >
      <template v-slot:action_button>
        <div class="flex items-center justify-center">
          <RouterLink
            :to="{ name: 'retrospective', params: { retrospective_id: retrospective.retrospective_id } }"
          >
            <button
              type="button"
              class="px-2 py-1.5 text-base text-center bg-gray-100 text-gray-600 border rounded border-gray-300 hover:bg-gray-300"
            >
              <Fa :icon="['fal', 'eye']" class="mr-1" />
              View Retrospective Board
            </button>
          </RouterLink>
        </div>
      </template>
    </Update>
  </div>
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { useRouter, useRoute } from 'vue-router'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'

//composables
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'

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

// state
const moduleName = ref('Retro Board')
const moduleList = ref('retrospectives.list')
const title = ref('Retro Board')
const form = ref<Form>(
  new Form({
    name: null,
    description: null,

    schedule_id: null,
    start_time: '',
    end_time: '',
    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [],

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
const isLoaded = ref(false)

// computed
const retrospective = computed(() =>
  retrospectiveStore().entries.find(
    (i) => i.retrospective_id === Number(route.params.retrospective_id)
  )
)

function fetchRetrospective() {
  isLoaded.value = false
  retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
      eager_loads: [
        'retrospectiveUsers.user.profile',
        'retrospectiveUsers.user.positions',
        'retrospectiveHuddles.huddle.huddleUsers',
        'retrospectiveFormat.retrospectiveTabs',
        'schedule.scheduleIntegrations'
      ]
    })
    .then((retrospective: any) => {
      isLoaded.value = true
      form.value.name = retrospective.name
      form.value.description = retrospective.description
      form.value.is_using_custom_format = retrospective.is_using_custom_format
      form.value.is_anonymous_entries = retrospective.is_anonymous_entries

      if (retrospective.schedule) {
        form.value.update({
          schedule_id: retrospective.schedule.schedule_id,
          start_date: retrospective.schedule.start_date,
          start_time: retrospective.schedule.start_time,
          end_time: retrospective.schedule.end_time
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
          form.value.custom_retrospective_format_description =
            retrospective.retrospective_format.description
        }
      }
    })
    .catch((error) => console.error('error fetching retrospective', error))
}

function handleDelete() {
  Swal.fire({
    title: `You are about to archive ${form.value.name}.`,
    text: 'This Retro Board will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      retrospectiveStore()
        .delete(Number(route.params.retrospective_id))
        .then(() => {
          scheduleIntegrationStore().clear()
          router.push({ name: 'retrospectives' })
        })
      Swal.close()
    }
  })
}

async function fetchRetroFormatTemplates() {
  await axios
    .get(
      `${
        import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
      }/api/retrospective_formats/templates`
    )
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
