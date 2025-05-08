<template>
  <div>
    <Dropdown dontCloseOnContentClick align="center" width="[300px]" :content-classes="'dark:!bg-black-900'">
      <template #trigger>
        <button class="text-primary dark:text-white">
          {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'eeee, dd MMM yyyy') }}
        </button>
      </template>

      <template #content>
        <div class="flex">
          <VDatePicker
            @update:modelValue="handleUpdate"
            v-model="currentDate"
            class="mx-auto"
            borderless
            mode="date"
            :is-dark="isDark"
          />
        </div>
      </template>
    </Dropdown>
    <div
      v-if="!isToday"
      class="text-gray-500 text-sm text-center cursor-pointer dark:text-white"
      @click="setToToday"
    >
      <Fa :icon="['fal', 'undo']" class="dark:text-white"/>
      return to current date
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, onBeforeMount, watch } from 'vue'
import { isSameDay, parseISO, startOfDay, format } from 'date-fns'
import { useRoute, useRouter } from 'vue-router'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { timerStore } from '@/stores/timer'
import { useThemeStore } from '@/stores/theme/theme'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const route = useRoute()
const router = useRouter()

// states
const currentDate = ref<Date>()
const isDark = computed(() => useThemeStore().theme === "dark")

// computed
const isToday = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

// methods
function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date()))

  setSessionDateUrl('today')
}

function handleUpdate(date: Date) {
  if (date.getTime() != oneOnOneStore().currentDate.getTime()) {
    oneOnOneStore().setCurrentDate(date)

    console.log('date:::', date)

    setSessionDateUrl('anyDay')
  }
}

// @ts-ignore
function setSessionDateUrl(selectedDate: string) {
  setTimeout(() => {
    //making sure we redirect to previous records using session dates like 1:1 history redirection
    const currentDate = oneOnOneStore().currentDate
    const newParams = { one_on_one_id: props.oneOnOne.one_on_one_id }
    const newQuery = { session_date: format(currentDate, 'yyyy-MM-dd') }

    if (selectedDate === 'today') {
      router.push({ params: { ...router.currentRoute.value.params, ...newParams } })
    } else {
      router.push({
        params: { ...router.currentRoute.value.params, ...newParams },
        query: { ...router.currentRoute.value.query, ...newQuery }
      })
    }
  }, 500)
}

onBeforeMount(() => {
  let date: Date = new Date()

  if (route.query.session_date) {
    date = parseISO(route.query.session_date as string)
  }

  oneOnOneStore().setCurrentDate(date)
  currentDate.value = oneOnOneStore().currentDate
})

watch(
  () => oneOnOneStore().currentDate,
  () => {
    currentDate.value = oneOnOneStore().currentDate
  }
)
watch(
  () => route.query.session_date,
  () => {
    if (route.query.session_date) {
      const date = parseISO(route.query.session_date as string)
      oneOnOneStore().setCurrentDate(date)
      currentDate.value = oneOnOneStore().currentDate
    }
  }
)
</script>
