<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded-md dark:bg-black-700">
      <div class="px-4 pb-4 pt-8">
        <div class="flex flex-col items-center justify-center text-center">
          <div class="flex items-center justify-center space-x-6 mb-6">
            <OKRx isActive width="80" height="80" />
            <Fa class="w-8 h-8 text-gray-700 dark:text-black-400" :icon="['fal', 'arrow-right']"></Fa>
            <Kpi :is-active="true" :absoluteCenter="false" width="80" />
          </div>
          <h1 class="font-bold mb-2 text-gray-700 dark:text-black-400">Convert to KPI</h1>
          <div class="mb-2 text-md text-gray-700 dark:text-black-400">
            Do you want to convert this scoreboard to KPI?
          </div>
          <div v-if="canIncludeXfactors()">
            <Checkbox v-model="includeXfactors" :value="true" label="Include xfactors" />
          </div>
        </div>
        <div class="flex items-center justify-center space-x-2 mt-5">
          <div class="">
            <Button type="button" :disabled="form.busy" @click="convert" variant="primary">
              <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
              <span>Convert</span>
            </Button>
          </div>
          <div>
            <Button type="button" @click="hide" variant="danger">
              <span>Cancel</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'
import { Spinner, Checkbox } from 'flowbite-vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import OkrxType from '@/enum/modules/okrx/OkrxType'
import Status from '@/enum/modules/okrx/Status'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const includeXfactors = ref(false)
const form = new Form({
  convert_xfactors_to_kpi: false,
  okrxable_type: props.okrx.okrxable_type === 'huddle' ? 'huddle-kpi' : 'user-kpi',
  eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
})

// computed
const activeXfactorsCount = computed(() => {
  return okrxStore().entries.filter(okrx => okrx.parent_id === props.okrx.okrx_id && okrx.type === OkrxType.Xfactor && okrx.status === Status.Active).length
})

// functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function canIncludeXfactors() {
  if (props.okrx.type === OkrxType.Xfactor) {
    return false
  }

  return activeXfactorsCount.value > 0
}

function convert() {
  okrxStore().patch(props.okrx.okrx_id, form, null)
    .then((data: any) => {
      okrxStore().insert(data)
      toast.success('Successfully convert scoreboard to KPI', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Failed to convert OKRx to KPI')
    })
}

watch(
  includeXfactors,
  (include) => form.convert_xfactors_to_kpi = include
)

defineExpose({
  show,
  hide
})
</script>