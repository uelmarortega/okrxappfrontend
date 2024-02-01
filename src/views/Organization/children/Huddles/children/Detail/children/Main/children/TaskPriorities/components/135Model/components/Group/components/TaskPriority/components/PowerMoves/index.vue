<template>
  <div v-if="powerMoves.length > 0" class="mt-2">
    <PowerMove class="mr-2 mb-2" v-for="power_move in powerMoves" :key="power_move.power_move_id"
      :powerMove="power_move" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch } from 'vue'

// store
import { powerMoveStore } from '@/stores/power_moves/power_move'

// relative components
import PowerMove from './components/PowerMove/index.vue'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  }
})

const powerMoves = computed(() =>
  powerMoveStore().entries.filter((i: any) => i.task_id === props.taskPriority.task_id)
)

function fetch() {
  const params: any = {
    task_id: props.taskPriority.task_id
  }
  powerMoveStore().get({ params })
}

watch(
  () => [props.taskPriority],
  () => {
    fetch()
  },
  { immediate: true }
)

</script>