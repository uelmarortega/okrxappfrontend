<template>
  <div></div>
</template>
<script setup lang="ts">
import { watch } from 'vue';

import { sessionStore } from '@/stores/session/session';
import { sessionTranscriberStore } from '@/stores/session/session_transcriber';
import { videoRoomStore } from '@/stores/video_room/video_room';
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';

watch(() => [videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result, sessionStore().currentSession?.recording_status], () => {
  if (videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result && sessionStore().currentSession?.recording_status == SessionRecordingStatus.Recording) {
    sessionTranscriberStore().startRecording()
  } else if (sessionTranscriberStore().recorder) {
    sessionTranscriberStore().stopRecording()
  }
}, { immediate: true })
</script>