<template>
  <div class="relative rounded border p-2 pr-6 inline-block shadow-sm hover:shadow hover:bg-gray-100 dark:border-gray-600 dark:text-black-400 dark:hover:bg-black-600">
    {{ oneOnOne.name }}
    <div @click="$emit('remove', oneOnOne)" class="absolute top-[3px] right-[5px] text-danger cursor-pointer"
      v-tippy="'Remove'">
      <Fa :icon="['fal', 'close']" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// common components
defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>
