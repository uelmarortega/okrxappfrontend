<template>
  <div>
    <div v-if="rippleEffect" class="speaking" :class="animateSpeaking ? 'active' : ''"></div>
    <div
      :style="`transform: translateY(-50%) translateX(-50%) scale(${1 + scale})`"
      class="sound-meter"
    ></div>
  </div>
</template>
<script lang="ts">
// npm dependencies
import type SoundMeter from '@/lib/SoundMeter'
import type { PropType } from 'vue'

export default {
  props: {
    soundMeter: {
      type: Object as PropType<SoundMeter>,
      required: true
    },
    expandSize: {
      type: Number,
      default: 1
    },
    rippleEffect: {
      type: Boolean
    }
  },
  computed: {
    volume() {
      return this.soundMeter.volume || 0
    },
    speaking() {
      return this.volume > 0.05
    },
    scale() {
      var scale = this.volume * this.expandSize

      if (scale > 0.5) {
        return 0.5
      }

      return scale
    }
  },
  data: () => ({
    speakingTimeout: null as any,
    animateSpeaking: false
  }),
  watch: {
    speaking: {
      handler: function () {
        if (this.rippleEffect) {
          if (this.speaking) {
            if (this.speakingTimeout) {
              clearTimeout(this.speakingTimeout)
            }
            this.animateSpeaking = true
          } else {
            if (this.speakingTimeout) {
              clearTimeout(this.speakingTimeout)
            }
            this.speakingTimeout = setTimeout(() => {
              this.animateSpeaking = false
            }, 2000)
          }
        }
      },
      immediate: true
    }
  }
}
</script>
<style lang="scss" scoped>
.sound-meter {
  transition: 200ms ease all;
  background: #2cef91b4;
  position: absolute;
  width: 100%;
  height: 100%;
  left: 50%;
  top: 50%;
  transform: translateY(-50%) translateX(-50%) scale(1.2);
  border-radius: 50%;
}

.speaking {
  left: 50%;
  top: 50%;
  position: absolute;
  content: '';
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 1px solid #ffffff66;
  transform: translateX(-50%) translateY(-50%);

  &.active {
    animation: spread 2s infinite;
  }

  @keyframes spread {
    0% {
      opacity: 0;
      width: 100%;
      height: 100%;
    }

    20% {
      opacity: 1;
    }

    100% {
      opacity: 0;
      width: 200%;
      height: 200%;
    }
  }
}
</style>
