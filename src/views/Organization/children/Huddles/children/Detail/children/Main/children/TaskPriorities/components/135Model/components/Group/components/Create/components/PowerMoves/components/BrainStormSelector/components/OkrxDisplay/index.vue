<template>
  <div v-if="okrx">
    <Okr v-if="okrx.type == 'okr'" :okrxDisplay="okrxDisplay" :okrx="okrx" :form="form"
      @updateOkrxIds="handleUpdateOkrx" />
    <XFactor v-else-if="okrx.type == 'xfactor'" :okrxDisplay="okrxDisplay" :okrx="okrx" class="w-full" :form="form"
      @update-form-okrx-ids="handleUpdateOkrx" />

    <div v-if="children.length > 0" class="relative ">
      <div class="absolute left-[30px] top-[-10px] z-10">
        <ExpandBtn :okrx-display="okrxDisplay" />
      </div>
      <div class="pt-3 children " v-show="okrxDisplay.is_children_visible">
        <Draggable class="relative" :list="children" @sorted="handleSorted" :group="'xfactors'" handleButtonTop="5px"
          identifier-field="okrx_id" hideHandle>
          <template v-slot:body="{ item, index }">
            <index class="child bg-white border-r border-gray-300 rounded dark:bg-black-700 dark:border-r-gray-600" :okrxDisplay="item"
              :class="index + 1 == children.length ? 'last-child' : ''" :form="form" />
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
import ExpandBtn from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/components/OkrxDisplay/components/ExpandBtn.vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  },
  form: {
    type: Object,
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

function handleUpdateOkrx(updatedCheckboxModels: number[]) {
  props.form.okrx_ids = updatedCheckboxModels
};

// function updateOkrxMain(data: any) {
//   if (data.isChecked) {
//     props.form.okrx_ids.push(data.okrxId)
//   } else {
//     let selectedOkrxs = props.form.okrx_ids.filter((okrxId: number) => okrxId !== data.okrxId)
//     props.form.okrx_ids = selectedOkrxs
//   }
// }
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
    left: 38px;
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
      left: 38px;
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
      left: 38px;
      top: 20px;
    }

    .dark &::after {
      background: #787E95;
    }

    &.last-child {
      &::before {
        height: 20px;
      }

      .dark &::before {
        background: #787E95;
      }
    }
  }
}
</style>
