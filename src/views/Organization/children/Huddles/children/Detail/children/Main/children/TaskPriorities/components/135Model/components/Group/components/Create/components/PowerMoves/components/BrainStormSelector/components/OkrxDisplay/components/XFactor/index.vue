<template>
  <CheckBox :modelValue="getCheckboxModel(okrx.okrx_id)"
    @update:model-value="updateCheckboxModel(okrx.okrx_id, $event)">
    <div class="w-full pl-7 dark:bg-black-700">

      <div class="relative xfactor bg-white border border-gray-300 rounded dark:bg-black-700 dark:border-gray-600">
        <div class="absolute top-[50%] translate-y-[-50%] left-2">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

        <div class="options pl-2.5 absolute right-[10px] top-[50%] translate-y-[-50%] z-10">
          <div class="flex space-x-3">
            <Converter :okrx="okrx" v-if="showConvertButton" />
            <Comments :okrx="okrx" />
            <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
          </div>
        </div>
      </div>
      <CardDisplay class="border-l border-b border-gray-300 dark:border-l-gray-600 dark:border-b-gray-600" v-if="okrx.status == 'active'" :okrx="okrx"
        @fullNameClicked="options?.editOkrx('status')" />

    </div>
  </CheckBox>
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
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
// relative components
import Options from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/components/OkrxDisplay/components/XFactor/components/Options.vue'
import Converter from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  },
  form: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['updateFormOkrxIds'])

// state
const options = ref<InstanceType<typeof Options>>()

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

const getCheckboxModel = (itemId: number) => props.form.okrx_ids.includes(itemId);

const updateCheckboxModel = (itemId: number, isChecked: boolean) => {
  if (isChecked) {
    props.form.okrx_ids.push(itemId)
  } else {
    let selectedOkrxIds
    selectedOkrxIds = props.form.okrx_ids.filter((id: any) => id !== itemId)
    emits('updateFormOkrxIds', selectedOkrxIds)
  }
};

</script>
