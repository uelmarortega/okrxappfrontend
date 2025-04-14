<template>
  <div>
    <dropdown text="Bottom" placement="left" class="z-20">
      <template #trigger>
        <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item
          V-if="okrx.status == Status.Draft"
          @click="remove"
          class="!text-danger dark:bg-black-600"
        >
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
import { type PropType } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'



const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// methods
function remove() {
  Swal.fire({
    title: 'Remove Parking Lot Item',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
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

</script>
