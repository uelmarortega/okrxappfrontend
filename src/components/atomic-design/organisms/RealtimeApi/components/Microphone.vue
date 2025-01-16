<template>
  <div>
    <div class="microphone-container">
      <div class="ripple-container">
        <div class="ripple" :style="{ transform: 'scale(' + amplitude + ')' }">
          <!--  -->
        </div>
      </div>

      <button
        class="active:bg-[#802df6] active:text-white absolute-center h-[50px] w-[50px] rounded-full shadow-sm border"
        :class="
          realtimeApi.canPushToTalk
            ? 'bg-white text-[#802df6]'
            : 'bg-[#802df6] text-white'
        "
      >
        <div class="absolute-center">
          <Fa :icon="['fal', 'microphone']" size="xl" />
        </div>
      </button>
    </div>

    <div v-if="realtimeApi.canPushToTalk" class="text-center text-gray-600 text-sm">
      <span v-if="realtimeApi.isRecording">Release to send</span>
      <span v-else>Press to speak</span>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from "vue";

// libs
// @ts-ignore
import { normalizeArray } from "@/lib/RealtimeApi/utils/wav_renderer.ts";

const props = defineProps({
  realtimeApi: {
    type: Object,
    required: true,
  },
});

const amplitude = ref<number>(0);

// functions
function animateSoundMeters() {
  const render = () => {
    try {
      const points = normalizeArray(
        (props.realtimeApi?.wavRecorder?.recording
          ? props.realtimeApi.wavRecorder.getFrequencies("voice")
          : { values: new Float32Array([0]) }
        ).values,
        1,
        true
      );
      amplitude.value = (points[0] * 1) + 1;
    } catch (e) {
      console.error(e);
    }
    window.requestAnimationFrame(render);
  };
  render();
}

onMounted(() => {
  animateSoundMeters();
});
</script>
<style lang="scss" scoped>
.microphone-container {
  position: absolute;
  height: 50px;
  width: 50px;
  bottom: 10px;
  right: 10px;
  .ripple-container {
    position: relative;
    height: 50px;
    width: 50px;

    .ripple {
      position: absolute;
      border-radius: 50%;
      height: 100%;
      width: 100%;
      background: #802df6;
    }
  }
}
</style>
