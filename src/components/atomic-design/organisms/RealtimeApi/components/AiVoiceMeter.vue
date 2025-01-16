<template>
  <div>
    <canvas ref="serverCanvas" class="absolute-center tw-h-[100% - 50px] tw-w-[100% - 50px]" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import RealTimeApi from '@/lib/RealtimeApi/RealtimeApi'
import { WavRenderer } from '@/lib/RealtimeApi/utils/wav_renderer'
import { onMounted, ref, type PropType } from 'vue'

const props = defineProps({
  realtimeApi: {
    type: Object as PropType<RealTimeApi>,
    required: true
  }
})

const serverCanvas = ref<HTMLCanvasElement>()

function animateSoundMeters() {
  let serverCtx: any

  const render = () => {
    try {
      if (serverCanvas.value) {
        if (!serverCanvas.value.width || !serverCanvas.value.height) {
          serverCanvas.value.width = serverCanvas.value.offsetWidth
          serverCanvas.value.height = serverCanvas.value.offsetHeight
        }
        serverCtx = serverCtx || serverCanvas.value.getContext('2d')
        if (serverCtx) {
          serverCtx.clearRect(0, 0, serverCanvas.value.width, serverCanvas.value.height)
          const result = props.realtimeApi?.wavStreamPlayer?.analyser
            ? props.realtimeApi.wavStreamPlayer.getFrequencies('voice')
            : { values: new Float32Array([0]) }
          WavRenderer.drawBars(
            serverCanvas.value,
            serverCtx,
            result.values,
            '#802df6',
            0,
            5,
            8,
            true
          )
        }
      }
    } catch (e) {
      console.error(e)
    }
    window.requestAnimationFrame(render)
  }
  render()
}

onMounted(() => {
  animateSoundMeters()
})
</script>
