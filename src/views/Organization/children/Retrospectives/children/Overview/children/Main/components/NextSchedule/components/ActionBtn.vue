<template>
  <div>
    <button
      v-if="
        authRetrospectiveUser?.role === RetrospectiveUserRole.Facilitator &&
        session?.status != SessionStatus.InProgress
      "
      type="button"
      @click="startSession"
      class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300"
    >
      Start Session
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>
    <Button
      v-else-if="session?.status === SessionStatus.InProgress"
      variant="warning"
      :to="{
        name: 'retrospective',
        params: { retrospective_id: latestRetrospectiveInstance.retrospective_id }
      }"
      type="button"
      class="px-4 py-2 text-md font-medium inline-flex items-center relative"
    >
      Proceed to Retrospective
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />

      <span class="absolute bottom-full left-full flex h-3 w-3">
        <span
          class="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning opacity-75"
        ></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-warning"></span>
      </span>
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { format, isToday, parseISO } from 'date-fns'
import { useRouter } from 'vue-router'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'
import Model from '@/enum/modules/Model'
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole'

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { authStore } from '@/stores/auth'
import { sessionStore } from '@/stores/session/session'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

const router = useRouter()

// computed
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
      i.retrospective_id === latestRetrospectiveInstance.value.retrospective_id &&
      i.user_id === authStore().user_id
  )
)
const session = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == latestRetrospectiveInstance.value.retrospective_id &&
      i.sessionable_type == Model.Retrospective
  )
)

// functions
function startSession() {
  if (
    session.value?.status != SessionStatus.Completed ||
    isToday(parseISO(String(session.value?.session_date)))
  ) {
    const form = new Form({
      sessionable_id: latestRetrospectiveInstance.value.retrospective_id,
      sessionable_type: Model.Retrospective,
      status: SessionStatus.InProgress,
      is_one_session_per_day: true,
      session_date: format(new Date(), 'yyyy-MM-dd')
    })

    Swal.fire({
      title: 'Are you sure?',
      text: `Start ${latestRetrospectiveInstance.value.name}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Yes, Start it!',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: () => {
        return sessionStore().post(form)
      }
    }).then((result) => {
      if (result.isConfirmed) {
        router.push({
          name: 'retrospective',
          params: { retrospective_id: latestRetrospectiveInstance.value.retrospective_id }
        })
      }
    })
  } else {
    router.push({ name: 'retrospective.overview.start_retro' })
  }
}
</script>
