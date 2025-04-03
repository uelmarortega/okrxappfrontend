<template>
  <div class="flex mt-6 p-4 bg-gray-200 rounded border border-gray-300 items-center dark:bg-black-800 dark:border-gray-600">
    <div class="grow">
      <div class="text-lg dark:text-white">Scoreboard Retirement</div>
      <div class="dark:text-black-400">Your scoreboard will be transferred to the list of retired scoreboards.</div>
    </div>
    <div>
      <Button outlined @click="retire" size="sm" variant="danger">Retire Scoreboard</Button>
    </div>
    <RetireOkrxModal :okrx="okrx" ref="retireOkrxModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import RetireOkrxModal from '@/components/atomic-design/molecules/Okrx/RetireOkrxModal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const retireOkrxModal = ref<typeof RetireOkrxModal>()

// methods
function retire() {
  retireOkrxModal.value?.show()
}
</script>
