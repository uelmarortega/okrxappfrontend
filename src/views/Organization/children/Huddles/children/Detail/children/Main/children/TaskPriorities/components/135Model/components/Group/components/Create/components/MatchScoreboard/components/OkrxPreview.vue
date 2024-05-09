<template>
  <div class="cursor-pointer border px-2 py-1 rounded flex items-center">
    <div class="pr-2">
      <ObjectiveIcon v-if="okrx.type == OkrxType.Okr" />
      <XFactorIcon v-else-if="okrx.type == OkrxType.Xfactor" />
    </div>
    <div v-tippy="{ content: fullNamePreview }" v-html="fullNamePreview" class="grow line-clamp-1"></div>
    <div v-if="removeable" @click="$emit('remove')" v-tippy="'Remove'" class="ml-2 text-danger">
      <Fa icon="fal fa-times" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';

// composables
import useLagFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview';
import useLeadFullNamePreview from '@/composables/utils/Okrx/Lead/useFullNamePreview';
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import OkrxType from '@/enum/modules/okrx/OkrxType';


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  removeable: {
    type: Boolean,
  },
})

const fullNamePreview = computed(() => {
  if (props.okrx.scoreboard_type == ScoreboardType.Lag) {
    return useLagFullNamePreview().getFullNamePreview(props.okrx)
  } else {
    return useLeadFullNamePreview().getFullNamePreview(props.okrx)
  }
})

</script>