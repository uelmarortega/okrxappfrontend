<template>
  <div>
    <div class="flex mb-2">
      <div class="mb-3 dark:text-black-400">
        Retrospective Logs
      </div>
      <div class="ml-auto flex items-center whitespace-nowrap">
        <ButtonGroup v-model="selectedStatusFilter" :options="statusFilter" size="sm" class="w-[420px]" />
      </div>
    </div>

    <PerfectScrollbar class="panel">
      <div>
        <ListView :query="query" :oneOnOne="oneOnOne" :status="selectedStatusFilter" ref="list-view" />
      </div>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, type PropType, watch } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

//common components
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'


//relative components
import ListView from './components/ListView/index.vue'


defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  query: {
    type: Object,
    default: () => ({})
  },
})

const emits = defineEmits(['status'])
const statusFilter = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'In-Progress', value: 'in-progress' },
  { label: 'Completed', value: 'ended' },
  { label: 'Missed', value: 'missed' }
]
const selectedStatusFilter = ref('all')

watch(() => selectedStatusFilter.value, () => {
  // for overview stats
  emits('status', selectedStatusFilter.value)
}, { immediate: true })
</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  width: 100%;
  left: 0px;
  transition: 200ms ease all;
}
</style>