<template>
  <div class="bg-blue-200/25 rounded border border-gray-300 dark:border-gray-600" v-if="okrx">
    <ObjectiveStatement ref="objectiveStatement" :okrx="okrx" :okrxDisplay="okrxDisplay"
      :inputClass="'border-b rounded-b-none'" :showOptions="showOptions" />
    <KeyResult ref="keyResult" :okrx="okrx" />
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
  },
  showOptions: {
    type: Boolean,
    default: false
  }
})

// state
const objectiveStatement = ref<InstanceType<typeof ObjectiveStatement>>()

// computed
const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id == props.okrxDisplay.okrx_id))
</script>
