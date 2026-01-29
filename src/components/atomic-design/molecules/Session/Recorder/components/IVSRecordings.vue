<template>
  <div>
    <div v-if="isLoading" class="bg-gray-200 p-3 rounded text-center text-gray-500 dark:bg-black-800">
      <Spinner color="purple" size="6" class="spinner" variant="light" label="Loading..." />
    </div>
    <video v-else class="w-full video-js rounded-md bg-[#0000000a]" ref="video" />
    <div v-if="sessionIVSRecordings.length > 1" class="flex mt-2">
      <div class="mx-auto border bg-gray-100 rounded-md px-3 py-1 gap-2 flex">
        <div v-for="(recording, index) in sessionIVSRecordings" :key="recording.session_ivs_recording_id" v-tippy="{ content: 'Recording ' + (index + 1) }"
          class="cursor-pointer w-4 h-4 rounded-full" :class="index === currentIndex ? 'bg-primary' : 'bg-gray-400'"
          @click="currentIndex = index; updateCurrentVideo(true)"></div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';
import { computed, nextTick, onMounted, ref } from 'vue';
import videojs from 'video.js'
import { Spinner } from 'flowbite-vue';
import type Player from 'video.js/dist/types/player';

// types
import type { Session } from '@/types/Session/Session';

// stores
import { sessionStore } from '@/stores/session/session';
import { sessionIVSRecordingStore } from '@/stores/session/session_ivs_recording';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const isLoading = ref(true)
const video = ref<HTMLVideoElement>()
const currentIndex = ref(0)

// computed
const sessionIVSRecordings = computed(() => sessionIVSRecordingStore().entries.filter(i => i.session_id == props.session.session_id))
const currentRecording = computed(() => sessionIVSRecordings.value[currentIndex.value])

let player: Player | null = null

function fetchSessionIVSRecordings() {
  return sessionStore().find(props.session.session_id, {
    eager_loads: ['sessionIVSRecordings']
  })
}

function initializeVideoPlayer() {
  player = videojs(video.value || '', {
    controls: true,
    sources: [{
      src: `${ import.meta.env.VITE_ENV === 'local' ? 'https://dev.okrx.app' : '' }/${currentRecording.value.recording_s3_key_prefix}/media/hls/master.m3u8`,
      type: 'application/x-mpegURL'
    }],
    poster: `${ import.meta.env.VITE_ENV === 'local' ? 'https://dev.okrx.app' : '' }/${currentRecording.value.recording_s3_key_prefix}/media/thumbnails/thumb0.jpg`
  })

  player.on('ended', () => {
    if(currentIndex.value < sessionIVSRecordings.value.length - 1) {
      currentIndex.value++
      updateCurrentVideo(true)
    } else {
      currentIndex.value = 0
      updateCurrentVideo()
    }
  })
}

function updateCurrentVideo(play: boolean = false) {
  player?.src(`${ import.meta.env.VITE_ENV === 'local' ? 'https://dev.okrx.app' : '' }/${currentRecording.value.recording_s3_key_prefix}/media/hls/master.m3u8`)

  if(play) {
    player?.play()
  }
}

onMounted(() => {
  fetchSessionIVSRecordings()
    .then(() => {
      isLoading.value = false
      nextTick(() => {
        initializeVideoPlayer()
      })
    })
})
</script>