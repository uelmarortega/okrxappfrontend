<template>
  <div :class="`${borderClass}`" class="w-[280px]" style="padding: 16px 18px">
    <div class="text-right">
      <div v-if="loading">
        <Spinner size="10" />
      </div>
      <h2 v-else class="mb-0" :style="{
        fontSize: '24px',
      }">
        <div class="flex items-center justify-content-end">
          <div v-if="statsType != 'missed'">
            <i class="fa-solid fa-caret-down mr-2" style="font-size: 15px; color: #ff4e66" v-if="percentage < 0 &&
              percentage &&
              activeView != 'all-time' &&
              activeView != 'custom'
              "></i>
            <i class="fa-solid fa-caret-up mr-2" style="font-size: 15px; color: #34d188" v-if="percentage > 0 &&
              percentage &&
              activeView != 'all-time' &&
              activeView != 'custom'
              "></i>
          </div>
          <div v-else>
            <i class="fa-solid fa-caret-up mr-2" style="font-size: 15px; color: #ff4e66" v-if="percentage > 0 &&
              percentage &&
              activeView != 'all-time' &&
              activeView != 'custom'
              "></i>
            <i class="fa-solid fa-caret-down mr-2" style="font-size: 15px; color: #34d188" v-if="percentage < 0 &&
              percentage &&
              activeView != 'all-time' &&
              activeView != 'custom'
              "></i>
          </div>
          <span style="font-size: 13px" class="mr-2" v-if="percentage && activeView != 'all-time' && activeView != 'custom'
            ">
            {{ statsType == "missed" && percentage < 0 ? "-" : "" }} {{ formatPercentage }}</span>
              <span :class="`text-${valueClass}`" class="font-medium">{{
                value
              }}</span>
        </div>
      </h2>
      <p class="mb-0" :style="{
            fontSize: '13px',
          }">
        <slot name="label">
          {{ label }}
        </slot>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
import { Spinner } from 'flowbite-vue'

// common components

// relative components


const props = defineProps({
  value: {
    type: [String, Number],
    default: 0,
  },
  valueClass: {
    type: String,
    default: "primary",
  },
  label: {
    type: [String],
    default: "Label Goes Here",
  },
  borderClass: {
    type: String,
    default: "border-card",
  },
  loading: {
    type: Boolean,
  },
  percentage: {
    type: Number,
  },
  statsType: {
    type: String,
    default: false,
  },
  activeView: {
    type: String,
    default: 'all-time'
  }
})

const formatPercentage = computed(() => {
  // @ts-ignore
  let sign = props.percentage < 0 ? "-" : ""; // determine sign
  // @ts-ignore
  let absNum = Math.abs(props.percentage); // get absolute value
  let fixedNum = absNum.toFixed(0); // set to two decimal places
  return fixedNum.toString() + "%";
})
</script>

<style lang="scss" scoped>
.border-card {
  border-right: 2px solid #d8dbe2;
}

.font-weight-medium {
  font-size: 32px;
}

.card.active {
  border-color: #0fbcf9;
}
</style>
