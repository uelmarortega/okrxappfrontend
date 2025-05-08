<template>
  <div>
    <button @click="edit" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'pen']"></Fa>
    </button>
    <button @click="remove" class="p-2 hover:text-danger dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'trash-alt']"></Fa>
    </button>
    <Edit ref="editModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';

// stores
import { frameworkStore } from '@/stores/framework/framework';

// relative components
import Edit from '@/components/atomic-design/molecules/Framework//Edit/index.vue'

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  },
})

const emits = defineEmits(['deleted'])

// refs
const editModal = ref<InstanceType<typeof Edit> | null>(null);

// functions
function edit() {
  editModal.value?.show(props.framework.framework_id)
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, delete it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return frameworkStore().delete(props.framework.framework_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Deleted!', 'Framework deleted.', 'success')
      emits('deleted')
    }
  })
}
</script>