<template>
  <div>
    <!-- @vue-ignore -->
    <CheckBox :modelValue="getCheckboxModel(okrx.okrx_id)"
      @update:model-value="updateCheckboxModel(okrx.okrx_id, $event)">
      <div class=" bg-white border border-gray-300 rounded dark:bg-black-600 dark:border-gray-600">

        <ObjectiveStatement ref="objectiveStatement" @showKeyResult="focusOnKeyResult" @showXFactor="showXFactors"
          :okrx="okrx" :okrxDisplay="okrxDisplay"
          :inputClass="isKeyResultVisible || okrx.status === Status.Active ? 'border-b rounded-b-none' : ''"
          :isKeyResultVisible="isKeyResultVisible || okrx.status === Status.Active"
          :isXFactorsVisible="isXFactorsVisible" />
        <KeyResult ref="keyResult" v-if="isKeyResultVisible || okrx.status === Status.Active" :okrx="okrx"
          @editScoreboard="objectiveStatement?.edit('status')" />

      </div>
    </CheckBox>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, type PropType } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ObjectiveStatement from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/components/OkrxDisplay/components/Okr/components/ObjectiveStatement/index.vue'
import KeyResult from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/components/OkrxDisplay/components/Okr/components/KeyResult/index.vue'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import Status from '@/enum/modules/okrx/Status'

//common components
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult = ref<InstanceType<typeof KeyResult>>()
const xFactorsVue: any = ref(null)
const objectiveStatement = ref<InstanceType<typeof ObjectiveStatement>>()
// const selectMainOkrxId = ref(false)

//emits
const emit = defineEmits(['updateOkrxIds'])
// computed
const okrxId = computed(() => props.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore()
    .entries.filter((entry: any) => entry.type == 'xfactor' && entry.parent_id == okrxId.value)
    .sort((a: any, b: any) => a.order - b.order)
})


const getCheckboxModel = (itemId: number) => props.form.okrx_ids.includes(itemId);

const updateCheckboxModel = (itemId: number, isChecked: boolean) => {
  if (isChecked) {
    props.form.okrx_ids.push(itemId)
  } else {
    let selectedOkrxIds
    selectedOkrxIds = props.form.okrx_ids.filter((id: any) => id !== itemId)
    emit('updateOkrxIds', selectedOkrxIds)
  }
};

// methods
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value?.focus()
  })
}

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
}

// function updateOkrxId() {
//   emit('updateOkrxIds', {
//     okrxId: okrxId.value,
//     isChecked: !selectMainOkrxId.value
//   })
// }

watch(
  () => props.okrx.key_result_statement,
  () => {
    if (props.okrx.key_result_statement) {
      isKeyResultVisible.value = true
    }
  },
  { immediate: true }
)

watch(
  () => xFactors,
  () => {
    if (xFactors.value.length > 0) {
      isXFactorsVisible.value = true
    }
  },
  {
    immediate: true
  }
)

</script>
