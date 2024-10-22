<template>
  <div>
    <dropdown text="Bottom" placement="left" class="!z-50">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group class="!w-auto relative !z-50">
        <list-group-item v-if="isActive" @click="editOkrx('waypoints')">
          <template #prefix>
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </template>
          <span class="whitespace-nowrap">
            Graphical View
          </span>
        </list-group-item>
        <list-group-item v-if="isActive" @click="editOkrx('description')">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired" @click="duplicateOkrx">
          <template #prefix>
            <Fa :icon="['fal', 'copy']"></Fa>
          </template>
          Duplicate
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired" @click="transferOkrx">
          <template #prefix>
            <Fa :icon="['fal', 'arrow-right-arrow-left']"></Fa>
          </template>
          Transfer
        </list-group-item>
        <list-group-item v-if="isAllowedToConvertToKpi(okrx)" @click="convertToKpi">
          <template #prefix>
            <Kpi :is-active="true" :absoluteCenter="false" width="12" />
          </template>
          Convert to KPI
        </list-group-item>
        <list-group-item v-if="okrx.status !== Status.Retired && canGenerateXFactors" @click="generateXFactors">
          <template #prefix>
            <ChatGptIcon class="success success" isActive width="15" />
          </template>
          <span class="whitespace-nowrap">
            Generate XFactor Suggestions
          </span>
        </list-group-item>
        <list-group-item v-if="isActive" @click="retire">
          <template #prefix>
            <Fa :icon="['fad', 'box-archive']"></Fa>
          </template>
          Retire
        </list-group-item>
        <list-group-item v-if="okrx.status == Status.Draft" @click="sendToParked!.show()">
          <template #prefix>
            <ParkingLot class="w-4 h-4 ml-[-1px]"/>
          </template>
          Send to Parking Lot
        </list-group-item>
        <list-group-item v-if="okrx.status == Status.Draft" @click="remove" class="!text-danger">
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
    <OkrxEditModal @restored="$emit('restored')" :okrx="okrx" ref="okrxEditModal" />
    <RetireOkrxModal :okrx="okrx" ref="retireOkrxModal" />
    <RestoreOkrxModal @restored="$emit('restored')" :okrx="okrx" ref="restoreOkrxModal" />
    <TransferModal ref="transferModal" :okrx="props.okrx" />
    <SendToParked :okrx="okrx" ref="sendToParked" /> 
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

function duplicateOkrx() {
  Swal.fire({
    title: 'Duplicate OKRx',
    text: 'Do you want to duplicate this OKRx?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      okrxStore().duplicate(props.okrx.okrx_id)
        .then(() => {
          toast.success('Duplicate OKRx successfully')
        })
        .catch(() => {
          toast.error('Failed to duplicate OKRx')
        })
    }
  })
}

function convertToKpi() {
  Swal.fire({
    title: 'Convert OKRx to KPI',
    text: 'Do you want to convert this scoreboard to KPI?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      const form = new Form({
        okrxable_type: props.okrx.okrxable_type === 'huddle' ? 'huddle_kpi' : 'user_kpi',
        eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
      })

      okrxStore().patch(props.okrx.okrx_id, form, null)
        .then((data: any) => {
          okrxStore().insert(data)
          toast.success('Successfully convert scoreboard to KPI')
        })
        .catch(() => {
          toast.error('Failed to convert OKRx to KPI')
        })
    }
  })
}

function isAllowedToConvertToKpi(okrx: Okrx) {
  if (okrx.status === Status.Retired || okrx.status === Status.Draft) {
    return false
  }

  if (! ['user', 'huddle'].includes(okrx.okrxable_type)) {
    return false
  }

  return true
}

function transferOkrx() {
  transferModal.value?.show()
}

defineExpose({
  editOkrx,
})
</script>
