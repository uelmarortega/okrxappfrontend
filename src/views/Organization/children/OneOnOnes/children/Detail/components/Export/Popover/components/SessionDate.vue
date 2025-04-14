<template>
  <div>
    <div class="w-full px-3 border-b pb-3 dark:border-b-gray-600">
      <DatePicker :form="form" field="session_date" :expanded="false" />
      <div v-show="!isToday" class="text-gray-500 text-sm text-center cursor-pointer mt-1 dark:text-black-400" @click="setToToday">
        <Fa :icon="['fal', 'undo']" />
        return to current date
      </div>
    </div>

    <InfiniteScroll v-if="isLoaded" :query="query" :store="sessionStore()" identifierField="session_id"
      class="w-full max-h-[200px] top-full pt-2">
      <template v-slot:body="item">
        <!-- item -->
        <div class="flex px-3 py-1 items-center hover:bg-gray-100 cursor-pointer dark:hover:bg-black-800" @click="select(item)">
          <div class="flex items-center">
            <div class="text-based" :class="item.status == 'missed' ? 'text-gray-500 dark:text-black-400' : 'text-gray-800 dark:text-white'"
              v-tippy="item.status === 'missed' ? 'Missed' : (item.status === 'pending' ? 'Pending' : (item.status === 'in-progress' ? 'In Progress' : 'Conducted'))">
              <Fa :icon="['fal', 'calendar']" class="mr-1" /> {{ formattedDate(item) }}
            </div>
          </div>
        </div>
      </template>
    </InfiniteScroll>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch } from 'vue';
import { format, parseISO, isSameDay, startOfDay } from 'date-fns';
import { useRouter } from 'vue-router'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// store
import { sessionStore } from '@/stores/session/session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { timerStore } from '@/stores/timer'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  isLoaded: Boolean,
})

const form: any = ref(
  new Form({
    session_date: format(new Date(), 'yyyy-MM-dd'),
  })
)

const router = useRouter()
const isToday = computed(() => isSameDay(timerStore().date, oneOnOneStore().currentDate))

const query = computed(() => {
  return {
    sessionable_id: props.oneOnOne.one_on_one_id,
    sessionable_type: 'one_on_one',
    eager_loads: ['timers'],
    order_by: 'session_date',
    order_direction: 'desc',
  }
})


function formattedDate(session: any) {
  return format(parseISO(session.started_at || session.session_date), 'cccc, LLL do, yyyy')
}

function handleUpdate(date: any) {
  const selectedDate = new Date(date)
  if (selectedDate.getTime() != oneOnOneStore().currentDate.getTime()) {
    oneOnOneStore().setCurrentDate(selectedDate)

    const newParams = { one_on_one_id: props.oneOnOne.one_on_one_id };
    const newQuery = { session_date: date };
    router.push({ params: { ...router.currentRoute.value.params, ...newParams }, query: { ...router.currentRoute.value.query, ...newQuery } });
  }
}

function select(item: any) {
  if (item.status != 'missed') {
    const selectedDate = new Date(item.session_date)
    oneOnOneStore().setCurrentDate(selectedDate);
    form.value.session_date = selectedDate

    setTimeout(() => {
      const newParams = { one_on_one_id: props.oneOnOne.one_on_one_id };
      const newQuery = { session_date: item.session_date };
      router.push({ params: { ...router.currentRoute.value.params, ...newParams }, query: { ...router.currentRoute.value.query, ...newQuery } });
    }, 500);
  }
}

function setToToday() {
  oneOnOneStore().setCurrentDate(startOfDay(new Date()))
  const newParams = { one_on_one_id: props.oneOnOne.one_on_one_id };
  router.push({ params: { ...router.currentRoute.value.params, ...newParams } });
}


watch(
  () => oneOnOneStore().currentDate,
  (date) => {
    form.value.session_date = date
  },
  { immediate: true }
)

watch(
  () => form.value.session_date,
  (date) => {
    handleUpdate(date)
  },
  { immediate: true }
)
</script>