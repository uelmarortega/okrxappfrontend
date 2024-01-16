<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item v-if="isActive" @click="editOkrx('waypoints')">
          <template #prefix>
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </template>
          Graphical View
        </list-group-item>
        <list-group-item v-if="isActive" @click="editOkrx('description')">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item v-if="isActive" @click="retire">
          <template #prefix>
            <Fa :icon="['fad', 'box-archive']"></Fa>
          </template>
          Retire
        </list-group-item>
        <list-group-item
          v-else-if="okrx.status == Status.Draft"
          @click="remove"
          class="!text-danger"
        >
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Delete
        </list-group-item>
        <list-group-item v-else-if="okrx.status == Status.Retired" @click="restore">
          <template #prefix>
            <Fa :icon="['fal', 'arrow-rotate-left']"></Fa>
          </template>
          Restore
        </list-group-item>
      </list-group>
    </dropdown>
    <OkrxEditModal :okrx="okrx" ref="okrxEditModal" />
    <RetireOkrxModal :okrx="okrx" ref="retireOkrxModal" />
    <RestoreOkrxModal @restored="$emit('restored')" :okrx="okrx" ref="restoreOkrxModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { ref, type PropType, computed } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// common components
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'
import RetireOkrxModal from '@/components/atomic-design/molecules/Okrx/RetireOkrxModal.vue'
import RestoreOkrxModal from '@/components/atomic-design/molecules/Okrx/RestoreOkrxModal.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const retireOkrxModal = ref<typeof RetireOkrxModal>()
const okrxEditModal = ref<typeof OkrxEditModal>()
const restoreOkrxModal = ref<typeof RestoreOkrxModal>()

// computed
const isActive = computed(() => props.okrx.status === Status.Active)

// methods
function editOkrx(view: string) {
  okrxEditModal.value?.show(view)
}
function retire() {
  retireOkrxModal.value?.show()
}
function restore() {
  restoreOkrxModal.value?.show()
}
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
