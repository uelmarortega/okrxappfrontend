<template>

  <div v-if="isFetchingSession" class="p-4 w-[80%]">
    <LoaderPlaceholder />
  </div>

  <div v-else>

    <div v-if="prevSession">
      <CoachingLogDetails :oneOnOne="oneOnOne" :currentDate="currentDate" :session="prevSession"
        v-if="prevSession?.coaching_log" />

      <div v-else>
        <div class="flex justify-center items-center">
          <div class="text-3xl pt-6">
            <div class="text-center mb-3 text-gray-500">
              <img src="@/assets/images/icons/no-coaching-log.svg" class="w-[37px] mx-auto" />
            </div>
            <div class="text-center dark:text-black-400">
              No Coaching Log Available
              <div class="text-sm text-gray-500 dark:text-black-400">
                The coaching log is unavailable because it was not completed during the previous meeting.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- for newly created 1:1 or no total history -->
    <div v-else>
      <div class="flex justify-center items-center">
        <div class="text-3xl pt-6">
          <div class="text-center mb-3 text-gray-500">
            <img src="@/assets/images/icons/no-coaching-log.svg" class="w-[37px] mx-auto" />
          </div>
          <div class="text-center dark:text-black-400">
            No Coaching Log Available
            <div class="text-sm text-gray-500 dark:text-black-400">
              Coaching Log is currently unavailable as this is a newly created 1:1 session.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, type Ref, onActivated } from 'vue'
import { format } from 'date-fns'

// stores
import { sessionStore } from '@/stores/session/session'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
import Model from '@/enum/modules/Model'

//common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import CoachingLogDetails from '@/views/Organization/children/OneOnOnes/children/Detail/children/Coaching/index.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

const currentDate = ref(format(new Date(), 'y-LL-dd'))
const prevSession: Ref<Session> = ref({} as Session)
const isFetchingSession = ref(true)
let abortController: AbortController

function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        sessionable_id: props.oneOnOne?.one_on_one_id,
        sessionable_type: Model.OneOnOne,
        previous: 'completed',
        not_paginated: true,
        eager_loads: ["coachingLog", "attendances"]
      },
      abort_controller: abortController
    }).then((data) => {
      prevSession.value = data.data[0]

      if (prevSession.value.session_date) {
        currentDate.value = format(new Date(prevSession.value.session_date), 'y-LL-dd')
      }
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

onMounted(async () => {
  await fetchSession()
})

onActivated(() => {
  fetchSession()
})

</script>