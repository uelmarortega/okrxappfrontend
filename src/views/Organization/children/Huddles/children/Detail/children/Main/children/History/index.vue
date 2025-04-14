<template>
  <div class="h-full flex">
    <div class="w-[350px] border-r bg-white dark:border-r-gray-600 dark:bg-black-700">
      <div class="p-4">
        <div class="mb-3 dark:text-white">
          <div class="text-sm text-gray-500 dark:text-black-400">
            Functional Team
          </div>
          {{ huddle.team_name }}
        </div>
        <div class="mb-3 dark:text-white">
          <div class="text-sm text-gray-500 dark:text-black-400">
            Frequency
          </div>
          <Frequency :value="schedule?.frequency_days" />
        </div>
        <div v-if="schedule" class="dark:text-white">
          <div class="text-sm text-gray-500 dark:text-black-400">
            Time Slot
          </div>
          {{ useSchedule().formatTime(schedule, schedule?.start_time) }}
        </div>
      </div>

      <div class="flex border-t px-3 py-2 border-b dark:border-t-gray-600 dark:border-b-gray-600">
        <div class="ml-1 dark:text-white">
          Date Picker
        </div>
      </div>
      <div>
        <VDatePicker v-model="currentDate" class="w-full" borderless mode="date" :is-dark="isDark" />
      </div>
      <!-- <div v-if="sessions.length > 0">
        <div class="flex border-t px-3 py-2 border-b">
          <div class="ml-2">
            Observers
          </div>
        </div>
        <div>
          <Observers :session="sessions[0]" />
        </div>
      </div> -->
    </div>
    <div class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full">
        <div class="p-4 mx-auto ">
          <div class="">
            <div v-if="sessions.length > 0">
              <div v-for="session in sessions" :key="session.session_id">
                <div class="p-4">
                  <ConductedAccordion>
                    <template v-slot:header>
                      <div class="text-sm text-gray-500 dark:text-black-400">
                        Conducted at
                      </div>
                      <div class="text-sm font-semibold dark:text-white">
                        {{ useDateFormatter().formatDate(session.started_at, 'h:mm a dd MMMM yyyy') }}
                      </div>
                    </template>
                    <template v-slot:body>
                      <div class="grid grid-cols-12">
                        <div class="col-span-3 border-r border-t dark:border-r-gray-600 dark:border-t-gray-600">
                          <AttendanceTable :session="session" />
                        </div>
                        <div class="col-span-9 border-t dark:border-t-gray-600"
                          :class="{ 'flex justify-center items-center': session.recording_status != 'completed' && session.transcription_status != 'completed' }">

                          <div class="text-3xl"
                            v-if="session.recording_status != 'completed' && session.transcription_status != 'completed'">
                            <div class="text-center mb-3 text-gray-500 dark:text-black-400">
                              <Fa :icon="['fal', 'video-slash']" />
                            </div>
                            <div class="text-center dark:text-black-400">
                              Playback Unavailable
                              <div class="text-sm text-gray-500 dark:text-black-400">
                                The recording for this session is currently unavailable, or no recording occurred.
                              </div>
                            </div>
                          </div>

                          <Recorder class="p-10" :actionableData="huddle" :actionableId="huddle.huddle_id"
                            :actionableType="Model.Huddle" :session="session" v-else />
                        </div>
                      </div>
                    </template>
                  </ConductedAccordion>
                </div>
              </div>
            </div>
            <div v-else class="text-gray-500 dark:text-black-400">
              No sessions found for this date.
            </div>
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
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// enums
import Model from '@/enum/modules/Model';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';
import { sessionStore } from '@/stores/session/session';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Frequency from '@/components/atomic-design/molecules/Huddle/Frequency/index.vue';
import Recorder from '@/components/atomic-design/molecules/Session/Recorder/index.vue';

// relative components
// import Observers from './components/Observers/index.vue';
import AttendanceTable from './components/AttendanceTable/index.vue'
import ConductedAccordion from './components/ConductedAccordion.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const currentDate = ref(new Date())
const isDark = computed(() => useThemeStore().theme === "dark")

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
