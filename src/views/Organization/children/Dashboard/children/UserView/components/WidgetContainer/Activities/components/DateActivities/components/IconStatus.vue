<template>
  <div v-if="!isLoading">
    <div v-if="isDateToday">
      <div v-if="currentSession">
        <Fa :icon="['fas', 'circle-ellipsis']" v-if="status === 'in-progress'" class="text-warning"
          v-tippy="'Inprogress'" />
        <Fa :icon="['fas', 'circle-stop']" v-if="status === 'stopped'" class="text-danger" v-tippy="'Stopped'" />
        <Fa :icon="['fas', 'check-circle']" class="ml-2 checked-mark text-primary" v-else-if="status === 'completed'"
          v-tippy="'Completed'" />

      </div>
    </div>
    <div v-else-if="!hideStatus">
      <Fa :icon="['fas', 'calendar-lines-pen']" v-if="status === 'pending'" class="text-success"
        v-tippy="'On-Schedule'" />

      <Fa :icon="['fas', 'user-slash']" v-else-if="status === SessionStatus.Missed" class="text-danger"
        v-tippy="'Missed'" />

      <Fa :icon="['fas', 'check-circle']" v-else-if="status === 'completed'" v-tippy="'Completed'" />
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

// stores
import { sessionStore } from '@/stores/session/session'
import { timerStore } from '@/stores/timer'

// enums
import Model from '@/enum/modules/Model'
import SessionStatus from '@/enum/modules/session/SessionStatus'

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
