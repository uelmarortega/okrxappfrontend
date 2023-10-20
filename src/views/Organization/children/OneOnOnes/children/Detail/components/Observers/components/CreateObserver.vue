<template>
  <div>
    <button class="ml-3 px-3 text-primary" v-tippy="'Add Observer'">
      <Fa :icon="['fal', 'plus']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  oneOnOneUsers: {
    type: Object as PropType<OneOnOneUser[]>
  }
})

// 
</script>