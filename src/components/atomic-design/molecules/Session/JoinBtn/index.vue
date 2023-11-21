<template>
  <div v-if="!isLoading">
    <div v-if="isDateToday">
      <StartBtn v-if="status === 'pending'" :sessionableId="sessionableId" :sessionableType="sessionableType" />
      <div v-else-if="currentSession">
        <InProgressBtn v-if="status === 'in-progress'" :session="currentSession" />
        <StoppedBtn v-if="status === 'stopped'" :session="currentSession" />
        <CompletedBtn v-else-if="status === 'completed'" :sessionableId="sessionableId"
          :sessionableType="sessionableType" />
      </div>
    </div>
    <div v-else>
      <div v-if="status === 'pending'" class="text-success">
        On-schedule
      </div>
      <div v-else-if="status === SessionStatus.Missed" class="text-gray-400">
        Missed
      </div>
      <CompletedBtn v-else-if="status === 'completed'" :sessionableId="sessionableId"
          :sessionableType="sessionableType" />
    </div>
  </div>
  <div v-else>
    <Spinner />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import { format, isBefore, isToday } from 'date-fns'

// stores
import { sessionStore } from '@/stores/session/session'

// relative components
import StartBtn from './components/StartBtn.vue'
import InProgressBtn from './components/InProgressBtn.vue'
import StoppedBtn from './components/StoppedBtn.vue'
import CompletedBtn from './components/CompletedBtn.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { startOfDay } from 'date-fns'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  isNotRecurring: {
    type: Boolean
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  date: {
    type: Date,
    default: () => new Date()
  },
  isSessionNotLoaded: {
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
const currentSession = computed(() => sessionStore().entries.filter((session) =>
  session.session_date === format(props.date, 'yyyy-MM-dd')
  && session.sessionable_id === props.sessionableId
  && session.sessionable_type === props.sessionableType)
  .sort((a, b) => b.session_id - a.session_id)[0] || null
)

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
  sessionStore().setSessionable(props.sessionableId, props.sessionableType, props.isNotRecurring)
  sessionStore().listen(props.sessionableId, props.sessionableType)
  if (props.isSessionNotLoaded) {
    fetch()
  }
})
</script>
