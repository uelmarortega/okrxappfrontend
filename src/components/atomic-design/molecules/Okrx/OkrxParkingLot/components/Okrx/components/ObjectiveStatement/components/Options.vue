<template>
  <div>
    <dropdown text="Bottom" placement="left" class="!z-50">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group class="!w-auto relative !z-50">
        <list-group-item @click="remove" class="!text-danger">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Remove
        </list-group-item>
      </list-group>
    </dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { type PropType} from 'vue'
// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// methods
function editOkrx(view: string) {
  okrxEditModal.value?.show(view)
}
function remove() {
  Swal.fire({
    title: 'Remove Parking Lot Item',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return okrxStore().delete(props.okrx.okrx_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'OKRx Removed.', 'success')
    }
  })
}


defineExpose({
  editOkrx,
})
</script>
