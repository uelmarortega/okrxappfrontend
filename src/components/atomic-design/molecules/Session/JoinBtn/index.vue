<template>
  <div v-if="!isLoading">
    <div v-if="isDateToday">
      <StartBtn :readonly="!isAbleToStartSession" v-if="status === SessionStatus.Pending || status === SessionStatus.Missed" :sessionableId="sessionableId"
        :sessionableType="sessionableType" :sessionName="sessionName" :isOneSessionPerDay="isOneSessionPerDay" />
      <div v-else-if="currentSession">
        <InProgressBtn v-if="status === 'in-progress'" :session="currentSession" />
        <StoppedBtn v-if="status === 'stopped' && !hideStatus" :session="currentSession" />
        <CompletedBtn v-else-if="status === 'completed' && !dontShowCompleted && !hideStatus" :sessionableId="sessionableId"
          :sessionableType="sessionableType" />
      </div>
    </div>
    <div v-else-if="!hideStatus">
      <div v-if="status === 'pending'" class="__on-schedule __report-status">
        On-schedule
      </div>
      <div v-else-if="status === SessionStatus.Missed" class="__missed __report-status">
        Missed
      </div>
      <CompletedBtn v-else-if="status === 'completed'" :sessionableId="sessionableId"
        :sessionableType="sessionableType" />
    </div>
  </div>
  <div v-else>
    <Spinner color="purple" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import { format, isBefore, isToday } from 'date-fns'
import { startOfDay } from 'date-fns'

// composables
import useHuddle from '@/composables/utils/Huddle/useHuddle'

// stores
import { sessionStore } from '@/stores/session/session'
import { timerStore } from '@/stores/timer'

// enums
import Model from '@/enum/modules/Model'
import SessionStatus from '@/enum/modules/session/SessionStatus'

// relative components
import StartBtn from './components/StartBtn.vue'
import InProgressBtn from './components/InProgressBtn.vue'
import StoppedBtn from './components/StoppedBtn.vue'
import CompletedBtn from './components/CompletedBtn.vue'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import useWinWinReport from '@/composables/utils/WinWinReport/useWinWinReport'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'
import useReportOut from '@/composables/utils/ReportOut/useReportOut'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String as PropType<Model>,
    required: true
  },
  isNotRecurring: {
    type: Boolean
  },
  date: {
    type: Date,
    default: () => timerStore().date
  },
  isSessionNotLoaded: {
    type: Boolean
  },
  dontShowCompleted: {
    type: Boolean
  },
  sessionName: {
    type: String,
    default: ''
  },
  isOneSessionPerDay: {
    type: Boolean
  },
  hideStatus: {
    type: Boolean
  },
})

// state
const isLoading = ref(false)

// computed
const isDateToday = computed(() => isToday(props.date))
const status = computed(() => {
  if (isDateToday.value) {
    return currentSession.value?.status || SessionStatus.Pending
  } else if (isBefore(startOfDay(props.date), startOfDay(new Date))) {
    return currentSession.value?.status || SessionStatus.Missed
  } else {
    return SessionStatus.Pending
  }
})
const currentSession = computed(() => sessionStore().entries.filter((session) => {
  let match = session.sessionable_id === props.sessionableId
    && session.sessionable_type === props.sessionableType

  if (!props.isNotRecurring) {
    match = match && session.session_date === format(props.date, 'yyyy-MM-dd')
  }

  return match
})
  .sort((a, b) => b.session_id - a.session_id)[0] || null
)
const isAbleToStartSession = computed(() => {
  switch (props.sessionableType) {
    case Model.Huddle:
      return useHuddle().checkIfAuthCanStartSession(props.sessionableId)
    case Model.OneOnOne:
      return useOneOnOne().checkIfAuthCanStartSession(props.sessionableId)
    case Model.WinWinReport:
      return useWinWinReport().checkIfAuthCanStartSession(props.sessionableId)
    case Model.Retrospective:
      return useRetrospective().checkIfAuthCanStartSession(props.sessionableId)
    case Model.ReportOut:
      return useReportOut().checkIfAuthCanStartSession(props.sessionableId)
    // add for each module
  }
  return true
})

// methods
function fetch() {
  isLoading.value = true
  sessionStore().get({
    params: {
      sessionable_id: props.sessionableId,
      sessionable_type: props.sessionableType,
      session_date: format(props.date, 'yyyy-MM-dd')
    },
  })
    .then(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  sessionStore().listen(props.sessionableId, props.sessionableType)
  if (props.isSessionNotLoaded) {
    fetch()
  }
})
</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__on-schedule {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__missed {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }
}
</style>
