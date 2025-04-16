<template>
  <div>
    <div class="relative xfactor">
      <div class="absolute top-[50%] translate-y-[-50%] left-2">
        <XFactorIcon v-tippy="'XFactor'" />
      </div>
      <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

      <div class="options bg-white pl-2.5 absolute right-[10px] top-[50%] translate-y-[-50%] z-10 dark:bg-transparent">
        <div class="flex space-x-3">
          <Converter :okrx="okrx" v-if="showConvertButton" />
          <Comments :okrx="okrx" />
          <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
        </div>
      </div>
    </div>
    <CardDisplay v-if="okrx.status == 'active'" :okrx="okrx" @fullNameClicked="options?.editOkrx('status')" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import Comments from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Comments/index.vue'
import XFactorStatement from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/XFactorStatement.vue'
import Converter from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'

// relative components
import Options from './components/Options.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// state
const options = ref<InstanceType <typeof Options>>()

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 0

  if (showConvertButton.value) {
    padding += 30
  }
  if (showOptions.value) {
    padding += 30
  }

  return padding
})
</script>
