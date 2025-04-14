<template>
  <div>
    <button outlined v-if="!readonly && role != 'member'"
      v-tippy="{ content: 'Reconduct Session', placement: 'bottom' }" class="text-warning py-2 px-3">
      <Fa :icon="['fal', 'rotate-right']" @click="submit" />
    </button>
    <span v-if="!doNotDisplayCompletedStatus"
      class="text-success rounded py-2 px-3 font-semibold border-success border">
      <Fa :icon="['fal', 'check-circle']" class="mr-2"></Fa>
      Completed
    </span>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { sessionStore } from '@/stores/session/session'
import { ref, type PropType } from 'vue'
import type { Session } from '@/types/Session/Session';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  readonly: {
    type: Boolean,
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isOneSessionPerDay: {
    type: Boolean
  },
  sessionName: {
    type: String,
    default: ''
  },
  doNotDisplayCompletedStatus: {
    type: Boolean
  },
  role: {
    type: String,
    required: true
  },
})

const emits = defineEmits(['started'])

// state
const forms = ref<Form>(
  new Form({
    sessionable_id: null,
    sessionable_type: null,
    status: 'in-progress'
  })
)

// methods
function submit() {
  forms.value.sessionable_id = props.sessionableId
  forms.value.sessionable_type = props.sessionableType
  forms.value.status = 'in-progress'

  Swal.fire({
    title: 'Are you sure?',
    text: `Reconduct ${props.sessionName} Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      if (props.isOneSessionPerDay && props.session) {
        return sessionStore().patch(props.session.session_id, forms.value)
      }
      return sessionStore().post(forms.value)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
    }
  })
}
</script>
