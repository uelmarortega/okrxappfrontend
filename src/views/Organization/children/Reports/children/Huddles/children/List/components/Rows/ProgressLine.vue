<template>
  <div>
    <div v-if="!disabled && !popover_item" class="h-100 progress-row">
      <div class="h-100" :style="`width: ${percent > 0 ? percent : '0'}%`" :class="`${cssClass}`">
        <p class="percent mb-0">{{ percent }}%</p>
      </div>
    </div>
    <div v-else-if="!disabled && popover_item" class="popover-progress">
      <div :class="`${cssClass}`">
        <p class="mb-0 text-center">{{ percent }}%</p>
      </div>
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
  return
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
    color: var(--success) !important;
    background-color: #d9fbea;
  }

  .yellow {
    color: var(--warning) !important;
    background-color: #ffeee2;
  }

  .danger {
    color: var(--danger) !important;
    background-color: #ffe7e6;
  }
}

.popover-progress {
  .success {
    color: var(--success) !important;
  }

  .yellow {
    color: var(--warning) !important;
  }

  .danger {
    color: var(--danger) !important;
  }
}
</style>