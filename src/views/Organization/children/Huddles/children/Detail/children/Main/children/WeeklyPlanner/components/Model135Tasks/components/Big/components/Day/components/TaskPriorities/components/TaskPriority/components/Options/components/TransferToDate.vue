<template>
  <Popper disableTeleport ref="popper" trigger="click-to-toggle" placement="right-start"
    :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
    <template #trigger>
      <list-group-item class="dark:hover:!bg-gray-700">
        <template #prefix>
          <Fa :icon="['fal', 'calendar-lines-pen']"></Fa>
        </template>
        Move to Date
        <div class="ml-auto">
          <Fa :icon="['fal', 'chevron-right']" />
        </div>
      </list-group-item>
    </template>
    <template #default>
      <div class="border rounded bg-white dark:bg-black-700 dark:border-gray-600">
        <div class="border-b p-2 flex min-h-[45px] dark:border-b-gray-600">
          <div class="dark:text-white">
            Select Date
          </div>
          <div class="ml-auto" v-if="form.priority_date">
            <Button :disabled="form.busy" @click="submit" size="sm" class="flex">
              <Spinner color="purple" v-if="form.busy" class="mr-1" />
              Submit
            </Button>
          </div>
        </div>
        <div>
          <v-calendar @dayclick="handleClick" :from-date="currentDate" :attributes="attributes" ref="calendar"
            class="custom-calendar border-none" style="width: 100%" is-expanded :minDate="minDate" :is-dark="isDark"></v-calendar>
        </div>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem, Spinner } from 'flowbite-vue'
import { computed, onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// stores
import { timerStore } from '@/stores/timer';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import Button from '@/components/atomic-design/atoms/Button.vue';
import { format, parseISO, startOfDay } from 'date-fns';
import { taskPriorityStore } from '@/stores/task/task_priority';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
})

const emits = defineEmits(['close'])

// refs
const form = ref(new Form({
  priority_date: null
}))
const currentDate = ref()
const isDark = computed(() => useThemeStore().theme === "dark")

// computed
const minDate = computed(() => format(timerStore().date, 'yyyy-MM-dd'))
const attributes = computed(() => {
  let dates: any = [
    {
      highlight: {
        color: 'gray',
        fillMode: 'light',
      },
      dates: [timerStore().date],
    },
  ]

  if (currentDate.value) {
    dates.push({
      highlight: true,
      dates: startOfDay(currentDate.value)
    })
  }

  return dates
})

// function
function handleClick(evt: any) {
  if (evt.date.getTime() >= timerStore().date.getTime()) {
    currentDate.value = evt.date
    form.value.priority_date = format(evt.date, 'yyyy-MM-dd')
  }
}
function submit() {
  taskPriorityStore().moveToSpecificDate(props.taskPriority.task_priority_id, form.value)
    .then(() => {
      emits('close')
    })
}

onMounted(() => {
  setTimeout(() => {
    currentDate.value = parseISO(props.taskPriority.priority_date)
  }, 1500)
})

watch(() => props.taskPriority.priority_date, () => {
  currentDate.value = parseISO(props.taskPriority.priority_date)
})
</script>