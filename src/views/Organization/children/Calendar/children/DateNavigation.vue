<template>
  <div class="date-navigation flex justify-center items-center border-b py-3 bg-white">
    <div>
      <button>
        <Fa :icon="['fal', 'chevron-left']" />
      </button>
    </div>
    <div class="px-3">current date {{ test }}</div>
    <button>
      <Fa :icon="['fal', 'chevron-right']" />
    </button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'

// store
import { fromDateFnsStore } from '@/stores/schedule/fromDateFns'

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const test = computed(() => {
  return fromDateFnsStore().currentDate
})
</script>
