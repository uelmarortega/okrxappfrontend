<template>
  <div :class="`${borderClass} dark:!border-r-gray-600`" class="w-[320px]" style="padding: 16px 18px">
    <div class="!text-right">
      <div v-if="loading" class="flex justify-end mb-[0.4rem]">
        <Spinner color="purple" size="10" />
      </div>
      <h2 v-else class="mb-0">
        <div class="flex items-center justify-end">
          <div v-if="statsType != 'missed'">
            <!-- @vue-ignore -->
            <Fa :icon="['fas', 'caret-down']" class="mr-2 text-[15px] text-danger" v-if="percentage < 0 &&
    percentage &&
    activeView != 'all-time' &&
    activeView != 'custom'
    " />
            <!-- @vue-ignore -->
            <Fa :icon="['fas', 'caret-up']" class="mr-2 text-[15px] text-success" v-if="percentage > 0 &&
    percentage &&
    activeView != 'all-time' &&
    activeView != 'custom'
    " />
          </div>
          <div v-else>
            <!-- @vue-ignore -->
            <Fa :icon="['fas', 'caret-up']" class="mr-2 text-[15px] text-danger" v-if="percentage > 0 &&
    percentage &&
    activeView != 'all-time' &&
    activeView != 'custom'
    " />
            <!-- @vue-ignore -->
            <Fa :icon="['fas', 'caret-down']" class="mr-2 text-[15px] text-success" v-if="percentage < 0 &&
    percentage &&
    activeView != 'all-time' &&
    activeView != 'custom'
    " />
          </div>
          <!-- @vue-ignore -->
          <span style="font-size: 13px" class="mr-2 dark:text-white" v-if="percentage && activeView != 'all-time' && activeView != 'custom'
    ">
            {{ statsType == "missed" && percentage < 0 ? "-" : "" }} {{ formatPercentage }}</span>
              <span :class="`text-${valueClass}`" class="font-medium text-[32px] dark:text-white">{{
    value
  }}</span>
        </div>
      </h2>
      <p class="mb-0" :style="{
      fontSize: '13px',
    }">
        <slot></slot>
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
  },
  activeView: {
    type: String,
    default: 'all-time'
  }
})

const formatPercentage = computed(() => {
  // @ts-ignore
  // let sign = props.percentage < 0 ? "-" : ""; // determine sign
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
