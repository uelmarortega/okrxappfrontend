<template>
  <button
    @click="submit"
    class="py-1 px-3 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-success"
  >
    <Fa class="mr-2" :icon="['fal', 'circle-play']" />
    Start
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { sessionStore } from '@/stores/session/session'
import { ref } from 'vue'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  }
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

// functions
function submit() {
  forms.value.sessionable_id = props.sessionableId
  forms.value.sessionable_type = props.sessionableType
  forms.value.status = 'in-progress'

  Swal.fire({
    title: 'Are you sure?',
    text: 'Start Huddle Session',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return sessionStore().post(forms.value)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
    }
  })
}
</script>
