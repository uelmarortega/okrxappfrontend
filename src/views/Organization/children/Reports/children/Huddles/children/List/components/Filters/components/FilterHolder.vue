<template>
  <div>
    <p class="mb-1">By {{ filterHeader }}</p>
    <Dropdown dontCloseOnContentClick align="right" width="[230px]">
      <template #trigger>
        <button type="button"
          class="w-[230px] px-2 py-[0.5rem] text-[.7rem] text-gray-800 border border-gray-200 bg-white rounded-md">
          <div class="flex justify-between">
            <div>{{ filterDefault }}</div>
            <div class="ml-[10px]">
              <Fa :icon="['fal', 'chevron-down']" />
            </div>
          </div>
        </button>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const props = defineProps({
  filterHeader: {
    type: String,
    default: 'By Filters'
  },
  filterDefault: {
    type: String,
    default: 'Default'
  },
  filterCode: {
    type: String,
    default: null,
  }
})
</script>
