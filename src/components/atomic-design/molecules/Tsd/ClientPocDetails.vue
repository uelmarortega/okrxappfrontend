<template>
  <div>
    <div>
      {{ winWinClientPoc.first_name + ' ' + winWinClientPoc.last_name }}
    </div>
    <div class="text-sm text-gray-500">
      {{ winWinClientPoc.role }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// custom types
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';

defineProps({
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
    required: true
  }
})
</script>