<template>
  <div class="dark:bg-black-700">
    <!-- default component selector -->
    <Radio v-model="form.okrx_id" name="okrx_id" :value="okrx.okrx_id" v-if="!checkboxType">
      <div class="bg-white rounded border border-gray-300 w-full dark:bg-black-600 dark:border-gray-600">
        <ObjectiveStatement @restored="$emit('restored')" :okrx="okrx" inputClass="border-b rounded-b-none dark:border-b-gray-600" />
        <KeyResult ref="keyResult" :okrx="okrx" />
      </div>
    </Radio>

    <!-- multiple component selector in checkbox mode -->
    <CheckBox :modelValue="getCheckboxModel(okrx.okrx_id)"
      @update:model-value="updateCheckboxModel(okrx.okrx_id, $event)" v-else>
      <div class="bg-white rounded border border-gray-300 w-full dark:border-gray-600">
        <ObjectiveStatement @restored="$emit('restored')" :okrx="okrx" inputClass="border-b rounded-b-none dark:border-b-gray-600" />
        <KeyResult ref="keyResult" :okrx="okrx" />
      </div>
    </CheckBox>

    <div class="pl-7 pt-3 pb-3 xfactors" :class="{ 'xfactorConnectorOverflow': checkboxType }">
      <XFactor class="mb-3" v-for="x_factor in xFactors" :key="x_factor.okrx_id" :okrx="x_factor" :form="form"
        :getCheckboxModel="getCheckboxModel" :updateCheckboxModel="updateCheckboxModel" :checkbox-type="checkboxType" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// enums
import OkrxType from '@/enum/modules/okrx/OkrxType'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import XFactor from './components/XFactor/index.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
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
  },
  showXFactors: {
    type: Boolean,
  },
  checkboxType: {
    type: Boolean,
  }
})

const emits = defineEmits(['updateFormOkrxIds', 'restored'])

const getCheckboxModel = (itemId: number) => {
  if (!props.checkboxType) return false; // Prevent execution if checkboxType is false
  return props.form.okrx_ids.includes(itemId);
};
const updateCheckboxModel = (itemId: number, isChecked: boolean) => {
  if (!props.checkboxType) return; // Prevent execution if checkboxType is false
  if (isChecked) {
    props.form.okrx_ids.push(itemId);
  } else {
    const selectedOkrxIds = props.form.okrx_ids.filter((id: number) => id !== itemId);
    emits("updateFormOkrxIds", selectedOkrxIds);
  }
};

// computed
const xFactors = computed(() => okrxStore().entries.filter(i => i.parent_id === props.okrx.okrx_id && i.type === OkrxType.Xfactor).sort((a, b) => a.order - b.order))

// state
const keyResult: any = ref(null)
</script>
<style scoped lang="scss">
.xfactors {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 35px;
    top: 0px;
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    height: calc(100% - 30px);
    height: calc(100% - 100px);
    width: 1px;
  }

  .dark &::before {
    background: #787E95;
  }
}

.xfactorConnectorOverflow {
  &::before {
    z-index: 1;
    height: calc(100% - 83px);
  }
}
</style>