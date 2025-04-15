<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-2">
          <Fa :icon="['fas', 'ellipsis-h']" class="dark:text-black-400 dark:hover:text-white"/>
        </span>
      </template>
      <list-group class="dark:!bg-black-700">
        <list-group-item @click="$emit('edit')" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item @click="duplicateKpi" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fal', 'copy']"></Fa>
          </template>
          Duplicate
        </list-group-item>
        <list-group-item v-if="!kpi_detail?.show_total && kpi_detail?.current_view === 'table'" @click="showTotal" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fal', 'eye']"></Fa>
          </template>
          View Total
        </list-group-item>
        <list-group-item v-if="kpi_detail?.show_total && kpi_detail?.current_view === 'table'" @click="hideTotal" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fal', 'eye-slash']"></Fa>
          </template>
          Hide Total
        </list-group-item>
        <list-group-item @click="openEditModal" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fas', 'chart-network']"></Fa>
          </template>
          Connect
        </list-group-item>
        <list-group-item @click="$emit('activity')" class="dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fas', 'list']"></Fa>
          </template>
          Activities
        </list-group-item>
        <list-group-item @click="remove" class="!text-danger dark:hover:!bg-gray-700">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Remove
        </list-group-item>
      </list-group>
    </dropdown>
  </div>

  <EditModal ref="editModal" :kpi="kpi" />
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { computed, ref, type PropType } from 'vue';
import Swal from 'sweetalert2'

// stores
import { kpiDetailStore } from '@/stores/kpi/kpi_detail';
import { okrxStore } from '@/stores/okrx/okrx';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import type { KpiDetail } from '@/types/Kpi/KpiDetail';

// components
import EditModal from './EditModal/index.vue'

const props = defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const abortController = ref<AbortController | null>(null)
const form: any = ref(
  new Form({
    show_total: null
  })
)
const editModal = ref<InstanceType<typeof EditModal>>()

const kpi_detail = computed(() => kpiDetailStore().entries.find((detail: KpiDetail) => detail.okrx_id === props.kpi.okrx_id))

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return okrxStore().delete(props.kpi.okrx_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'KPI Removed.', 'success')
    }
  })
}

function showTotal() {
  form.value.show_total = true

  if (kpi_detail.value) {
    if (abortController.value) {
      abortController.value.abort()
    }

    abortController.value = new AbortController()
    kpiDetailStore().patch(kpi_detail.value.kpi_detail_id, form.value, abortController.value, true)
      .catch(() => console.error('failed to show total'))
  }
}

function hideTotal() {
  form.value.show_total = false

  if (kpi_detail.value) {
    if (abortController.value) {
      abortController.value.abort()
    }

    abortController.value = new AbortController()
    kpiDetailStore().patch(kpi_detail.value.kpi_detail_id, form.value, abortController.value, true)
      .catch(() => console.error('failed to hide total'))
  }
}

function duplicateKpi() {
  Swal.fire({
    title: 'Duplicate KPI',
    text: 'Do you want to duplicate this KPI?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      okrxStore().duplicate(props.kpi.okrx_id)
        .then(() => {
          toast.success('Duplicate KPI successfully', {
            position: 'top-right',
          })
        })
        .catch(() => {
          toast.error('Failed to duplicate KPI', {
            position: 'top-right',
          })
        })
    }
  })
}

function openEditModal() {
  editModal.value?.show()
}
</script>
