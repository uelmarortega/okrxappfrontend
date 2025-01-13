<template>
  <div class="absolute h-[200px] w-[500px] bottom-2 right-2 bg-white shadow border">
    <AiVoiceMeter v-if="realtimeApi" :realtimeApi="realtimeApi" />
  </div>
</template>
<script setup lang="ts">
import RealTimeApi from '@/lib/RealtimeApi/RealtimeApi';
import { onMounted, ref } from 'vue';
import AiVoiceMeter from './components/AiVoiceMeter.vue';

//  

const realtimeApi = ref(new RealTimeApi());

onMounted(async() => {
  await realtimeApi.value.connect();
  realtimeApi.value.changeTurnEndType('server_vad')
})
</script>