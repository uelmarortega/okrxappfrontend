<template>
  <div>
    <button
      v-if="
        isRedirectToRetroFormatSelection &&
        authRetrospectiveUser?.role == RetrospectiveUserRole.Facilitator
      "
      class="__start __report-status"
      @click="redirectToFormatSelection"
    >
      <Fa class="mr-2" :icon="['fal', 'circle-play']" />
      Start
    </button>
    <div v-else-if="latestRetrospectiveInstance">
      <JoinBtn
        :sessionableId="latestRetrospectiveInstance.retrospective_id"
        :sessionableType="Model.Retrospective"
        :date="date"
        :sessionName="sessionName"
        :isNotRecurring="!schedule.is_recurring"
        :isOneSessionPerDay="isOneSessionPerDay"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import { isToday, parseISO } from 'date-fns'

// types
import type { Schedule } from '@/types/Schedule/Schedule'

// enums
import Model from '@/enum/modules/Model'
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole'
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue'
import useSchedule from '@/composables/utils/Schedule/useSchedule'

const props = defineProps({
  retrospectiveId: {
    type: Number,
    required: true
  },
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  date: {
    type: Date
  },
  sessionName: {
    type: String,
  },
  isOneSessionPerDay: {
    type: Boolean,
  },
})

const router = useRouter()

// computed
const retrospective = computed(() =>
  retrospectiveStore().entries.find((i) => i.retrospective_id == props.retrospectiveId)
)
const latestRetrospectiveInstance = computed(() => {
  const latest_child = retrospectiveStore()
    .entries.filter((i) => i.parent_id == retrospective.value?.retrospective_id)
    .sort((a, b) => b.retrospective_id - a.retrospective_id)[0]

  if (latest_child) {
    return latest_child
  }

  return retrospective.value
})
const authRetrospectiveUser = computed(() =>
  retrospectiveUserStore().entries.find(
    (i) =>
      i.retrospective_id == latestRetrospectiveInstance.value?.retrospective_id &&
      i.user_id == authStore().user_id
  )
)
const session = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == latestRetrospectiveInstance.value?.retrospective_id &&
      i.sessionable_type == Model.Retrospective
  )
)
const isRedirectToRetroFormatSelection = computed(
  () =>
    !(
      session.value?.status != SessionStatus.Completed ||
      isToday(parseISO(String(session.value?.session_date)))
    ) &&
    props.schedule.is_recurring &&
    useSchedule().checkIfScheduleInDate(props.schedule, new Date())
)

// functions
function redirectToFormatSelection() {
  router.push({
    name: 'retrospective.overview.start_retro',
    params: { retrospective_id: retrospective.value?.retrospective_id }
  })
}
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

  &.__start {
    color: #ffffff;
    border: 1px solid #34d188;
    background-color: #34d188;
  }
}
</style>
