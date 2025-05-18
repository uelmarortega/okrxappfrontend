<template>
  <div v-if="okrx" class="bg-white border border-gray-300 rounded dark:border-gray-600">
    <Okr v-if="okrx.type == 'okr'" :okrxDisplay="okrxDisplay" :okrx="okrx" />
    <XFactor v-else-if="okrx.type == 'xfactor'" :okrxDisplay="okrxDisplay" :okrx="okrx" />

    <div v-if="children.length > 0" class="relative">
      <div class="absolute left-[5px] top-[-10px] z-10">
        <ExpandBtn :okrx-display="okrxDisplay" />
      </div>
      <div class="border-t dark:border-t-gray-600 pl-7 pr-3 pt-3 pb-2 children dark:bg-black-600" v-show="okrxDisplay.is_children_visible">
        <Draggable
          class="relative"
          :list="children"
          @sorted="handleSorted"
          :group="'xfactors'"
          handleButtonTop="5px"
          identifier-field="okrx_id"
        >
          <template v-slot:body="{ item, index }">
            <index
              class="child"
              :okrxDisplay="item"
              :class="index + 1 == children.length ? 'last-child' : ''"
            />
          </template>
        </Draggable>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import Okr from './components/Okr/index.vue'
import XFactor from './components/XFactor/index.vue'
import ExpandBtn from './components/ExpandBtn.vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// computed
const okrx = computed(() => props.okrxDisplay.okrx)
const children = computed(() => props.okrxDisplay.children || [])

// methods
function handleSorted(data: OkrxDisplay[]) {
  useOkrxDisplaySort().sort(data, props.okrxDisplay.okrx_displayable_id, props.okrxDisplay.okrx_displayable_type, props.okrxDisplay.type, props.okrxDisplay.owner_id)
}
</script>
<style scoped lang="scss">
.children {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    height: 15px;
    width: 1px;
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    left: 14px;
    top: 0px;
  }

  .dark &::before {
    background: #787E95;
  }
  
  .child {
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      height: calc(100% + 15px);
      width: 1px;
      --tw-border-opacity: 1;
      background: rgb(216 219 226 / var(--tw-border-opacity));
      left: -15px;
      top: 0px;
    }
    
    .dark &::before {
      background: #787E95;
    }
    
    &::after {
      content: '';
      position: absolute;
      height: 1px;
      width: 15px;
      --tw-border-opacity: 1;
      background: rgb(216 219 226 / var(--tw-border-opacity));
      left: -15px;
      top: 20px;
    }
    
    .dark &::after {
      background: #787E95;
    }

    &.last-child {
      &::before {
        height: 20px;
      }
    }
  }
}
</style>
