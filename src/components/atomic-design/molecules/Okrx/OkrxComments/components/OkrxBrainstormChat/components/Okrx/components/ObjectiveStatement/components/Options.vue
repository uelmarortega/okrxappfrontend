<template>
  <div>
    <dropdown text="Bottom" placement="left" class="!z-50" v-if="okrx.status == Status.Draft">
      <template #trigger>
        <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group class="!w-auto relative !z-50">
        <list-group-item  @click="remove" class="!text-danger dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Delete
        </list-group-item>
      </list-group>
    </dropdown>
    <OkrxEditModal :okrx="okrx" ref="okrxEditModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'
import {ref, type PropType } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'
// common components
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

//state
const okrxEditModal = ref<typeof OkrxEditModal>()

// methods
function editOkrx(view: string) {
  okrxEditModal.value?.show(view)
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
