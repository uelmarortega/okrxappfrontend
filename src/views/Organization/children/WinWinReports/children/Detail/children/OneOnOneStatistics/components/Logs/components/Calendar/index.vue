<template>
  <div class="bg-white rounded shadow-xs border dark:bg-black-700 dark:border-gray-600">
    <div class="border-b flex py-3 px-3 dark:border-b-gray-600">
      <div class="dark:text-white">
        Calendar
      </div>
      <div class="flex mx-auto grow-1 justify-center items-center">
        <div class="mr-2">
          <button class="btn" @click="monthMinus">
            <Fa :icon="['fal', 'arrow-left']" class="dark:text-black-400" />
          </button>
        </div>
        <div class="text-primary dark:text-white">
          {{ monthString }}
        </div>
        <div class="ml-2">
          <button class="btn" @click="monthPlus">
            <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
          </button>
        </div>
      </div>
      <div v-if="!isCurrentMonth">
        <button class="btn" @click="backToCurrentMonth">
          <Fa :icon="['fal', 'arrow-rotate-left']" />
        </button>
      </div>
    </div>

    <div class="p-3">
      <div class="flex border-t dark:border-t-gray-600">
        <div class="day dark:text-white dark:!border-gray-600" v-for="day in days" :key="day">
          {{ day }}
        </div>
      </div>

      <div class="relative">
        <Week v-for="week in weeks" :key="week.getTime()" :week="week" :month="month"
          :oneOnOneSessions="oneOnOneSessions" />
        <div class="absolute-center" v-if="loading">
          <Spinner color="purple" size="10" />
        </div>
      </div>
      <div class="flex mt-3">
        <div class="mr-3">
          <Fa class="text-green-200" :icon="['fa', 'square']" /> <span class="text-success">Completed</span>
        </div>
        <div>
          <Fa class="text-red-200" :icon="['fa', 'square']" /> <span class="text-danger">Missed</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue'
import { Spinner } from 'flowbite-vue'
import { startOfWeek, format, addMonths, startOfMonth, subMonths, parseISO, endOfMonth, isSameMonth } from 'date-fns';

// store
import { sessionStore } from '@/stores/session/session';

// relative components
import Week from './components/Week/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})


const month = ref(startOfMonth(new Date()))
const loading = ref(false)
const days = ref(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'])

const monthString = computed(() => format(month.value, 'MMMM yyyy'))
const isCurrentMonth = computed(() => isSameMonth(month.value, new Date()))

const oneOnOneSessions = computed(() => sessionStore().entries.filter(i => i.sessionable_id == props.oneOnOne.one_on_one_id
  && isSameMonth(parseISO(i.session_date), month.value)))

const weeks = computed(() => {
  let start_date = new Date(month.value)
  start_date.setDate(1)
  start_date = startOfWeek(start_date)

  const result = []

  while (start_date.getTime() <= endOfMonth(month.value).getTime()) {
    result.push(new Date(start_date))
    start_date = startOfWeek(start_date)
    start_date.setDate(start_date.getDate() + 7)
  }

  return result
})


function monthPlus() {
  month.value = addMonths(month.value, 1)
}

function monthMinus() {
  month.value = subMonths(month.value, 1)
}

function backToCurrentMonth() {
  month.value = startOfMonth(new Date())
}


// methods
function fetch() {
  sessionStore().get({
    params: {
      sessionable_id: props.oneOnOne.one_on_one_id,
      sessionable_type: 'one_on_one',
      session_date_range: JSON.stringify({
        "from": format(month.value, 'yyyy-MM-dd'),
        "to": format(endOfMonth(month.value), 'yyyy-MM-dd'),
      }),
      eager_loads: ['attendances.user.profile', 'timers'],
      order_by: 'session_date',
      order_direction: 'desc',
    }
  })
}

watch(() => month.value, () => {
  fetch()
}, { immediate: true })


</script>

<style lang="scss" scoped>
.day {
  width: 14.285714285714286%;
  padding: 0.5rem;
  border: 1px solid #e2e8f0;
  border-top: none;
  border-left: none;
  text-align: center;

  &:first-child {
    border-left: 1px solid #e2e8f0;
  }
}
</style>