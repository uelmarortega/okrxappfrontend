<template>
  <div>
    <div class="bg-blue-200/25 px-3 py-2 rounded border" v-if="okrx">
      <ObjectiveStatement ref="objectiveStatement"
        :okrx="okrx" :okrxDisplay="okrxDisplay"
        :inputClass="'border-b rounded-b-none'" />
      <KeyResult ref="keyResult" :okrx="okrx" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement.vue'
import KeyResult from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Okrxs/components/TopLevelOkrs/components/TopLevelOkr/components/KeyResult/index.vue'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import { okrxStore } from '@/stores/okrx/okrx'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// state
const objectiveStatement = ref<InstanceType <typeof ObjectiveStatement>>()

// computed
const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id == props.okrxDisplay.okrx_id))
</script>
