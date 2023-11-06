<template>
  <div v-if="isLoaded && oneOnOne" class="h-full flex flex-col">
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
          <SessionControls
            :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds"
            v-if="authOneOnOneUser"
            :role="authOneOnOneUser.role"
            :sessionableId="oneOnOne.one_on_one_id"
            sessionableType="one_on_one"
          />
        </div>
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex">
        <div class="flex-1 relative">
          <PerfectScrollbar class="!absolute w-full h-full">
            <div class="flex flex-col h-full min-h-[400px]">
              <ParticipantsVideoFeed :one-on-one="oneOnOne" />
              <Notes class="flex-1" />
              <Observers :oneOnOne="oneOnOne" />
            </div>
          </PerfectScrollbar>
        </div>
        <div v-if="!isVideoFeedExpanded" class="flex-1 relative border-l bg-gray-50">
          <router-view :oneOnOne="oneOnOne" />
        </div>
      </div>
      <div class="bg-white border-l relative w-[60px]">
        <Macros />
      </div>
    </div>
  </div>
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

// relative components
import Macros from './components/Macros/index.vue'
import ParticipantsVideoFeed from './components/ParticipantsVideoFeed/index.vue'
import Observers from './components/Observers/index.vue'
import Notes from './components/Notes/index.vue'
import DateNavigation from './components/DateNavigation/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()

// computed
const isVideoFeedExpanded = computed(() => route.name == 'one_on_one.main')
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const authOneOnOneUser = computed(() =>
  oneOnOneUserStore().entries.find(
    (i: any) =>
      i.one_on_one_id == route.params.one_on_one_id && i.user_id == authStore().user?.user_id
  )
)
const disableFloatingVideoFeedForUserIds = computed(() =>
  oneOnOneUserStore()
    .entries.filter(
      (i: any) => i.one_on_one_id == route.params.one_on_one_id && i.role != 'observer'
    )
    .map((i: any) => i.user_id)
)

// functions
function fetch() {
  oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: ['oneOnOneUsers.user.profile', 'videoRoom', 'todaysSession', 'latestSession']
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
