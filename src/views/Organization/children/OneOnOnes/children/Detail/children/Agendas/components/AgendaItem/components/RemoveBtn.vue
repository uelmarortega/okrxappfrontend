<template>
  <div v-tippy="'Remove Agenda'">
    <button @click="remove" class="text-danger h-[20px] w-[20px] rounded-full">
      <Fa :icon="['fal', 'close']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { AgendaItem } from '@/types/Macro/AgendaItem';
import { agendaItemStore } from '@/stores/macro/agenda_item';

const props = defineProps({
  agendaItem: {
    type: Object as PropType<AgendaItem>,
    required: true
  }
})

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return agendaItemStore().delete(props.agendaItem.agenda_item_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      // 
    }
  })
}
</script>