<template>
  <!-- default component selector -->
  <Radio class="relative" v-model="form.okrx_id" name="okrx_id" :value="okrx.okrx_id" v-if="!checkboxType">
    <div class="border border-gray-300 bg-white dark:bg-black-800 dark:!border-gray-600 rounded w-full">
      <div class="relative xfactor">
        <div class="absolute top-[50%] translate-y-[-50%] left-2">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <XFactorStatement :okrx="okrx" />
      </div>
      <CardDisplay class="grow" :okrx="okrx" />
    </div>
  </Radio>

  <!-- multiple component selector in checkbox mode -->
  <CheckBox v-else :custom-class="'z-[2]'" :modelValue="props.getCheckboxModel(props.okrx.okrx_id)"
    @update:modelValue="props.updateCheckboxModel(props.okrx.okrx_id, $event)">
    <div class="border border-gray-300 bg-white rounded w-full mb-3 dark:bg-black-600 dark:border-gray-600">
      <div class="relative xfactor">
        <div class="absolute top-[50%] translate-y-[-50%] left-2">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <XFactorStatement :okrx="okrx" />
      </div>
      <CardDisplay class="grow" :okrx="okrx" />
    </div>
  </CheckBox>

</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import XFactorStatement from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/XFactorStatement.vue';
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  readOnly: {
    type: Boolean
  },
  form: {
    type: Object,
    required: true
  },
  checkboxType: {
    type: Boolean,
  },
  getCheckboxModel: {
    type: Function,
    required: true,
  },
  updateCheckboxModel: {
    type: Function,
    required: true,
  }
})
</script>