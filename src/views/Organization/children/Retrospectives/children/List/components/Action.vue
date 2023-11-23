<template>
  <div>
    <JoinBtn :sessionableId="retrospective.retrospective_id" :sessionableType="Model.Retrospective" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';

defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})
</script>
