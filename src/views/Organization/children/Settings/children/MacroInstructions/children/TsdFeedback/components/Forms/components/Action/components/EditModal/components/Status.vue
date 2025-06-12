<template>
  <div class="flex items-center dark:text-black-400">
    <Toggle @change="handleChange" v-model="isPublished" />

    <div>
      {{ isPublished ? 'Published' : 'Draft' }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'
import { Toggle } from 'flowbite-vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// enum
import TsdFeedbackStatus from '@/enum/modules/tsd_feedback/TsdFeedbackStatus'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// states
const isPublished = ref(false)

// methods
function handleChange() {
  const form = new Form({
    status: isPublished.value ? TsdFeedbackStatus.Published : TsdFeedbackStatus.Draft
  })

  Swal.fire({
    title: 'Are you sure?',
    text: isPublished.value ? 'Publish Template' : 'Draft Template',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: isPublished.value ? 'Yes, publish it!' : 'Yes, draft it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return tsdFeedbackStore().patch(props.tsdFeedback.tsd_feedback_id, form, null, true)
    }
  }).then((result) => {
    if (!result.isConfirmed) {
      isPublished.value = !isPublished.value
    }
  })
}

watch(
  () => props.tsdFeedback.status,
  () => {
    isPublished.value = props.tsdFeedback.status === TsdFeedbackStatus.Published
  },
  { immediate: true }
)
</script>
