<template>
  <div class="border p-2 rounded bg-gray-50 dark:bg-black-800 dark:border-gray-600">
    <div class="mb-2 flex">
      <div class="dark:text-white">{{ useDateFormatter().formatDate(startDate) }}</div>
      <div class="ml-auto">
        <button v-if="editable" @click="edit" v-tippy="'Edit'" type="button" class="px-1 hover:text-primary">
          <Fa :icon="['fal', 'pen']" />
        </button>
        <button v-if="editable" @click="remove" v-tippy="'Remove'" type="button" class="px-1 hover:text-danger">
          <Fa :icon="['fal', 'trash-alt']" />
        </button>
      </div>
    </div>
    <div class="text-sm dark:text-black-400">
      <div class="text-gray-400 dark:text-black-400/80">
        Period
      </div>
      {{ useDateFormatter().formatDate(periodStartDate) }} - {{ useDateFormatter().formatDate(periodEndDate) }}
    </div>

    <OccurrenceModal :tempId="tempId" :form="form" :isAutoFilled="isAutoFilled" :occurrence="{ start_date: startDate, period_start_date: periodStartDate, period_end_date: periodEndDate }" ref="editInitialOccurrence" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// relative components
import OccurrenceModal from './OccurrenceModal.vue';

const emits = defineEmits(['removed', 'updated'])

defineProps({
  tempId: {
    type: String,
    default: ''
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  startDate: {
    type: String,
    required: true,
  },
  periodStartDate: {
    type: String,
    required: true
  },
  periodEndDate: {
    type: String,
    required: true
  },
  editable: {
    type: Boolean
  },
  isAutoFilled: {
    type: Boolean,
    default: true
  },
})

// refs
const editInitialOccurrence = ref<InstanceType <typeof OccurrenceModal>>()

// functions
function remove() {
  Swal.fire({
    title: `Discard Occurrence`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      emits('removed')
      Swal.close()
    }
  })
}
function edit() {
  editInitialOccurrence.value?.show()
  .then((occurrence) => {
    emits('updated', occurrence)
  })
}
</script>