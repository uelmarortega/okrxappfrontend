<template>
  <div>
    <Radio v-model="form.okrx_id" name="okrx_id" :value="okrx.okrx_id">
      <div class="bg-white rounded border border-gray-300 w-full">
        <ObjectiveStatement @restored="$emit('restored')"
          :okrx="okrx" inputClass="border-b rounded-b-none" />
        <KeyResult ref="keyResult" :okrx="okrx" />
      </div>
    </Radio>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'

defineProps({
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
  }
})

// state
const keyResult: any = ref(null)
</script>
