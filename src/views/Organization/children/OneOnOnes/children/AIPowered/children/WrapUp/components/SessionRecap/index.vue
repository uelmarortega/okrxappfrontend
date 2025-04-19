<template>
  <!-- DONT FORGET TO CHANGE PREV SESSION TO CURRENT SESSION -->
  <div v-if="isFetchingSession" class="p-4 w-[80%]">
    <LoaderPlaceholder />
  </div>

  <div v-else>
    <div v-if="prevSession" class="p-4 pr-6">

      <div class="flex items-center">
        <div class="mb-2 text-md mr-auto dark:text-white"
          v-if="prevSession.recording_status == 'completed' && prevSession.transcription_status == 'completed'"> 1-on-1
          Meeting w/{{ userMember?.profile?.first_name }} Recap</div>

        <PopoverDownload :session="prevSession" v-if="prevSession?.video_recording_url">
          <Button size="sm" color="light" class="rounded-md !text-gray-700 dark:!bg-black-600 dark:focus:ring-0 dark:!text-white">
            <Fa :icon="['fal', 'download']" class="mr-1"></Fa> Download
          </Button>
        </PopoverDownload>
      </div>

      <div class="flex justify-center items-center">
        <div class="text-3xl pt-6"
          v-if="prevSession.recording_status != 'completed' && prevSession.transcription_status != 'completed'">
          <div class="text-center mb-3 text-gray-500 dark:text-black-400">
            <Fa :icon="['fal', 'video-slash']" />
          </div>
          <div class="text-center dark:text-black-400">
            Playback Unavailable
            <div class="text-sm text-gray-500 dark:text-black-400">
              The recording for this session is currently unavailable, or no recording occurred.
            </div>
          </div>
        </div>

        <Recorder :isSummaryVisible="false" :actionableData="oneOnOne" :actionableId="oneOnOne.one_on_one_id"
          :session="prevSession" v-else />
      </div>
    </div>

    <!-- for newly created 1:1 or no total history -->
    <div v-else>
      <div class="flex justify-center items-center">
        <div class="text-3xl pt-6">
          <div class="text-center mb-3 text-gray-500 dark:text-black-400">
            <Fa :icon="['fal', 'video-slash']" />
          </div>
          <div class="text-center dark:text-black-400">
            Playback Unavailable
            <div class="text-sm text-gray-500 dark:text-black-400">
              Playback is currently unavailable as this is a newly created 1:1 session and no recording has been made.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, type Ref, onActivated } from 'vue'
import { Button } from 'flowbite-vue';
import { format } from 'date-fns';

// stores
import { sessionStore } from '@/stores/session/session'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// enums
import Model from '@/enum/modules/Model'

//common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Recorder from '@/components/atomic-design/molecules/Session/Recorder/index.vue';

// relative components
import PopoverDownload from './components/PopoverDownload.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})


const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)

//CHANGE THIS TO CURRENT SESSION
const prevSession: Ref<Session> = ref({} as Session)
const isFetchingSession = ref(true)
let abortController: AbortController

function fetchSession() {
  console.log("test")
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
        session_date: format(oneOnOneStore().currentDate, 'yyyy-MM-dd'), // making sure that we are in the right date if navigate to previous session
        previous: 'completed',
        not_paginated: true
      },
      abort_controller: abortController
    }).then((data) => {
      prevSession.value = data.data[0]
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