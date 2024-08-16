<template>
  <div>
    <Radio v-model="form.okrx_id" name="okrx_id" :value="okrx.okrx_id">
      <div class="bg-white rounded border border-gray-300 w-full">
        <ObjectiveStatement @restored="$emit('restored')"
          :okrx="okrx" inputClass="border-b rounded-b-none" />
        <KeyResult ref="keyResult" :okrx="okrx" />
      </div>
    </Radio>
    <div class="pl-7 pt-3 pb-3 xfactors" >
      <XFactor class="mb-3" v-for="x_factor in xFactors" :key="x_factor.okrx_id" :okrx="x_factor" :form="form" />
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
})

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
}
</style>