<template>
  <div class="h-full">
    <div class="p-3 page-report">
      <div class="flex items-center mb-4 relative z-2">
        <h5 class="page-title mr-3 flex mt-1">
          Huddles Overview
        </h5>
      </div>
      <div class="relative z-2">
        <Filters :query="query" />
      </div>

      <div>
        table here
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Filters from './components/Filters/index.vue'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const query = ref({
  search: null
})
</script>
