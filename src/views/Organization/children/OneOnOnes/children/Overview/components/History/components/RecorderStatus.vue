<template>
  <div v-if="session.pmi_status != SessionStatus.Completed">
    <div>
      <div v-if="isSessionComplete">
        <div
          v-tippy="'View Session Recording'"
          class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white cursor-pointer"
          @click="handleViewRecording"
        >
          <Fa :icon="['fal', 'video']" />
        </div>
      </div>
      <div v-else>
        <div
          v-tippy="'Playback Unavailable'"
          class="px-3 py-1 ml-2 rounded border bg-gray-100 text-gray-500"
        >
          <Fa :icon="['fal', 'video-slash']"></Fa>
        </div>
      </div>
    </div>

    <SessionRecorderModal
      ref="sessionRecorderModal"
      :actionableData="oneOnOne"
      :actionableId="oneOnOne.one_on_one_id"
      :actionableType="Model.OneOnOne"
      :session="session"
    />
  </div>
  <div v-else>
    <router-link
      :to="{ name: 'one_on_one.ai_powered.wrap_up' }"
      v-tippy="'View AI Insights'"
      class="px-3 py-1 ml-2 rounded border bg-white text-primary"
    >
      <Fa :icon="['fas', 'sparkles']" />
    </router-link>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'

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

const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

const isSessionComplete = computed(
  () =>
    props.session.status === 'completed' &&
    props.session.transcription_status === 'completed' &&
    props.session.recording_status === 'completed'
)

function handleViewRecording() {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show()
  }
}
</script>
