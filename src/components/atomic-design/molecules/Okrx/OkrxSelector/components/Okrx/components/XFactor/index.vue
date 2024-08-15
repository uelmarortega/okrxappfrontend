<template>
  <Radio class="relative" v-model="form.okrx_id" name="okrx_id" :value="okrx.okrx_id">
    <div class="border border-gray-300 bg-white rounded w-full">
      <div class="relative xfactor">
        <div class="absolute top-[50%] translate-y-[-50%] left-2">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <XFactorStatement :okrx="okrx" />
      </div>
      <CardDisplay class="grow" :okrx="okrx" />
    </div>
  </Radio>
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

defineProps({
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
})
</script>