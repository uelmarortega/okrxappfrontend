<template>
  <div class="filter-chart flex">
    <div class="mr-auto flex items-center">
      <h6 class="mb-0 text-gray-800 mr-4 font-medium dark:text-white">Session Insights</h6>
      <div v-for="(dataset, index) in datasets" :key="index" class="mr-6">
        <div class="flex items-center">
          <!-- @vue-ignore -->
          <input class="border border-gray-400 rounded-sm mr-1 dark:border-gray-600 dark:bg-black-600" type="checkbox" v-model="dataset.checked"
            :id="'checkbox-' + index" :name="'checkbox-' + index" @change="toggleDatasetVisibility(index)" />
          <!-- @vue-ignore -->
          <span class="text-[12px] font-medium dark:text-white" v-text="dataset.label"></span>
          <!-- @vue-ignore -->
          <Fa :icon="['fas', 'square']" :class="`ml-1 text-[10px] color-${dataset.label}`" />
        </div>
      </div>
    </div>

    <div class="flex items-center">
      <button class="text-gray-600 ml-2 mr-4" :class="chartType == 'bar' ? 'text-primary dark:text-white' : 'text-gray-600 dark:text-black-400'"
        @click.prevent="toggleChartType('bar')">
        <Fa :icon="['fas', 'chart-simple']" />
      </button>
      <button class="text-gray-600" :class="chartType == 'line' ? 'text-primary dark:text-white' : ''"
        @click.prevent="toggleChartType('line')">
        <Fa :icon="['fas', 'arrow-trend-up']" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm depedencies
import { ref } from 'vue'

defineProps({
  datasets: {
    type: Array,
    required: true
  },
})

const emits = defineEmits(['toggleChartView', 'toggleDatasetVisibility'])
const chartType = ref('bar')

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
  color: #4D11F6;
}

.color-Inprogress {
  color: #ff8a3c;
}

.color-Missed {
  color: #ff4e66;
}

.color-On-Schedule {
  color: #34d188;
}
</style>
