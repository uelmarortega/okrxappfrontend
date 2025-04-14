<template>
  <div>
    <button @click="edit" class="hover:text-primary dark:hover:text-white">
      <Fa :icon="['fal', 'pen']" />
    </button>
    <button @click="remove" class="px-3 hover:text-danger dark:hover:text-white">
      <Fa :icon="['fal', 'trash-alt']" />
    </button>
    <EditModal v-if="computedTsdFeedback" ref="editModal" :tsd-feedback="computedTsdFeedback" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// relative components
import EditModal from './components/EditModal/index.vue'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

const emits = defineEmits(['deleted'])

// states
const editModal = ref<InstanceType<typeof EditModal>>()

// computed
const computedTsdFeedback = computed(
  () =>
    tsdFeedbackStore().entries.find(
      (i) => i.tsd_feedback_id === props.tsdFeedback.tsd_feedback_id
    ) || props.tsdFeedback
)

// methods
function edit() {
  editModal.value?.show()
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return tsdFeedbackStore().delete(props.tsdFeedback.tsd_feedback_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('deleted')
    }
  })
}
</script>
