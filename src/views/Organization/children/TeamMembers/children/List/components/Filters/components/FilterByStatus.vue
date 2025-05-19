<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[200px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:focus:ring-0" color="light" size="xs">
          <span class="text-[12px]">Filter by Status</span><span v-if="selectedStatus"
            class="text-[12px] capitalize font-medium" :class="coloredStatus"><span class="text-white">:</span> {{ selectedStatus }}
          </span>
        </Button>
      </template>

      <template #content>
        <div class="text-left px-4">
          <button class="block w-full text-left px-3 py-1 dark:text-white" @click="selectStatus('all')">None</button>
          <button class="block w-full text-left px-3 py-1" @click="selectStatus('active')">
            <span class="text-success">Active</span>
          </button>
          <button class="block w-full text-left px-3 py-1" @click="selectStatus('deactivated')">
            <span class="text-danger">Deactivated</span>
          </button>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// common components
import { ref, computed } from 'vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import { Button } from 'flowbite-vue'

const emits = defineEmits(['statusSelected'])
const selectedStatus = ref(null)

function selectStatus(status: any) {
  emits('statusSelected', status)
  selectedStatus.value = status
}

const coloredStatus = computed(() => {
  if (selectedStatus.value == 'active') {
    return 'text-success'
  } else if (selectedStatus.value == 'deactivated') {
    return 'text-danger'
  } else if (selectedStatus.value == 'all') {
    return 'text-primary dark:text-white'
  }

  return ''
})
</script>

<style lang="scss" scoped>
.item:hover {
  background: #f3f3f3;
}
</style>
