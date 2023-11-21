<template>
  <div class="h-full flex">
    <div class="w-[350px] border-r bg-white">
      <div class="p-4">
        <div class="mb-3">
          <div class="text-sm text-gray-500">
            Functional Team
          </div>
          {{ huddle.team_name }}
        </div>
        <div class="mb-3">
          <div class="text-sm text-gray-500">
            Frequency
          </div>
          <Frequency :value="schedule?.frequency_days" />
        </div>
        <div v-if="schedule">
          <div class="text-sm text-gray-500">
            Time Slot
          </div>
          {{ useSchedule().formatTime(schedule, schedule?.start_time) }}
        </div>
      </div>

      <div class="flex border-t px-3 py-2 border-b">
        <div class="ml-2">
          Date Picker
        </div>
      </div>
      <div>
        <VDatePicker v-model="currentDate" class="w-full" borderless mode="date" />
      </div>
      <div v-if="sessions.length > 0">
        <div class="flex border-t px-3 py-2 border-b">
          <div class="ml-2">
            Observers
          </div>
        </div>
        <div>
          <Observers :session="sessions[0]" />
        </div>
      </div>
    </div>
    <div class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full">
        <div class="p-4 container !max-w-[1200px] mx-auto">
          <div v-if="sessions.length > 0">
            <AttendanceTable v-for="session in sessions" :session="session" :key="session.session_id" />
          </div>
          <div v-else class="text-gray-500">
            No sessions found for this date.
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue';
import { format } from 'date-fns';

// composables
import useSchedule from '@/composables/utils/Schedule/useSchedule';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';
import { sessionStore } from '@/stores/session/session';

// common components
import Frequency from '@/components/atomic-design/molecules/Huddle/Frequency/index.vue';

// relative components
import Observers from './components/Observers/index.vue';
import AttendanceTable from './components/AttendanceTable/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const currentDate = ref(new Date())

// computed
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id === props.huddle.huddle_id && i.scheduleable_type === 'huddle'))
const sessions = computed(() => sessionStore().entries.filter(i =>
  i.session_date === format(currentDate.value, 'yyyy-MM-dd')
  && i.sessionable_id === props.huddle.huddle_id
  && i.sessionable_type === 'huddle'
).sort((a, b) => b.session_id - a.session_id))

// methods
function fetch() {
  sessionStore().get({
    params: {
      sessionable_id: props.huddle.huddle_id,
      sessionable_type: 'huddle',
      session_date: format(currentDate.value, 'yyyy-MM-dd'),
      eager_loads: ['attendances.user.profile'],
    }
  })
}

watch(() => currentDate.value, () => {
  fetch()
}, { immediate: true })

</script>
