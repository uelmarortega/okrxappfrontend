<template>
  <div>
    <Leaderboard :actionable-data="oneOnOne" :actionable-type="Model.OneOnOne" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import Model from '@/enum/modules/Model';

// relative components
import Leaderboard from '@/components/atomic-design/organisms/Macros/PowerHour/Leaderboard/index.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>