<template>
  <div v-if="isViewable && oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center">
      <div class="flex-1 flex items-center">
        <div v-if="route.name === 'one_on_one.export_preview'">
          <router-link :to="{ name: 'one_on_one.main', query: route.query }" custom v-slot="{ route, href, navigate }">
            <a v-tippy="{ content: '1on1 Room', placement: 'left' }"
              class="px-2 py-1 active:ring-2 focus:ring-2 rounded ml-3" :href="href"
              @click="(evt) => { navigate(evt) }">
              <Fa :icon="['fal', 'arrow-left']" />
            </a>
          </router-link>
        </div>
        <div class="text-lg p-3">
          {{ oneOnOne.name }}
        </div>
        <div v-if="route.name != 'one_on_one.export_preview'">
          <Popover :reference-props="{ class: 'grow flex-col flex' }" :date="currentDate" :one-on-one="oneOnOne"
            :isLoaded="isLoaded">
            <!-- @vue-ignore -->
            <button class="py-1 px-2 text-md focus:outline-none  rounded text-center border border-[#D8DBE2]"
              :class="oneOnOneStore().isExportPdfExpanded ? 'focus:ring-blue-300 focus:ring-2 text-white border-primary bg-primary' : 'focus:ring-gray-300 focus:ring-2 text-gray-500 border-gray-500 bg-white'"
              @click="expandExport()">
              <Fa class="mr-2" :icon="['fal', 'download']" />
              Export
            </button>
          </Popover>
        </div>

        <div class="ml-auto pr-[40px]">
          <SessionTimer />
        </div>
      </div>
      <!-- show in export preview route -->
      <div class="flex-1 flex items-center" v-if="route.name == 'one_on_one.export_preview'">
        <div class="flex mx-auto items-center">
          <div class="mr-2 text-base">Session Date: </div>
          <Popover :reference-props="{ class: 'grow flex-col flex' }" :date="currentDate" :one-on-one="oneOnOne"
            :isLoaded="isLoaded" v-tippy="'View session dates'">
            <!-- @vue-ignore -->
            <button class="text-lg flex items-center text-primary" @click="expandExport()">
              {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'cccc, LLL do, yyyy') }}
            </button>
          </Popover>
        </div>
      </div>
      <div class="flex items-center" :class="{ 'flex-1': route.name != 'one_on_one.export_preview' }">
        <div class="mx-auto" v-if="route.name != 'one_on_one.export_preview'">
          <DateNavigation :oneOnOne="oneOnOne" />
        </div>
        <div class="text-lg px-3">
          <SessionControls :oneOnOne="oneOnOne" />
        </div>
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex">
        <div class="flex-1 relative" v-if="route.name != 'one_on_one.export_preview'">
          <PerfectScrollbar class="!absolute w-full h-full">
            <div class="flex flex-col h-full min-h-[400px]">
              <ParticipantsVideoFeed :one-on-one="oneOnOne" />
              <Notes :one-on-one="oneOnOne" class="flex-1" :session="currentSession" />
              <Observers :oneOnOne="oneOnOne" />
            </div>
          </PerfectScrollbar>
        </div>
        <div v-if="!isVideoFeedExpanded" class="flex-1 relative border-l bg-gray-50">
          <div v-if="isFetchingSession" class="p-6 absolute-center w-[80%]">
            <LoaderPlaceholder />
          </div>
          <PerfectScrollbar v-else class="!absolute w-full h-full">
            <router-view :oneOnOne="oneOnOne" :currentDate="currentDate" :session="currentSession"
              :filterExportForm="filterExportForm" />
          </PerfectScrollbar>
        </div>

        <!-- export macro pdf -->
        <!-- @vue-ignore -->
        <ExportMacro class="border-l"
          v-if="oneOnOneStore().isExportPdfExpanded || route.name === 'one_on_one.export_preview'"
          @filter-form-export="filterExport" />
      </div>
      <div class="bg-white border-l relative w-[60px]" v-if="route.name != 'one_on_one.export_preview'">
        <Macros />
      </div>
    </div>
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { format } from 'date-fns'

// composables
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { sessionStore } from '@/stores/session/session'
import { userSignatureStore } from '@/stores/user_signature/user_signature'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// common components
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import Macros from './components/Macros/index.vue'
import ParticipantsVideoFeed from './components/ParticipantsVideoFeed/index.vue'
import Observers from './components/Observers/index.vue'
import Notes from './components/Notes/index.vue'
import DateNavigation from './components/DateNavigation/index.vue'
import SessionControls from './components/SessionControls.vue'
// @ts-ignore
import Popover from './components/Export/index.vue'
// @ts-ignore
import ExportMacro from './components/Export/Macros/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()
const currentDate = format(new Date, 'y-LL-dd')
const isFetchingSession = ref(true)
const filterExportForm = ref({})
let abortController: AbortController

// computed
const isVideoFeedExpanded = computed(() => route.name == 'one_on_one.main')
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const oneOnOneUsers = computed(() => oneOnOneUserStore().entries.filter(i => i.one_on_one_id === oneOnOne.value?.one_on_one_id))
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value)
  }
  return
})
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === oneOnOne.value?.one_on_one_id && i.sessionable_type === Model.OneOnOne && i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)

// methods
async function fetch() {
  await oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: ['oneOnOneUsers.user.profile', 'videoRoom', 'latestSession']
    })
    .then(() => {
      isLoaded.value = true
    })
}
function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        sessionable_id: oneOnOne.value?.one_on_one_id,
        sessionable_type: Model.OneOnOne,
        session_date: format(oneOnOneStore().currentDate, 'yyyy-MM-dd'),
        eager_loads: ["coachingLog"]
      },
      abort_controller: abortController,
      use_fetch_history: true
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

// re-initialized signature here - ensuring it is loaded inside 
function fetchUserSignature() {
  userSignatureStore().get({
    params: {
      user_ids: [
        ...oneOnOneUsers.value.map(i => i.user_id)
      ],
    },
  })
}

function expandExport() {
  // @ts-ignore
  oneOnOneStore().toggleExport()
}

function filterExport(form: any) {
  filterExportForm.value = form
}

onMounted(async () => {
  oneOnOneStore().listen(route.params.one_on_one_id.toString())
  await fetch()
  fetchUserSignature()
})

watch(
  () => oneOnOneStore().currentDate,
  () => {
    fetchSession()
  }
)

watch(
  () => route.params.one_on_one_id,
  () => {
    // @ts-ignore
    oneOnOneStore().isExportPdfExpanded = false
  }
)
</script>
