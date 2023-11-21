<template>
  <div>
    <JoinBtn :sessionableId="oneOnOne.one_on_one_id" :sessionableType="Model.OneOnOne" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>
