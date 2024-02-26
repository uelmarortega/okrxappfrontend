<template>
  <div v-tippy="{ content: `${day.name}`, placement: 'top' }" class="day mr-1 inline-block rounded text-xs btn"
    :class="active ? activeClass : inActiveClass">
    {{ day.alias }}
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  },
  active: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean,
    default: false
  }
})

const activeClass = computed(() => {
  if (!props.readOnly) {
    if (props.day.alias == 'Sa' || props.day.alias == 'Su') {
      return 'btn-outline-danger'
    } else {
      return 'btn-outline-success'
    }
  } else {
    return 'read-only-active'
  }
})

const inActiveClass = computed(() => {
  if (!props.readOnly) {
    return 'btn-outline-secondary'
  } else {
    return 'read-only-inactive'
  }
})
</script>

<style lang="scss" scoped>
.day {
  padding: 2px;
  width: 22px;
  font-weight: bold;
  cursor: pointer;
  text-align: center;

  &.btn-outline-secondary {
    color: #b1b1b1;
    border-color: #c5c5c5;
  }

  &.read-only-active {
    color: #04e176;
    border: 1px solid #04e176;
  }

  &.read-only-inactive {
    color: #d9dde1;
    border: 1px solid #d9dde1;
  }
}
</style>
