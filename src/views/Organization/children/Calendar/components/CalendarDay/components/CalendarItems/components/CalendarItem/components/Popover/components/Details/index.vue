<template>
  <div v-if="!isLoading">
    <div class="px-2 pb-2">
      <RetroJoinBtn
        v-if="schedule.scheduleable_type == Model.Retrospective"
        class="mb-3"
        :retrospectiveId="schedule.scheduleable_id"
        :schedule="schedule"
        :date="date"
        :sessionName="sessionName"
        :isNotRecurring="!schedule.is_recurring"
        :isOneSessionPerDay="isOneSessionPerDay"
      />
      <JoinBtn
        v-else
        class="mb-3"
        :sessionableId="schedule.scheduleable_id"
        :sessionableType="schedule.scheduleable_type"
        :date="date"
        :sessionName="sessionName"
        :isNotRecurring="!schedule.is_recurring"
        :isOneSessionPerDay="isOneSessionPerDay"
      />

      <div v-if="schedule.is_recurring" class="dark:text-white">
        <div class="text-sm text-gray-500 dark:text-black-400">Frequency</div>
        {{ getFrequencyString(schedule) }}
      </div>
      <div class="mt-3 dark:text-white">
        <div class="text-sm text-gray-500 dark:text-black-400">Time Slot</div>
        <span v-tippy="getZonedTimeToUtcString(schedule)">
          {{
            useDateFormatter().formatDate(
              getZonedTimeToUtc(schedule, schedule.start_time),
              'h:mm a'
            )
          }}
        </span>
      </div>

      <Participants class="mt-3" :schedule="schedule" />
    </div>
    <div class="border-t p-2 dark:border-t-gray-600">
      <Link :schedule="schedule" />
      <button @click="remove" class="block text-left w-full hover:text-danger dark:text-black-400 dark:hover:text-danger p-1">
        <Fa :icon="['fal', 'trash-alt']" class="mr-2" />
        Remove from Calendar
      </button>
    </div>

    <RemoveScheduleDialog :schedule="schedule" ref="removeScheduleDialog" />
  </div>
  <div v-else class="px-2 pb-2">
    <LoaderPlaceholder />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onBeforeMount, nextTick, computed } from 'vue'
import { format } from 'date-fns'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model'

// types
import type { Schedule } from '@/types/Schedule/Schedule'

// stores
import { huddleStore } from '@/stores/huddle/huddle'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { reportOutStore } from '@/stores/report_out/report_out'

// libs
import getFrequencyString from '@/lib/Schedule/GetFrequencyString'
import getZonedTimeToUtcString from '@/lib/Schedule/GetZonedTimeToUtcString'
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import Participants from './components/Participants/index.vue'
import Link from './components/Link.vue'
import RemoveScheduleDialog from './components/RemoveScheduleDialog.vue'
import RetroJoinBtn from './components/RetroJoinBtn.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  date: {
    type: Date,
    required: true
  }
})
const emits = defineEmits(['loaded', 'hidePopover'])

// state
const isLoading = ref(true)
const removeScheduleDialog = ref<InstanceType<typeof RemoveScheduleDialog>>()

// computed
const sessionName = computed(() => {
  switch (props.schedule.scheduleable_type) {
    case Model.Huddle:
      return 'Huddle'
    case Model.OneOnOne:
      return '1on1'
    case Model.WinWinReport:
      return 'WIN:WIN Report'
    case Model.Retrospective:
      return 'Retrospective'
    case Model.ReportOut:
      return 'Report Out'
  }
  return
})
const isOneSessionPerDay = computed(() => props.schedule.scheduleable_type == Model.OneOnOne)

// methods
async function fetch() {
  isLoading.value = true
  switch (props.schedule.scheduleable_type) {
    case Model.Huddle:
      await huddleStore().find(
        props.schedule.scheduleable_id,
        {
          eager_loads: ['huddleUsers.user.profile', 'dateSession'],
          session_date: format(props.date, 'yyyy-MM-dd')
        },
        undefined,
        true
      )
      break
    case Model.OneOnOne:
      await oneOnOneStore().find(
        props.schedule.scheduleable_id,
        {
          eager_loads: ['oneOnOneUsers.user.profile', 'dateSession'],
          session_date: format(props.date, 'yyyy-MM-dd')
        },
        undefined,
        true
      )
      break
    case Model.WinWinReport:
      await winWinReportStore().find(
        props.schedule.scheduleable_id,
        {
          eager_loads: ['user.profile', 'facilitator.profile', 'dateSession'],
          session_date: format(props.date, 'yyyy-MM-dd')
        },
        undefined,
        true
      )
      break
    case Model.Retrospective:
      await retrospectiveStore().find(
        props.schedule.scheduleable_id,
        {
          eager_loads: [
            'retrospectiveUsers.user.profile',
            'dateSession',
            'latestChild.latestSession'
          ],
          session_date: format(props.date, 'yyyy-MM-dd')
        },
        undefined,
        true
      )
      break
    case Model.ReportOut:
      await reportOutStore().find(
        props.schedule.scheduleable_id,
        {
          eager_loads: ['reportOutReporters.reporter', 'dateSession'],
          session_date: format(props.date, 'yyyy-MM-dd')
        },
        undefined,
        true
      )
      break
  }

  isLoading.value = false
  nextTick(() => {
    emits('loaded')
  })
}
function remove() {
  removeScheduleDialog.value?.show()
}

onBeforeMount(() => {
  fetch()
})
</script>
