<template>
  <div class="filter-chart flex">
    <div class="mr-auto flex items-center">
      <h6 class="mb-0 text-gray-800 mr-4 font-medium">Session Insights</h6>
      <div v-for="(dataset, index) in datasets" :key="index" class="mr-6">
        <div class="flex items-center">
          <!-- @vue-ignore -->
          <input class="border border-gray-400 rounded-sm mr-1" type="checkbox" v-model="dataset.checked"
            :id="'checkbox-' + index" :name="'checkbox-' + index" @change="toggleDatasetVisibility(index)" />
          <!-- @vue-ignore -->
          <span class="text-[12px] font-medium" v-text="dataset.label"></span>
          <!-- @vue-ignore -->
          <Fa :icon="['fas', 'square']" :class="`ml-1 text-[10px] color-${dataset.label}`" />
        </div>
      </div>
    </div>

    <div class="flex items-center text-sm">
      <DateNavigation :view="filterGraphView" :priority="filterPriority" class="mr-3"
        v-if="activeFilterPrioriy == filterPriority" />
      <ButtonGroup v-model="filterGraphView" :options="dateOptions" size="sm" class="mr-4" />
    </div>

    <div class="flex items-center">
      <button class="text-gray-600 ml-2 mr-4" :class="chartType == 'bar' ? 'text-primary' : 'text-gray-600'"
        @click.prevent="toggleChartType('bar')">
        <Fa :icon="['fas', 'chart-simple']" />
      </button>
      <button class="text-gray-600" :class="chartType == 'line' ? 'text-primary' : ''"
        @click.prevent="toggleChartType('line')">
        <Fa :icon="['fas', 'arrow-trend-up']" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm depedencies
import { ref, computed } from 'vue'

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import DateNavigation from '../../Filters/components/DateNavigation.vue'

defineProps({
  datasets: {
    type: Array,
    required: true
  },
})

const emits = defineEmits(['toggleChartView', 'toggleDatasetVisibility'])
const chartType = ref('bar')
const activeFilterPrioriy = computed(() => oneOnOneStore().filterPriority)

const filterGraphView = ref('')
const filterPriority = ref('sub')
const dateOptions = [
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
  { label: 'Quarterly', value: 'quarter' },
  { label: 'Yearly', value: 'year' },
]

function toggleChartType(index: any) {
  chartType.value = index
  emits("toggleChartView", index)
}

function toggleDatasetVisibility(index: any) {
  emits("toggleDatasetVisibility", index)
}

</script>

<style lang="scss" scoped>
.chart-btn {
  background: #fff;
  border: none;

  &:focus {
    box-shadow: none;
  }

  &:active {
    background: none !important;
    border: none !important;
  }
}

.text-gray {
  color: #9ca0b1;
}

.color-Conducted {
  color: #2d8fff;
}

.color-Inprogress {
  color: #ff8a3c;
}

.color-Missed {
  color: #ff4e66;
}
</style>
