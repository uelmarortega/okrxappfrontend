<template>
  <dropdown text="Bottom" placement="left">
    <template #trigger>
      <span class="cursor-pointer px-1">
        <Fa :icon="['fas', 'ellipsis-v']"></Fa>
      </span>
    </template>
    <list-group>
      <list-group-item @click="remove" class="!text-danger">
        <template #prefix>
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </template>
        Delete
      </list-group-item>
    </list-group>
  </dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2';

// store
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: "This cannot be undone.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return okrxStore().delete(props.okrx.okrx_id)
    },
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire(
        'Removed!',
        'OKRx Removed.',
        'success'
      )
    }
  })
}
</script>