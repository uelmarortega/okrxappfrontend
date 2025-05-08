<template>
  <div v-if="realtimeApi?.hasError" class="p-4 text-danger">
    Something went wrong. Please try again.
  </div>
  <div v-else class="h-full flex">
    <div class="border-r w-[300px] bg-[#fafafa] dark:border-r-gray-600">
      <img src="/images/ai/processing.gif" />
      <div v-if="realtimeApi">
        <div class="relative">
          <AiVoiceMeter :realtimeApi="realtimeApi" />
        </div>
        <Microphone :realtimeApi="realtimeApi" />
      </div>
    </div>
    <div class="flex-1 relative">
      <Conversation v-if="realtimeApi" :realtime-api="realtimeApi" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, onUnmounted, ref, type PropType } from 'vue'

// libs
import RealTimeApi from '@/lib/RealtimeApi/RealtimeApi'

// relative components
import AiVoiceMeter from './components/AiVoiceMeter.vue'
import Microphone from './components/Microphone.vue'
import Conversation from './components/Conversation/index.vue'

const props = defineProps({
  instructions: {
    type: String
  },
  contextItems: {
    type: Array as PropType<Array<{ role: string; content: string }>>
  }
})

const realtimeApi = ref<RealTimeApi>()

// functions
function addContext(items: Array<{ role: string; content: string }>) {
  realtimeApi.value?.addContext(items)
}

onMounted(async () => {
  realtimeApi.value = new RealTimeApi(props.instructions)
  await realtimeApi.value.connect()
  realtimeApi.value.changeTurnEndType('server_vad')
  realtimeApi.value.addContext(props.contextItems)
  realtimeApi.value.client.sendUserMessageContent([
    {
      type: 'input_text',
      text: 'Hey Alix!'
    }
  ])
})
onUnmounted(() => {
  realtimeApi.value?.disconnect()
})

defineExpose({
  addContext
})
</script>
