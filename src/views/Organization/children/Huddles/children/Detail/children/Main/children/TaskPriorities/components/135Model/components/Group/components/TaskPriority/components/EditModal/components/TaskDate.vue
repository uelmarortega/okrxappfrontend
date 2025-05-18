<template>
  <div v-if="readOnly">
    <div v-if="isNearOrDue" class="dark:text-white">
      <span v-tippy="''" class="flex mt-1 items-center text-sm">
        <img src="/images/task/icon-clock-due.svg" class="w-4 h-4 mr-2" />
        {{ relativeFormat }}
      </span>
    </div>
    <div v-else class="dark:text-white">
      <span v-tippy="''" class="flex mt-1 items-center text-sm">
        <img src="/images/task/icon-clock.svg" class="w-4 h-4 mr-2" />
        <div v-if="showYear">{{ shortFormatWithYear }}</div>
        <div v-else>{{ shortFormat }}</div>
      </span>
    </div>
  </div>
  <div v-else class="dark:text-white">
    <div v-if="isoDate">
      <div v-if="isNearOrDue">
        <span v-tippy="defaultDateFormat" class="flex mt-1 items-center text-sm">
          <img src="/images/task/icon-clock-due.svg" class="w-4 h-4 mr-2" />
          {{ relativeFormat }}
        </span>
      </div>
      <div v-else>
        <span v-tippy="''" class="flex mt-1 items-center text-sm">
          <img src="/images/task/icon-clock.svg" class="w-4 h-4 mr-2" />
          <div v-if="showYear">{{ shortFormatWithYear }}</div>
          <div v-else>{{ shortFormat }}</div>
        </span>
      </div>
    </div>
    <div v-else class="flex items-center text-gray-500 mt-1 dark:text-white" v-tippy="isEndDate ? 'Set due date' : 'Set start date'">
      <Fa :icon="['fal', 'calendar']" size="lg" class="mr-1" /> Set
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { isYesterday, isToday, isTomorrow, isPast, parseISO, addMinutes, format } from 'date-fns'
const props = defineProps({
  taskDate: {
    type: String,
    required: true
  },
  taskStatus: {
    type: String,
    required: true
  },
  isEndDate: {
    type: Boolean,
    required: true
  },
  showYear: {
    type: Boolean,
    required: false,
  },
  readOnly: {
    type: Boolean,
    default: false
  },
  initHidden: {
    type: Boolean,
    default: false
  }
})

const isoDate = computed(() => {
  return props.taskDate ? parseISO(props.taskDate) : null
})

const relativeFormat = computed(() => {

  if (isYesterday(isoDate.value!)) {
    return 'Yesterday'
  } else {
    if (isToday(isoDate.value!)) return 'Today'
    if (isTomorrow(isoDate.value!)) return 'Tomorrow'
    if (isPast(isoDate.value!)) return 'Overdue'
  }
  return ''


})

const isNearOrDue = computed(() => {
  if (!['done', 'completed'].includes(props.taskStatus)) {
    if (props.isEndDate && isoDate.value) {
      if (isPast(isoDate.value)) return true
      if (isToday(isoDate.value)) return true
      if (isTomorrow(isoDate.value)) return true
      return false
    } else {
      return false
    }
  } else {
    return false
  }
})

const shortFormatWithYear = computed(() => {
  if (!isoDate.value) return '';
  return format(addMinutes(isoDate.value, -1 * new Date().getTimezoneOffset()), 'MMM dd, yyyy')
})

const shortFormat = computed(() => {
  if (!isoDate.value) return '';
  return format(addMinutes(isoDate.value, -1 * new Date().getTimezoneOffset()), 'MMM dd')
})

const defaultDateFormat = computed(() => {
  if (!isoDate.value) return '';
  return format(addMinutes(isoDate.value, -1 * new Date().getTimezoneOffset()), 'MMMM dd, yyyy')
})

</script>