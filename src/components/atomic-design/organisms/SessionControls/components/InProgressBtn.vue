<template>
  <button @click="submit(SessionStatus.Stopped)"
    v-if="!readonly"
    class="py-1 px-3 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-danger">
    <Fa class="mr-2" :icon="['fal', 'circle-stop']" />
    Stop
  </button>
  <div v-else class="rounded border border-warning px-2 py-1 bg-warning/10 text-warning font-semibold">
    In Progress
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
    status: 'in-progress'
  })
)

// methods
function submit(status: SessionStatus) {
  forms.value.status = status

  Swal.fire({
    title: 'Are you sure?',
    text: `Stop ${props.sessionName} Session`,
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
