<template>
  <div>
    <button class="p-2 hover:text-primary">
      <Fa :icon="['fal', 'pen']"></Fa>
    </button>
    <button @click="remove" class="p-2 hover:text-danger">
      <Fa :icon="['fal', 'trash-alt']"></Fa>
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Reel } from '@/types/Reel/Reel';

// stores
import { reelStore } from '@/stores/reel/reel';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

const emits = defineEmits(['deleted'])

// methods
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
      return reelStore().delete(props.reel.reel_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('deleted')
      Swal.fire('Removed!', 'Video Reel Removed.', 'success')
    }
  })
}
</script>