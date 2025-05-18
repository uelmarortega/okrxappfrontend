<template>
  <div class="calendar-row border-b dark:border-b-gray-600" :style="{ height: rowHeight + 'px' }">
    <div class="row-time flex flex-col dark:!border-gray-600">
      <div class="time py-1 dark:text-white">
        {{ time.text }}
      </div>
    </div>
    <div class="middle-mark"></div>
    <div class="flex h-full">
      <Day :time="time" :day="day" v-for="day in weekDays" :key="day.name" />
    </div>
  </div>
</template>

<script setup lang="ts">
// relative components
import Day from './components/Day.vue'

defineProps({
  time: {
    type: Object,
    required: true
  },
  rowHeight: {
    type: Number,
    default: 100
  },
  weekDays: {
    type: Array<any>,
    default: () => []
  }
})
</script>

<style lang="scss" scoped>
.calendar-row {
  position: relative;

  .row-time {
    position: absolute;
    right: 0px;
    height: 100%;
    width: calc(100% + 100px);
    border-color: #dbdbdb;
  }

  .middle-mark {
    position: absolute;
    top: 50%;
    width: 100%;
    transform: translateY(-50%);
    border-top: 1px dashed #dbdbdb;
    z-index: 1;
  }

  .day {
    position: relative;
    height: 100%;
    width: calc(100% / 7);
    border-right: 1px solid #dbdbdb;
  }
}
</style>
