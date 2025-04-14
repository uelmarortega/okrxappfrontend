<template>
  <div v-if="!readonly">
    <button
      @click="submit(SessionStatus.Completed)"
      class="py-1 px-3 rounded text-center"
      v-tippy="{
        content: 'Mark as <span class=\'text-success\'>Completed</span>',
        placement: 'bottom'
      }"
    >
      <Fa class="text-lg" :icon="['fal', 'circle-check']" />
    </button>
    <button
      @click="submit(SessionStatus.InProgress)"
      class="py-1 px-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-warning"
    >
      <Fa class="mr-2" :icon="['fal', 'circle-play']" />
      Continue
    </button>
  </div>
  <div v-else class="rounded border border-danger px-2 py-1 bg-danger/10 text-danger font-semibold">
    Stopped
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { sessionStore } from '@/stores/session/session'
import type { Session } from '@/types/Session/Session'
import { ref, type PropType } from 'vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  readonly: {
    type: Boolean
  },
  sessionName: {
    type: String,
    default: ''
  }
})

// state
const forms = ref<Form>(
  new Form({
    status: null
  })
)

// methods
function submit(status: SessionStatus) {
  forms.value.status = status

  Swal.fire({
    title: 'Are you sure?',
    text: status == SessionStatus.Completed ? `Complete this ${props.sessionName} Session` : `Continue ${props.sessionName} Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return sessionStore().patch(props.session.session_id, forms.value)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      //
    }
  })
}
</script>
