<template>
  <div v-tippy="'Remove Action Item'">
    <button @click="remove" class="text-danger h-[20px] w-[20px] rounded-full">
      <Fa :icon="['fal', 'close']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { ActionItem } from '@/types/Macro/ActionItem';

// stores
import { actionItemStore } from '@/stores/macro/action_item';

const props = defineProps({
  actionItem: {
    type: Object as PropType<ActionItem>,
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
      return actionItemStore().delete(props.actionItem.action_item_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      // 
    }
  })
}
</script>