<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-2">
          <Fa :icon="['fas', 'ellipsis-h']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item @click="$emit('edit')">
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
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { type PropType } from 'vue';
import Swal from 'sweetalert2'

// stores
import { kpiStore } from '@/stores/kpi/kpi';

// types
import type { Kpi } from '@/types/Kpi/Kpi';

const props = defineProps({
  kpi: {
    type: Object as PropType<Kpi>,
    required: true
  }
})

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return kpiStore().delete(props.kpi.kpi_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'KPI Removed.', 'success')
    }
  })
}
</script>
