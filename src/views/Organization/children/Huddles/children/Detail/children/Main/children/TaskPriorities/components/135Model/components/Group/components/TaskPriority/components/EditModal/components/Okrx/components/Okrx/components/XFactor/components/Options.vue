<template>
  <div>
    <dropdown text="Bottom" placement="left" class="z-20" >
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item 
        
          @click="remove"
          class="!text-danger"
        >
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Remove
        </list-group-item>
      </list-group>
    </dropdown>
    <OkrxEditModal :okrx="okrx" ref="okrxEditModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref,type PropType } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { powerMoveStore } from '@/stores/power_moves/power_move'
// common components
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  powerMoveId:{
    type: Number as PropType<number>,
    required: true
  }
})

const okrxEditModal = ref<typeof OkrxEditModal>()

// methods
function editOkrx(view: string) {
  console.log('editOkrx', view)
  okrxEditModal.value?.show(view)
}

function remove() {
  Swal.fire({
    title: 'Remove OKRx Scoreboard?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
       powerMoveStore().delete(props.powerMoveId)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'OKRx Removed.', 'success')
    }
  })
}
defineExpose({
  editOkrx
})
</script>