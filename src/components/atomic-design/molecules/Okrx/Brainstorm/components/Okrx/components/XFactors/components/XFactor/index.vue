<template>
  <div data-okrx-xfactor-card>
    <div class="border border-gray-300 bg-white dark:bg-black-600 dark:border-gray-600 rounded w-full">
      <div class="relative xfactor" :class="{ 'xfactorConnectorOverflow': isMultipleScoreboardDashboard }">
        <div class="absolute top-[50%] translate-y-[-50%] left-2">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

        <div class="options absolute right-[10px] top-2" v-show="!readOnly">
          <div class="flex space-x-3">
            <Converter :okrx="okrx" v-if="showConvertButton" />
            <Comments :okrx="okrx" @showComments="$emit('handleShowComments')" />
            <Options ref="options" @restored="$emit('restored')" :okrx="okrx" />
          </div>
        </div>
        <!-- this custom menu is available only if props customAction is set -->
        <div v-show="customAction" class="options absolute right-[10px] top-2">
          <slot name="appendOption" />
        </div>
      </div>
      <CardDisplay v-if="okrx.status != Status.Draft" :okrx="okrx" @fullNameClicked="options?.editOkrx('status')" />
    </div>
    <AiInsight v-if="isXFactorAiInsightsDisplayed" :okrx="okrx" />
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
import Converter from './components/Converter/index.vue'
import Comments from '../../../ObjectiveStatement/components/Comments/index.vue'
import XFactorStatement from './components/XFactorStatement.vue'
import AiInsight from './components/AiInsight.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  isXFactorAiInsightsDisplayed: {
    type: Boolean
  },
  readOnly: {
    type: Boolean
  },
  customAction: {
    type: Boolean
  },
  isMultipleScoreboardDashboard: {
    type: Boolean
  },
})

// state
const options = ref<InstanceType<typeof Options>>()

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
<style scoped lang="scss">
.xfactor {
  &::before {
    content: '';
    position: absolute;
    left: -14px;
    top: 50%;
    transform: translateY(-50%);
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    height: 1px;
    width: 14px;
  }

  .dark &::before {
    background: #535A78;
  }
}

.xfactorConnectorOverflow {
  &::before {
    display: none !important;
  }
}
</style>
