<template>
  <div>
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
      class="py-1 px-3 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-warning"
    >
      <Fa class="mr-2" :icon="['fal', 'circle-play']" />
      Continue
    </button>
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
  }
})

// state
const forms = ref<Form>(
  new Form({
    status: null
  })
)

// functions
function submit(status: SessionStatus) {
  forms.value.status = status

  Swal.fire({
    title: 'Are you sure?',
    text: status == SessionStatus.Completed ? 'Complete this Session' : 'Continue Huddle Session',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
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
