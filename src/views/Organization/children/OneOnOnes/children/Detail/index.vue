<template>
  <div v-if="isLoaded" class="h-full flex flex-col">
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
          <SessionButton :oneOnOne="oneOnOne" />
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

// types
import type { OneOnOne } from "@/types/OneOnOne/OneOnOne";

// relative components
import Macros from './components/Macros/index.vue'
import ParticipantsVideoFeed from './components/ParticipantsVideoFeed/index.vue'
import Observers from './components/Observers/index.vue'
import Notes from './components/Notes/index.vue'
import SessionButton from './components/SessionButton/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()

// computed
const oneOnOne = computed<OneOnOne>(() => oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id))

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