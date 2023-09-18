<template>
  <div :class="parseStatus(status)" class="__report-status">
    {{ status }}
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  status: {
    type: String,
    required: true
  }
})

function parseStatus(status) {
  switch(status) {
    case "completed":
          return "__completed";
        case "on-schedule":
          return "__on-schedule";
        case "draft":
          return "__draft";
  }
}
</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__completed {
    color: #1560F6;
    border: 1px solid #1560F6;
    background-color: #1560f633;
  }
  &.__on-schedule {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }
  &.__draft {
    color: #FFA953;
    border: 1px solid #FFA953;
    background-color: #ffa95333;
  }
}
</style>

