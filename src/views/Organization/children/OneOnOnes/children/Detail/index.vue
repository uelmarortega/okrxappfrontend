<template>
  <div v-if="isLoaded && oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex">
      <div class="flex-1 flex">
        <div class="text-lg p-3">
          {{ oneOnOne.name }}
        </div>
        <div class="ml-auto text-lg p-3 pr-[40px]">
          timer here
        </div>
      </div>
      <div class="flex-1 flex">
        <div class="mx-auto text-lg p-3">
          Date Navigation here
        </div>
        <div class="text-lg p-3">
          <SessionControls v-if="authOneOnOneUser" :role="authOneOnOneUser.role" :sessionableId="oneOnOne.one_on_one_id" sessionableType="one_on_one" />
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
        <div class="flex-1 relative border-l bg-gray-50"></div>
      </div>
      <div class="bg-white border-l relative w-[60px]">
        <Macros />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";

// stores
import { oneOnOneStore } from "@/stores/one_on_one/one_on_one";
import { oneOnOneUserStore } from "@/stores/one_on_one/one_on_one_user";
import { authStore } from "@/stores/auth";

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'

// relative components
import Macros from './components/Macros/index.vue'
import ParticipantsVideoFeed from './components/ParticipantsVideoFeed/index.vue'
import Observers from './components/Observers/index.vue'
import Notes from './components/Notes/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()

// computed
const oneOnOne = computed(() => oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id))
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id && i.user_id == authStore().user.user_id))

// functions
function fetch() {
  oneOnOneStore().find(route.params.one_on_one_id.toString(), {
    eager_loads: [
      'oneOnOneUsers.user.profile',
      'videoRoom',
      'todaysSession',
      'latestSession',
    ],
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