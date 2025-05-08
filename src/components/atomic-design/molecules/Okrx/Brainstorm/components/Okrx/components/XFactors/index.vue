<template>
  <div class="pl-7 pt-3 pb-3 xfactors" :class="{ 'readonly': readOnly }" :style="{ opacity: isSorting ? '0.6' : '1' }">
    <Draggable
      class="relative"
      :list="xFactors"
      @sorted="handleSorted"
      :group="sortGroup"
      handleButtonTop="5px"
      identifier-field="okrx_id"
    >
      <template v-slot:body="{ item }">
        <div class="absolute -left-5 top-2 z-10" v-if="displayable && !readOnly">
          <ObjectiveDisplayCheckbox :okrx="item"/>
        </div>
        <xFactorVue :okrx="item" @handleShowComments="$emit('showComments', item.okrx_id)" :isXFactorAiInsightsDisplayed="isXFactorAiInsightsDisplayed"  />
      </template>
    </Draggable>
    <Create
      v-if="!readOnly"
      ref="createVue"
      :parent-id="parentId"
      :okrxable-id="okrxableId"
      :okrxable-type="okrxableType"
      :order="(xFactors[xFactors.length - 1]?.order || 0) + 1"
    />

    <!-- overlay when sorting is in-progress -->
    <div v-if="isSorting" class="absolute w-full h-full top-0 left-0 z-10 cursor-wait"></div>
  </div>
</template>
<script setup lang="ts">
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// composables
import useOkrxSort from '@/composables/utils/Okrx/useOkrxSort'

// relative components
import Create from './components/Create.vue'
import xFactorVue from './components/XFactor/index.vue'
import { ref, type PropType, computed } from 'vue'
import type { Okrx } from '@/types/Okrx/Okrx'
import ObjectiveDisplayCheckbox from '../ObjectiveStatement/components/ObjectiveDisplayCheckbox.vue'

const props = defineProps({
  parentId: {
    type: Number,
    required: true
  },
  okrxableId: {
    type: Number,
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  xFactors: {
    type: Array as PropType<Okrx[]>,
    required: true
  },
  readOnly: {
    type: Boolean
  },
  displayable: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user' | 'parked-okrx'>,
    default: 'okrx'
  },
  isXFactorAiInsightsDisplayed: {
    type: Boolean,
  },
})

// state
const createVue: any = ref(null)
const isSorting = ref(false)

// computed
const sortGroup = computed(() => {
  switch(props.mode) {
    case 'okrx':
      return 'xfactors'
    case 'parked-okrx':
      return 'parked-okrx'
    case 'okrx-display-team':
      return { name: 'okrx-display-team', pull: 'clone', put: false }
    case 'okrx-display-user':
      return { name: 'okrx-display-user', pull: 'clone', put: false }
    default:
      return
  }
})

// function
async function handleSorted(data: Array<any>) {
  isSorting.value = true
  await useOkrxSort().sort(data, props.okrxableId, props.okrxableType, props.parentId)
  isSorting.value = false
}

function create() {
  createVue.value.focus()
}

defineExpose({
  create
})
</script>
<style scoped lang="scss">
.xfactors {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 0px;
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    height: calc(100% - 30px);
    width: 1px;
  }

  .dark &::before {
    width: 2px;
    background: #535A78;
  }

  &.readonly {
    &::before {
      height: calc(100% - 143px);
    }
  }
}
</style>
