<template>
  <div>
    <PerfectScrollbar class="mx-auto max-w-[800px] max-h-[600px] overflow-y-auto p-4 py-6">
      <div class="mb-3 bg-white dark:bg-black-800 p-3 border dark:border-gray-600 rounded">
        <div class="font-semibold mb-4 dark:text-black-400">Scoreboard Settings</div>
        <div v-if="okrx.type === OkrxType.Okr" class="mb-6">
          <h5 class="text-gray-800 font-bold text-[15px] mb-3 dark:text-black-400">Key Result Progress Value</h5>
          <Radio name="progress_type" v-model="form.progress_type" :checked="okrx.progress_type === 'manual'"
            value="manual">
            <p class="text-base font-bold text-gray-800 dark:text-white">Manual Entry</p>
          </Radio>
          <div class="text-muted text-sm mb-3 ml-6 mt-1 dark:text-black-400">
            Allow owners to manually enter progress values at any point of the duration
          </div>
          <Radio name="progress_type" v-model="form.progress_type" :checked="okrx.progress_type === 'cumulative'"
            value="cumulative" :disabled="isNotAllowedForCumulativeAverage">
            <p class="text-base font-bold text-gray-800 dark:text-white">Cumulative Average Value</p>
          </Radio>
          <div class="text-muted text-sm mb-3 ml-6 mt-1 dark:text-black-400">
            The progress value of the Key Result is automatically calculated from the average
            of its xFactors. This option is not applicable to Key Results within the number/integer value.
          </div>
        </div>
        <div class="text text-gray-700 mb-2 dark:text-black-400">Tolerance Display</div>
        <div class="flex items-center gap-3">
          <FormInput size="sm" :form="form" field="warning_tolerance_from" />
          <div class="dark:text-black-400">to</div>
          <FormInput size="sm" :form="form" field="warning_tolerance_to" />
          <div class="dark:text-black-400">% Below Target</div>
        </div>
        <div class="mt-3 text-right border-t dark:border-t-gray-600 pt-3">
          <Button :disabled="form.busy || okrx.status === Status.Retired" @click="submit" size="md" variant="primary">
            <Spinner color="purple" v-if="form.busy" class="inline-block mr-2" />
            Save
          </Button>
        </div>
      </div>

      <Integration v-if="isAbleToIntegrate" :okrx="okrx" />

      <Retire v-if="okrx.status === Status.Active" :okrx="okrx" />
      <Restore @restored="$emit('restored')" v-if="okrx.status === Status.Retired" :okrx="okrx" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, onMounted, computed, onBeforeMount } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// stores
import { okrxStore } from '@/stores/okrx/okrx'
import { authStore } from '@/stores/auth'
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Radio from '@/components/atomic-design/atoms/Radio.vue'

// relative components
import Retire from './components/Retire.vue'
import Restore from './components/Restore.vue'
import Integration from './components/Integration.vue'

//enums
import OkrxType from '@/enum/modules/okrx/OkrxType'
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'
import Status from '@/enum/modules/okrx/Status'
import Model from '@/enum/modules/Model'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    warning_tolerance_from: null,
    warning_tolerance_to: null,
    progress_type: null
  })
)

const isNotAllowedForCumulativeAverage = computed(() => {
  if (props.okrx.type === OkrxType.Xfactor) {
    return true
  }

  const connectedOkrxs = okrxStore().entries.filter(okrx => (okrx.parent_id === props.okrx.okrx_id || okrx.recipient_id === props.okrx.okrx_id) && okrx.status === Status.Active)

  if (!connectedOkrxs.length) {
    return true
  }

  if (props.okrx.measurement_type === OkrxMeasurementType.Percentage) {
    return false
  }

  for (const type of [OkrxMeasurementType.Number, OkrxMeasurementType.Amount]) {
    if (props.okrx.measurement_type === type && connectedOkrxs.every(okrx => okrx.measurement_type === type)) {
      return false
    }
  }

  return true
})

const isAbleToIntegrate = computed<boolean>(() => {
  return props.okrx.okrxable_type === Model.User && props.okrx.okrxable_id === authStore().user?.user_id
})

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
    .then(() => {
      toast.success('Scoreboard updated successfully.', {
        position: 'top-right',
      })
    })
}

onBeforeMount(async () => {
  await okrxIntegrationStore().get({
    params: {
      created_by: authStore().user?.user_id
    }
  })
})

onMounted(() => {
  form.value.fill(props.okrx)
})
</script>
