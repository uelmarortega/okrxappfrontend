<template>
  <div class="flex mt-6 p-4 bg-gray-100/90 rounded border border-gray-300 items-center dark:bg-black-800 dark:border-gray-600">
    <div class="grow">
      <div class="text-lg dark:text-white">Retired Scoreboard</div>
      <p class="text-gray-500 text-base dark:text-black-400">Retired Date: {{ format(parseISO(okrx.retired_at), 'PPpp') }}</p>
    </div>
    <div>
      <Button outlined @click="restore" size="sm" variant="warning">Restore Scoreboard</Button>
    </div>
    <RestoreOkrxModal @restored="$emit('restored')" :okrx="okrx" ref="restoreOkrxModal" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'
import { format, parseISO } from 'date-fns';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import RestoreOkrxModal from '@/components/atomic-design/molecules/Okrx/RestoreOkrxModal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

defineEmits(['restored'])

const restoreOkrxModal = ref<typeof RestoreOkrxModal>()

function restore() {
  restoreOkrxModal.value?.show()
}
</script>