<template>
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
  <div v-else>
    <JoinBtn
      dontShowCompleted
      :sessionableId="latestRetrospectiveInstance.retrospective_id"
      :sessionableType="Model.Retrospective"
      isNotRecurring
      sessionName="Retrospective"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import { isToday, parseISO } from 'date-fns'

// enums
import Model from '@/enum/modules/Model'
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole'
import SessionStatus from '@/enum/modules/session/SessionStatus'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { scheduleStore } from '@/stores/schedule/schedule'

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

const router = useRouter()

// computed
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id == props.retrospective.retrospective_id && i.scheduleable_type == Model.Retrospective))
const latestRetrospectiveInstance = computed(() => {
  const latest_child = retrospectiveStore()
    .entries.filter((i) => i.parent_id == props.retrospective.retrospective_id)
    .sort((a, b) => b.retrospective_id - a.retrospective_id)[0]

  if (latest_child) {
    return latest_child
  }

  return props.retrospective
})
const authRetrospectiveUser = computed(() =>
  retrospectiveUserStore().entries.find(
    (i) =>
      i.retrospective_id == latestRetrospectiveInstance.value.retrospective_id &&
      i.user_id == authStore().user_id
  )
)
const session = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == latestRetrospectiveInstance.value.retrospective_id &&
      i.sessionable_type == Model.Retrospective
  )
)
const isRedirectToRetroFormatSelection = computed(
  () =>
    !(
      session.value?.status != SessionStatus.Completed ||
      isToday(parseISO(String(session.value?.session_date)))
    ) && schedule.value?.is_recurring
)

// functions
function redirectToFormatSelection() {
  router.push({ name: 'retrospective.overview.start_retro', params: { retrospective_id: props.retrospective.retrospective_id } })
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
