<template>
  <div>
    <button @click="showEdit" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'pen']"></Fa>
    </button>
    <button @click="remove" class="p-2 hover:text-danger dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'trash-alt']"></Fa>
    </button>

    <Edit v-if="storedReel" ref="editModal" :reel="storedReel" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// types
import type { Reel } from '@/types/Reel/Reel';

// stores
import { reelStore } from '@/stores/reel/reel';

// relative components
import Edit from './Edit/index.vue';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

// state
const editModal = ref<InstanceType<typeof Edit>>()

// computed
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))

const emits = defineEmits(['deleted'])

// methods
function showEdit() {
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