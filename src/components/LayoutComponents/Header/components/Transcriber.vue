<template>
  <div></div>
</template>
<script setup lang="ts">
// npm dependencies
import { watch } from 'vue';

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus';
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';

// stores
import { sessionStore } from '@/stores/session/session';
import { sessionTranscriberStore } from '@/stores/session/session_transcriber';
import { videoRoomStore } from '@/stores/video_room/video_room';
import Model from '@/enum/modules/Model';

watch(() => [videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result, sessionStore().currentSession?.recording_status, sessionStore().currentSession?.status], () => {
  const session_recording_status = sessionStore().currentSession?.recording_status;
  const session_status = sessionStore().currentSession?.status;
  const sessionable_type = sessionStore().currentSession?.sessionable_type

  if (videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result && (session_recording_status == SessionRecordingStatus.Recording || (sessionable_type == Model.OneOnOne && session_status == SessionStatus.InProgress))) {
    sessionTranscriberStore().startRecording()
  } else if (sessionTranscriberStore().recorder) {
    sessionTranscriberStore().stopRecording()
  }
}, { immediate: true })
</script>