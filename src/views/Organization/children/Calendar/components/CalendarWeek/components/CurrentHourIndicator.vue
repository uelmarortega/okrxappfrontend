<template>
  <div v-if="isCurrentWeek" class="current-hour-indicator" :style="{ top: top + 'px', width: width + 'px' }">
    <div class="current-day" :style="{ width: dayWidth + 'px', left: currentDayLeft + 'px' }"></div>
  </div>
</template>
<script setup lang="ts">
import { timerStore } from '@/stores/timer';
import { differenceInDays, startOfWeek as vStartOfWeek } from 'date-fns';
import { computed, onMounted } from 'vue';

const props = defineProps({
  rowHeight: {
    type: Number,
    default: 100
  },
  rowWidth: {
    type: Number,
    default: 0
  },
  startOfWeek: {
    type: Date,
    required: true
  },
  endOfWeek: {
    type: Date,
    required: true
  },
  isFrequencyDay: {
    type: Boolean,
  },
})

// computed
const top = computed(() => {
  const time = timerStore().dateTime
  const hour = time.getHours()
  const minute = time.getMinutes()

  return (hour + (minute / 60)) * 100
})
const topMargin = computed(() => props.rowHeight * 3)
const width = computed(() => {
  if (props.isFrequencyDay) {
    return props.rowWidth
  }

  var days_diff = differenceInDays(timerStore().date, props.startOfWeek) + 1
  return (props.rowWidth / 7) * days_diff
})
const dayWidth = computed(() => {
  if (props.isFrequencyDay) {
    return props.rowWidth
  }
  return props.rowWidth / 7
})
const currentDayLeft = computed(() => width.value - dayWidth.value)
const isCurrentWeek = computed(() => vStartOfWeek(timerStore().date).getTime() === vStartOfWeek(props.startOfWeek).getTime())

// methods
function positionScrollbar() {
  const scrollable = document.querySelector('#calendar-scrollbar')
  if (scrollable) {
    scrollable.scrollTop = top.value - topMargin.value
  }
}

onMounted(() => {
  setTimeout(() => {
    positionScrollbar()
  }, 50)
})
</script>
<style lang="scss" scoped>
.current-hour-indicator {
    z-index: 3;
    position: absolute;

    &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 1px;
        border-top: 1px dashed #ff4e66;
    }

    .current-day {
        position: absolute;
        background: #ff4e66;
        height: 2px;
        top: 50%;
        transform: translateY(-50%);

        &::before {
            content: '';
            position: absolute;
            top: 50%;
            transform: translateY(-50%) translateX(50%);
            right: 0px;
            height: 8px;
            width: 8px;
            border-radius: 50%;
            background: #ff4e66;
        }
        &::after {
            content: '';
            position: absolute;
            top: 50%;
            transform: translateY(-50%) translateX(-50%);
            left: 0px;
            height: 8px;
            width: 8px;
            border-radius: 50%;
            background: #ff4e66;
        }
    }
}
</style>