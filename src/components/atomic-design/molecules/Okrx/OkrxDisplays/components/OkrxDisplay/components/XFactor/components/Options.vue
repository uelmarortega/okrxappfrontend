<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item v-if="isActive" @click="editOkrx('description')">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item @click="remove" class="!text-danger">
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
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { ref, type PropType, computed } from 'vue';
import Swal from 'sweetalert2'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay';

// common components
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'
import Status from '@/enum/modules/okrx/Status';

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

// state
const okrxEditModal = ref<InstanceType<typeof OkrxEditModal>>()

// computed
const isActive = computed(() => props.okrx.status === Status.Active)

// functions
function editOkrx(view: any) {
  okrxEditModal.value?.show(view)
}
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

defineExpose({
  editOkrx
})
</script>
