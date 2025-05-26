<template>
  <div class="power-move inline-block relative">
    <div @click="editOkrx" class=" border border-gray-200 rounded text-sm bg-light cursor-pointer dark:border-gray-600 dark:bg-black-600 dark:text-white">
      <ObjectiveKeyResult ref="ObjectiveKeyResult" :statement="fullNamePreview" v-if="okrx?.type == 'okr'" />
      <XFactor ref="XFactor" :statement="fullNamePreview" v-else />
    </div>
    <div @click="remove"
      class="remove-btn absolute top-[0px] translate-y-[-50%] translate-x-[50%] right-[0px] px-1 bg-danger rounded-full text-white cursor-pointer">
      <Fa icon="fal fa-times" />
    </div>
    <OkrxEditModal v-if="okrx" :okrx="okrx" ref="okrxEditModal" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'

// common components
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'

// composables
import useLagFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview';
import useLeadFullNamePreview from '@/composables/utils/Okrx/Lead/useFullNamePreview';

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { powerMoveStore } from '@/stores/power_moves/power_move';

// relative components
import ObjectiveKeyResult from './components/ObjectiveKeyResult.vue';
import XFactor from './components/XFactor.vue';
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

const props = defineProps({
  powerMove: {
    type: Object,
    required: true
  },
})

// refs
const okrxEditModal = ref<typeof OkrxEditModal>()

const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id === props.powerMove.okrx_id))
const fullNamePreview = computed(() => {
  if (okrx.value?.scoreboard_type == ScoreboardType.Lag) {
    return useLagFullNamePreview().getFullNamePreview(okrx.value) || ''
  } else {
    return useLeadFullNamePreview().getFullNamePreview(okrx.value) || ''
  }
})

// functions
function editOkrx() {
  okrxEditModal.value?.show('status')
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Detach this OKRx from this Power Move?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return powerMoveStore().delete(props.powerMove.power_move_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Detached!', 'OKRx Detached.', 'success')
    }
  })
}
</script>

<style lang="scss" scoped>
.power-move {
  &.is-loading {
    cursor: progress !important;
  }

  .remove-btn {
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>