<template>
  <div>
    <JoinBtn :sessionableId="huddle.huddle_id" :sessionableType="Model.Huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})
</script>