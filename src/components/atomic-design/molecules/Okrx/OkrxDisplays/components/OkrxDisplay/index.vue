<template>
  <div v-if="okrx" class="bg-white border border-gray-300 rounded">
    <Okr v-if="okrx.type == 'okr'" :okrxDisplay="okrxDisplay" :okrx="okrx" />
    <XFactor v-else-if="okrx.type == 'xfactor'" :okrxDisplay="okrxDisplay" :okrx="okrx" />

    <div v-if="children.length > 0" class="relative">
      <div class="absolute left-[3px] top-[-15px] z-10">
        <ExpandBtn :okrx-display="okrxDisplay" />
      </div>
      <div class="border-t pl-7 pr-3 pt-3 children" v-show="okrxDisplay.is_children_visible">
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

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

// relative components
import Okr from './components/Okr/index.vue'
import XFactor from './components/XFactor/index.vue'
import ExpandBtn from './components/ExpandBtn.vue'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// computed
const okrx = computed(() => props.okrxDisplay.okrx)
const children = computed(() => props.okrxDisplay.children || [])

// functions
function handleSorted(data: OkrxDisplay[]) {
  okrxDisplayStore().sort({
    sort_data: data.map((i, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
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

    &::after {
      content: '';
      position: absolute;
      height: 1px;
      width: 16px;
      --tw-border-opacity: 1;
      background: rgb(216 219 226 / var(--tw-border-opacity));
      left: -15px;
      top: 20px;
    }

    &.last-child {
      &::before {
        height: 20px;
      }
    }
  }
}
</style>
