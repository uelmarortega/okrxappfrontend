<template>
  <div class="absolute h-[200px] w-[500px] bottom-2 right-2 bg-white shadow border overflow-hidden">
    <AiVoiceMeter v-if="realtimeApi" :realtimeApi="realtimeApi" />
    <Microphone v-if="realtimeApi" :realtimeApi="realtimeApi" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue';

// libs
import RealTimeApi from '@/lib/RealtimeApi/RealtimeApi';

// relative components
import AiVoiceMeter from './components/AiVoiceMeter.vue';
import Microphone from './components/Microphone.vue';

const realtimeApi = ref(new RealTimeApi());

onMounted(async() => {
  await realtimeApi.value.connect();
  realtimeApi.value.changeTurnEndType('server_vad')
})
</script>