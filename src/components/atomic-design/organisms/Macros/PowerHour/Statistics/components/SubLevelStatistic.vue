<template>
  <div class="border bg-white w-full rounded mb-3 shadow-md cursor-pointer dark:bg-black-600 dark:border-gray-600">
    <div class="flex">
      <div class="p-2 flex items-center justify-center">
        <div class="p-[10px] w-[60px] h-[60px] image rounded-full flex items-center justify-center"
          :class="bgStatisticLabels">
          <Fa :icon="['fal', 'check']" class="text-xl text-success" v-if="label == StatisticLabels.Completed" />
          <Fa :icon="['fal', 'close']" class="text-xl text-danger" v-else-if="label == StatisticLabels.Missed" />
          <TaskPriority class="dark" width="50" v-else-if="label == StatisticLabels.TaskCompletion" />
          <Fa :icon="['fal', 'video']" class="text-xl text-primary" v-else-if="label == StatisticLabels.Attendance" />
        </div>
      </div>
      <div class="w-full pl-0 p-2">
        <div class="text-gray-700 font-semibold dark:text-white">{{ label }}</div>
        <div class="flex items-center">
          <div class="text-base">

            <span class="font-bold text-[32px]" :class="textStatisticColors" v-if="!isLoading">
              {{ value }}<span :class="{ 'hidden': label !== StatisticLabels.Attendance }">%</span>
              <span class="text-gray-400 text-[24px] dark:text-black-400" :class="{ 'hidden': label !== StatisticLabels.TaskCompletion }">/
                {{
                  performance?.stats?.task_committed }}</span>
            </span>
            <div v-else class="inline-block mt-[0.7rem]">
              <!-- size .7 and size 9 purposely to make the size in sync with numbers span -->
              <Spinner class="inline-block" size="9" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// enums
import StatisticLabels from '@/enum/modules/powerhour/StatisticLabels'

// types
import type { Performance } from '@/types/PowerHour/Performance'

// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  isLoading: {
    type: Boolean
  },
  performances: {
    type: Object as PropType<Performance>,
    required: true,
  },
  toleranceFrom: {
    default: 80,
  },
  toleranceTo: {
    default: 50,
  },
})

const performance = computed(() => props.performances)

const value = computed(() => {
  let val;
  if (props.label == StatisticLabels.Completed) {
    val = performance.value?.stats?.attendance
  } else if (props.label == StatisticLabels.Missed) {
    val = performance.value?.stats?.absent
  } else if (props.label == StatisticLabels.Attendance) {
    val = performance.value?.stats?.rate
  } else if (props.label == StatisticLabels.TaskCompletion) {
    val = performance.value?.stats?.task_completed
  }
  return val
})

const bgStatisticLabels = computed(() => {
  let bg;
  if (props.label == StatisticLabels.Completed) {
    bg = 'bg-completed'
  } else if (props.label == StatisticLabels.Missed) {
    bg = 'bg-missed'
  } else if (props.label == StatisticLabels.Attendance) {
    bg = 'bg-blue-100'
  } else if (props.label == StatisticLabels.TaskCompletion) {
    bg = 'bg-gray-100'
  }
  return bg
})



const cssClass = computed(() => {
  if (performance.value?.stats?.rate >= props.toleranceFrom) {
    return 'success'
  } else if (performance.value?.stats?.rate >= props.toleranceTo) {
    return 'yellow'
  } else {
    return 'danger'
  }
})

const textStatisticColors = computed(() => {
  let color;
  if (props.label == StatisticLabels.Completed) {
    color = 'text-success'
  } else if (props.label == StatisticLabels.Missed) {
    color = 'text-danger'
  } else if (props.label == StatisticLabels.Attendance) {
    color = `${cssClass.value}`
  } else if (props.label == StatisticLabels.TaskCompletion) {
    color = 'text-midnight dark:text-white'
  }
  return color
})

</script>

<style lang="scss" scoped>
.bg-completed {
  color: #34D188 !important;
  background-color: #d9fbea;
}

.bg-missed {
  color: #FF4E66 !important;
  background-color: #ffe7e6;
}

.success {
  color: #34D188 !important;
}

.yellow {
  color: #FFA953 !important;
}

.danger {
  color: #FF4E66 !important;
}
</style>
