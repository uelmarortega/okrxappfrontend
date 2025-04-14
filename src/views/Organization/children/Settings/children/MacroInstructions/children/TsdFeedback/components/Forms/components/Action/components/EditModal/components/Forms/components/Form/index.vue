<template>
  <div class="flex border rounded p-2 bg-white dark:bg-black-800 dark:border-gray-600 dark:text-white">
    <div class="grow">
      {{ form?.title }}
    </div>
    <div>
      <button v-tippy="{ content: 'Edit' }" @click="edit" class="px-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'pen']" />
      </button>
      <button v-tippy="{ content: 'Duplicate' }" @click="duplicate" class="px-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'copy']" />
      </button>
      <button v-tippy="{ content: 'Remove' }" @click="remove" class="px-3 hover:text-danger dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'trash-alt']" />
      </button>
    </div>
    <EditModal ref="editModal" v-if="form" :form="form" :tsdFeedbackForm="tsdFeedbackForm" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

// stores
import { formStore } from '@/stores/form/form'

// relative components
import EditModal from './components/EditModal/index.vue'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'

const props = defineProps({
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

// states
const editModal = ref<InstanceType<typeof EditModal>>()

// computed
const form = computed(() =>
  formStore().entries.find((i) => i.form_id == props.tsdFeedbackForm.form_id)
)

// methods
function edit() {
  editModal.value?.show()
}
function duplicate() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Create a copy of this form.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, duplicate it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return tsdFeedbackFormStore().duplicate(props.tsdFeedbackForm.tsd_feedback_form_id)
    }
  })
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
      return tsdFeedbackFormStore().delete(props.tsdFeedbackForm.tsd_feedback_form_id || 0)
    }
  })
}
</script>
