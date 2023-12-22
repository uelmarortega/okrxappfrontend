<template>
  <div v-if="isViewable && oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center">
      <div class="flex-1 flex items-center">
        <div class="text-lg p-3">
          {{ oneOnOne.name }}
        </div>
        <div class="ml-auto pr-[40px]">
          <SessionTimer />
        </div>
      </div>
      <div class="flex-1 flex items-center">
        <div class="mx-auto">
          <DateNavigation :oneOnOne="oneOnOne" />
        </div>
        <div class="text-lg px-3">
          <SessionControls :oneOnOne="oneOnOne" />
        </div>
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex">
        <div class="flex-1 relative">
          <PerfectScrollbar class="!absolute w-full h-full">
            <div class="flex flex-col h-full min-h-[400px]">
              <ParticipantsVideoFeed :one-on-one="oneOnOne" />
              <Notes :one-on-one="oneOnOne" class="flex-1" />
              <Observers :oneOnOne="oneOnOne" />
            </div>
          </PerfectScrollbar>
        </div>
        <div v-if="!isVideoFeedExpanded" class="flex-1 relative border-l bg-gray-50">
          <div v-if="sessionFetcher?.isFetchingSession.value" class="p-6 absolute-center w-[80%]">
            <LoaderPlaceholder />
          </div>
          <PerfectScrollbar v-else class="!absolute w-full h-full">
            <router-view :oneOnOne="oneOnOne" :currentDate="currentDate" />
          </PerfectScrollbar>
        </div>
      </div>
      <div class="bg-white border-l relative w-[60px]">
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
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { format } from 'date-fns'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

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
import useSessionFetcher from '@/composables/utils/OneOnOne/useSessionFetcher'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

// states
const isLoaded = ref(false)
const route = useRoute()
const currentDate = format(new Date, 'y-LL-dd')

// computed
const isVideoFeedExpanded = computed(() => route.name == 'one_on_one.main')
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const sessionFetcher = computed(() => {
  if (oneOnOne.value) {
    return useSessionFetcher(oneOnOne.value.one_on_one_id, 'one_on_one')
  }
  return
})
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value)
  }
  return
})

// methods
function fetch() {
  oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: ['oneOnOneUsers.user.profile', 'videoRoom', 'latestSession']
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  oneOnOneStore().listen(route.params.one_on_one_id.toString())
  fetch()
})
</script>
