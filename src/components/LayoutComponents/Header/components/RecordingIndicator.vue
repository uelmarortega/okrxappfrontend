<template>
  <div class="flex items-center border-l pl-3" v-if="recorderStatus != 'pending'">
    <div class="mr-2 relative border-4 border-gray-500 rounded-full inline-block w-[26px] h-[26px]">
      <Fa :class="recordingBtnColor" class="absolute-center" :icon="['fas', 'circle']" />
    </div>
    {{ recordingText }}
  </div>
</template>
<script setup lang="ts">
import { sessionRecorderStore } from '@/stores/session/session_recorder';
import { computed } from 'vue';


// computed
const recorderStatus = computed(() => sessionRecorderStore().recordingStatus)
const recordingBtnColor = computed(() => {
  switch (recorderStatus.value) {
    case 'pending':
      return 'text-white';
    case 'recording':
      return 'text-danger';
    case 'requesting':
      return 'text-gray-500';
    case 'stopping':
      return 'text-warning';
  }

  return
})

const recordingText = computed(() => {
  switch (recorderStatus.value) {
    case 'recording':
      return 'Recording...';
    case 'stopping':
      return 'Processing recording...';
  }

  return
})
</script>