<template>
  <div>
    <button v-if="isEditable" @click="showEdit" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'pen']"></Fa>
    </button>
    <button v-if="isDeleteAble" @click="remove" class="p-2 hover:text-danger dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'trash-alt']"></Fa>
    </button>

    <div v-if="!isEditable && !isDeleteAble">
      <Fa :icon="['fal', 'lock']"></Fa>
    </div>
    <Edit v-if="storedRole" ref="editModal" :role="storedRole" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// types
import type { Role } from '@/types/User/Role/Role';

// stores
import { roleStore } from '@/stores/role/role';

// relative components
import Edit from './Edit/index.vue';

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// state
const editModal = ref<InstanceType<typeof Edit>>()

// computed
const storedRole = computed(() => roleStore().entries.find(i => i.role_id === props.role.role_id))
const isDeleteAble = computed(() => !props.role.is_system_generated)
const isEditable = computed(() => !(props.role.is_system_generated && props.role.name === 'Admin'))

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
      return roleStore().delete(props.role.role_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('deleted')
      Swal.fire('Removed!', 'Video Reel Removed.', 'success')
    }
  })
}
</script>