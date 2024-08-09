<template>
  <div>
    <Teramind :actionable-id="oneOnOne.one_on_one_id" :actionable-type="Model.OneOnOne" :actionable-data="oneOnOne" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Teramind from '@/components/atomic-design/organisms/Macros/Teramind/index.vue'
import Model from '@/enum/modules/Model';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})
</script>
