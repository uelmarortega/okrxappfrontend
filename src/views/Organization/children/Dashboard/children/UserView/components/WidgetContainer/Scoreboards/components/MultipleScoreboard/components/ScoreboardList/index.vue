<template>
  <div v-if="okrx" class="mb-2">
    <div class="flex justify-end">
      <div
        class="relative okrx-type-item bg-[#4d11f62e] text-primary text-xs font-semibold px-1 rounded dark:bg-black-800 dark:text-white">
        <OkrxLabel :okrx="okrx" />
      </div>
    </div>
    <OkrxVue v-if="okrx.type == OkrxType.Okr" :okrx="okrx" hideXfactors readOnly customAction>
      <template v-slot:appendOption>
        <div class="flex space-x-3">
          <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
        </div>
      </template>
    </OkrxVue>
    <XfactorVue v-else-if="okrx.type == OkrxType.Xfactor" :okrx="okrx" readOnly customAction
      isMultipleScoreboardDashboard>
      <template v-slot:appendOption>
        <div class="flex space-x-3">
          <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
        </div>
      </template>
    </XfactorVue>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// enums
import OkrxType from '@/enum/modules/okrx/OkrxType'

// common components
import OkrxVue from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/index.vue'
import XfactorVue from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/index.vue'
import Options from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Okrxs/components/TopLevelOkrs/components/TopLevelOkr/components/ObjectiveStatement/components/Options.vue'

// relative components
import OkrxLabel from './components/OkrxLabel.vue'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  },
})


// computed
const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id == props.okrxDisplay.okrx_id))
</script>
