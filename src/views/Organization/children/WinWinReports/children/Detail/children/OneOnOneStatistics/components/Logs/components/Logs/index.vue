<template>
  <div class="bg-white rounded shadow-xs border dark:bg-black-700 dark:border-gray-600">
    <div class="border-b flex py-2 px-3 dark:border-b-gray-600 dark:text-white">
      Meeting Logs
    </div>
    <div class="py-3 ml-3">
      <div class="flex mb-3">
        <div @click="view = 'history'" :class="view == 'history' ? 'active dark:!border-b-white dark:text-white' : ''" class="point-this mr-3 px-2 py-1 dark:text-gray-400">
          History
        </div>
        <div @click="view = 'activity'" :class="view == 'activity' ? 'active dark:!border-b-white dark:text-white' : ''" class="point-this px-2 py-1 dark:text-gray-400">
          Activity
        </div>
      </div>

      <History v-if="view == 'history'" :oneOnOne="oneOnOne" />
      <Activities v-if="view == 'activity'" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// relative components
import History from './components/History/index.vue'
import Activities from './components/Activities/index.vue'

defineProps({
  oneOnOne: {
    type: Object,
    required: true
  },
})

const view = ref('history')
</script>

<style lang="scss" scoped>
.point-this {
  border-bottom: 2px solid transparent;

  &:hover {
    border-color: #4D11F6;
  }
  
  &.active {
    border-bottom: 2px solid #4D11F6;
  }
}

.dark .point-this { 
    &:hover {
    border-color: #ffffff;
  }
}
</style>