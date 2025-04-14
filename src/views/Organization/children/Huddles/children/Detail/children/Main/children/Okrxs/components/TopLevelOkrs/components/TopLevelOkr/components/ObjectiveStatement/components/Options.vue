<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']" class="dark:text-white"></Fa>
        </span>
      </template>
      <list-group class="rounded-sm dark:bg-black-600">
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
import { type PropType } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You can put this back to display again.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return okrxDisplayStore().delete(props.okrxDisplay.okrx_display_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'OKRx Scoreboard Display Removed.', 'success')
    }
  })
}
</script>
