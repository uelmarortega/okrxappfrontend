<template>
  <div v-if="meetingStatus != SessionStatus.Completed">
    <div>
      <div v-if="isSessionComplete">
        <div v-tippy="'View Session Recording'"
          class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white cursor-pointer dark:bg-black-600 dark:text-white dark:border-gray-600" @click="handleViewRecording">
          <Fa :icon="['fal', 'video']" />
        </div>
      </div>
      <div v-else>
        <div v-tippy="'Playback Unavailable'" class="px-3 py-1 ml-2 rounded border bg-gray-100 text-gray-500 bg-gray-100 text-gray-500 dark:bg-black-900 dark:border-gray-600 dark:text-black-400">
          <Fa :icon="['fal', 'video-slash']"></Fa>
        </div>
      </div>
    </div>

    <SessionRecorderModal ref="sessionRecorderModal" :actionableData="oneOnOne" :actionableId="oneOnOne.one_on_one_id"
      :actionableType="Model.OneOnOne" :session="session" />
  </div>
  <div v-else>
    <div v-tippy="'View AI Insights'"
      class="px-3 py-1 ml-2 cursor-pointer rounded border text-primary bg-white dark:bg-black-600 dark:text-white dark:border-gray-600"
      @click="handleViewPostMeeting">
      <Fa :icon="['fas', 'sparkles']" />
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Cookies from 'js-cookie'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import Model from '@/enum/modules/Model'

// common components
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const route = useRoute()
const router = useRouter()
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

const isSessionComplete = computed(
  () =>
    props.session.status === 'completed' &&
    props.session.transcription_status === 'completed' &&
    props.session.recording_status === 'completed'
)

const meetingStatus = computed(() => {
  var post_meeting_status: any

  try {
    post_meeting_status = JSON.parse(props.session?.pmi_status || '{}')
  } catch (err) {
    // 
  }

  return post_meeting_status?.standard_report || props.session.pmi_status
})


function handleViewRecording() {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show()
  }
}

function handleViewPostMeeting() {
  router.push({ name: 'one_on_one.ai_powered.wrap_up', params: { one_on_one_id: props.session.sessionable_id }, query: { session_date: props.session.session_date, ...(route.query.trashed && { trashed: route.query.trashed }) } })
  setTimeout(() => {
    Cookies.set('wrap_up_from', 'overview', { expires: 365 })
  })
}
</script>
