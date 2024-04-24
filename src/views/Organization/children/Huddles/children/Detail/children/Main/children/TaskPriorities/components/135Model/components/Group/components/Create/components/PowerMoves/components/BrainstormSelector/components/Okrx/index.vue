<template>
  <div>
    <CheckBox v-model="selectMainOkrxId">
      <div class="bg-white rounded border border-gray-300">
        <ObjectiveStatement @restored="$emit('restored')" @showKeyResult="focusOnKeyResult" @showXFactor="showXFactors"
          :okrx="OkrxDisplay.okrx" :inputClass="isKeyResultVisible ? 'border-b rounded-b-none' : ''"
          :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="isXFactorsVisible" />
        <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="OkrxDisplay.okrx" />
      </div>
    </CheckBox>

    <XFactorsVue ref="xFactorsVue" v-if="isXFactorsVisible && !hideXfactors" :xFactors="xFactors"
      :okrxableId="OkrxDisplay.okrx.okrxable_id" :okrxableType="OkrxDisplay.okrx.okrxable_type" :parentId="OkrxDisplay.okrx.okrx_id" :readOnly="readOnly"
      :form="form" @update-form-okrx-ids="updateFormOkrxIds" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, watchEffect } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// common components
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import XFactorsVue from './components/XFactors/index.vue'

const props = defineProps({
  OkrxDisplay: {
    type: Object,
    required: true
  },
  hideXfactors: {
    type: Boolean
  },
  stateFilter: {
    type: Function,
  },
  isIncludeRetired: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean
  },
  form: {
    type: Object,
    required: true
  }
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult: any = ref(null)
const xFactorsVue: any = ref(null)

const selectMainOkrxId = ref(false)
const selectedOkrxIds = ref<number[]>([])

const updateFormOkrxIds = (updatedCheckboxModels: number[]) => {
  props.form.okrx_ids = Array.from(new Set([...selectedOkrxIds.value, ...updatedCheckboxModels]))
};

// computed
const okrxId = computed(() => props.OkrxDisplay.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore()
    .entries.filter(
      (entry: any) => {
        let match = entry.type == 'xfactor' && entry.parent_id == okrxId.value

        if (props.stateFilter) {
          match = match && props.stateFilter(entry)
        }

        if (!props.isIncludeRetired) {
          match = match && entry.status !== Status.Retired
        }
        return match
      }

    )
    .sort((a: any, b: any) => a.order - b.order)
})

// methods
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value.focus()
  })
}

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
}

watch(
  () => props.OkrxDisplay.okrx.key_result_statement,
  () => {
    if (props.OkrxDisplay.okrx.key_result_statement) {
      isKeyResultVisible.value = true
    }
  },
  { immediate: true }
)

watch(
  () => xFactors.value,
  () => {
    if (xFactors.value.length > 0) {
      isXFactorsVisible.value = true
    }
  },
  {
    immediate: true
  }
)

watchEffect(() => {
  if (selectMainOkrxId.value) {
    selectedOkrxIds.value.push(props.OkrxDisplay.okrx.okrx_id)
    props.form.okrx_ids = Array.from(new Set([...selectedOkrxIds.value, ...props.form.okrx_ids,]))
  } else {
    selectedOkrxIds.value = selectedOkrxIds.value.filter(
      (i: any) => i != props.OkrxDisplay.okrx.okrx_id
    )
    props.form.okrx_ids = props.form.okrx_ids.filter(
      (i: any) => i != props.OkrxDisplay.okrx.okrx_id
    )
  }
})
</script>
