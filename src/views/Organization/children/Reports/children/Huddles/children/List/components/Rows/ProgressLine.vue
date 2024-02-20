<template>
  <div>
    <div v-if="!disabled && !popover_item" class="h-full progress-row">
      <div class="h-[20px]" :style="`width: ${percent > 0 ? percent : '0'}%`" :class="`${cssClass}`">
        <p class="percent mb-0">{{ percent }}%</p>
      </div>
    </div>
    <div v-else-if="!disabled && popover_item" class="popover-progress">
      <div :class="`${cssClass}`" class="h-[20px]">
        <p class="mb-0 text-center">{{ percent }}%</p>
      </div>
    </div>
    <div v-else class="text-base text-center">
      -
    </div>
  </div>
</template>

<script setup type="ts">
// npm dependencies
import { computed } from 'vue';

const props = defineProps({
  percent: {
    required: true,
    default: 0,
  },
  color: {
    type: String,
  },
  toleranceFrom: {
    default: 80,
  },
  toleranceTo: {
    default: 50,
  },
  disabled: {
    type: Boolean,
  },
  popover_item: {
    type: Boolean,
    default: false
  }
})

const cssClass = computed(() => {
  if (props.color) {
    return props.color
  } else if (props.percent >= props.toleranceFrom) {
    return 'success'
  } else if (props.percent >= props.toleranceTo) {
    return 'yellow'
  } else {
    return 'danger'
  }
})
</script>

<style lang="scss" scoped>
.progress-row {
  position: relative;
  border-radius: 0 !important;

  .percent {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .success {
    color: #34D188 !important;
    background-color: #d9fbea;
  }

  .yellow {
    color: #FFA953 !important;
    background-color: #ffeee2;
  }

  .danger {
    color: #FF4E66 !important;
    background-color: #ffe7e6;
  }
}

.popover-progress {
  .success {
    color: #34D188 !important;
  }

  .yellow {
    color: #FFA953 !important;
  }

  .danger {
    color: #FF4E66 !important;
  }
}
</style>