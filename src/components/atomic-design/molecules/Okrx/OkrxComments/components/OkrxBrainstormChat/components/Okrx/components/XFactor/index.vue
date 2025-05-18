<template>
  <div class="border border-gray-300 bg-white rounded dark:bg-black-700 dark:border-gray-600">
    <div class="relative">
      <div class="absolute top-[50%] translate-y-[-50%] left-2">
        <XFactorIcon v-tippy="'XFactor'" />
      </div>
      <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

      <div class="options absolute right-[10px] top-2">
        <div class="flex space-x-3">
          <Converter :okrx="okrx" v-if="showConvertButton" />
          <Options ref="options" :okrx="okrx"/>
        </div>
      </div>
    </div>
    <CardDisplay v-if="okrx.status !== Status.Draft" :okrx="okrx"  @fullNameClicked="options?.editOkrx('status')" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// enums
import Status from '@/enum/modules/okrx/Status'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'

// relative components
import Options from './components/Options.vue'
import Converter from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'
import XFactorStatement from './components/XFactorStatement.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const options = ref<InstanceType <typeof Options>>()
// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showConvertButton.value) {
    padding += 30
  }
  if (showOptions.value) {
    padding += 30
  }

  return padding
})
</script>