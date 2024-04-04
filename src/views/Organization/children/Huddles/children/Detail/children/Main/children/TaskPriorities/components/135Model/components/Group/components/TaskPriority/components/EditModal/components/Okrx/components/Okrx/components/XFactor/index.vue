<template>
  <div class="border border-gray-300 bg-white rounded">
    <div class="relative">
      <div class="absolute top-[50%] translate-y-[-50%] left-2">
        <XFactorIcon v-tippy="'XFactor'" />
      </div>
      <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

      <div class="options absolute right-[10px] top-2">
        <div class="flex space-x-3">
          <Comments :okrx="okrx"/>
          <Options ref="options" :okrx="okrx" :power-move-id="powerMoveId"/>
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
import Comments from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/TaskPriority/components/EditModal/components/Okrx/components/Okrx/components/ObjectiveStatement/components/Comments/index.vue'

// relative components
import Options from './components/Options.vue'
import XFactorStatement from './components/XFactorStatement.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  powerMoveId:{
    type: Number as PropType<number>,
    required: false
  }
})

// state
const options = ref<InstanceType <typeof Options>>()
// computed
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showOptions.value) {
    padding += 30
  }

  return padding
})
</script>