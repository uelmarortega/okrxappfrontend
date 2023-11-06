<template>
  <!-- calender filter -->
  <ButtonGroup v-model="selectedDateFilter" :options="dateFilter" size="sm" class="mr-3" />
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch, onMounted } from 'vue'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

const dateFilter = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' }
]

const emit = defineEmits(['filterQuery'])

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const selectedDateFilter = ref()
const filterQuery: any = computed(() => {
  return selectedDateFilter.value
})

onMounted(() => {
  selectedDateFilter.value = props.view
})

watch(
  [selectedDateFilter],
  () => {
    emit('filterQuery', filterQuery)
  },
  { immediate: false }
)
</script>

<style scoped>
.append-inner-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 2px;
  width: 32px;
}
</style>
