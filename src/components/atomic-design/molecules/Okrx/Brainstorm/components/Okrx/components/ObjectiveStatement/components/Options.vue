<template>
  <div>
    <dropdown text="Bottom" placement="left" class="!z-50">
      <template #trigger>
        <span class="cursor-pointer px-1" data-okrx-options-trigger>
          <Fa :icon="['fas', 'ellipsis-v']" class="dark:text-black-400 dark:hover:text-white"></Fa>
        </span>
      </template>
      <list-group class="!w-auto relative !z-50">
        <list-group-item v-if="isActive" @click="editOkrx('waypoints')" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </template>
          <span class="whitespace-nowrap">
            Graphical View
          </span>
        </list-group-item>
        <list-group-item v-if="isActive" @click="editOkrx('description')" class="dark:bg-black-600" data-okrx-edit-option>
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired" @click="duplicateOkrx" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'copy']"></Fa>
          </template>
          Duplicate
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired" @click="transferOkrx" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'arrow-right-arrow-left']"></Fa>
          </template>
          Transfer
        </list-group-item>
        <list-group-item v-if="isAllowedToConvertToKpi()" @click="openConvertToKpiModal" class="dark:bg-black-600">
          <template #prefix>
            <Kpi :is-active="true" :absoluteCenter="false" width="12" />
          </template>
          Convert to KPI
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired && canGenerateXFactors" @click="generateXFactors" class="dark:bg-black-600">
          <template #prefix>
            <ChatGptIcon class="success success" isActive width="15" />
          </template>
          <span class="whitespace-nowrap">
            Generate XFactor Suggestions
          </span>
        </list-group-item>
        <list-group-item v-if="isActive" @click="retire" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fad', 'box-archive']"></Fa>
          </template>
          Retire
        </list-group-item>
        <list-group-item v-if="okrx.status == Status.Draft" @click="sendToParked!.show()" class="dark:bg-black-600">
          <template #prefix>
            <ParkingLot class="w-4 h-4 ml-[-1px] white" />
          </template>
          Send to Parking Lot
        </list-group-item>
        <list-group-item v-if="okrx.status == Status.Draft" @click="remove" class="!text-danger dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Delete
        </list-group-item>
        <list-group-item v-else-if="okrx.status == Status.Retired" @click="restore" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'arrow-rotate-left']"></Fa>
          </template>
          Restore
        </list-group-item>
      </list-group>
    </dropdown>
    <OkrxEditModal @restored="$emit('restored')" :okrx="okrx" ref="okrxEditModal" />
    <RetireOkrxModal :okrx="okrx" ref="retireOkrxModal" />
    <RestoreOkrxModal @restored="$emit('restored')" :okrx="okrx" ref="restoreOkrxModal" />
    <TransferModal ref="transferModal" :okrx="props.okrx" />
    <SendToParked :okrx="okrx" ref="sendToParked" />
    <ConvertToKpiModal ref="convertToKpiModal" :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { ref, type PropType, computed, nextTick } from 'vue'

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
import ChatGptIcon from '@/components/atomic-design/atoms/icons/macro/ChatGpt.vue'
import { useRouter } from 'vue-router'
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview'
import TransferModal from './TransferModal.vue'
import SendToParked from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/SendToParked.vue'
import ParkingLot from '@/components/atomic-design/atoms/icons/macro/ParkingLot.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import ConvertToKpiModal from '@/components/atomic-design/molecules/Okrx/ConvertToKpiModal.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const router = useRouter()

// state
const retireOkrxModal = ref<typeof RetireOkrxModal>()
const okrxEditModal = ref<typeof OkrxEditModal>()
const restoreOkrxModal = ref<typeof RestoreOkrxModal>()
const transferModal = ref<typeof TransferModal>()
const sendToParked = ref<typeof SendToParked>()
const convertToKpiModal = ref<typeof ConvertToKpiModal>()

// computed
const isActive = computed(() => props.okrx.status === Status.Active)
const canGenerateXFactors = computed(() => {
  return document.getElementById('okrx-generator-icon') !== null
})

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
function openConvertToKpiModal() {
  convertToKpiModal.value?.show()
}
function transferOkrx() {
  transferModal.value?.show()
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
function generateXFactors() {
  router.push({ name: 'huddle.main.okrxs', query: { sub: 'chatgpt' } })
    .then(() => {
      console.log(useFullNamePreview().getFullNamePreview(props.okrx))
      nextTick(() => {
        okrxStore().xFactorGeneratorCallback({
          goal: props.okrx.objective_statement,
          outcome: useFullNamePreview().getFullNamePreview(props.okrx) || props.okrx.key_result_statement
        })
      })
    })

}

async function duplicateOkrx() {
  const result = await Swal.fire({
    title: 'Duplicate OKRx',
    text: 'Do you want to duplicate this OKRx?',
    icon: 'question',
    showCancelButton: true,
    input: "checkbox",
    inputValue: 0,
    inputPlaceholder: `Include progress and waypoints?`,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  })

  if (result.isConfirmed) {
    okrxStore().duplicate(props.okrx.okrx_id, result.value)
      .then(() => {
        toast.success('Duplicate OKRx successfully', {
        position: 'top-right',
      })
      })
      .catch(() => {
        toast.error('Failed to duplicate OKRx', {
        position: 'top-right',
      })
      })
  }
}

function isAllowedToConvertToKpi() {
  if (props.okrx.status === Status.Retired || props.okrx.status === Status.Draft) {
    return false
  }

  if (!['user', 'huddle'].includes(props.okrx.okrxable_type)) {
    return false
  }

  return true
}

defineExpose({
  editOkrx,
})
</script>
