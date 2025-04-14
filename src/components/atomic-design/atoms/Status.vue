<template>
  <div :class="parseStatus(status)" class="__report-status">
    {{ status }}
  </div>
</template>

<script setup lang="ts">
defineProps({
  status: {
    type: String,
    required: true
  }
})

function parseStatus(status: any) {
  switch (status) {
    case 'completed':
      return '__completed'
    case 'on-schedule':
      return '__on-schedule'
    case 'draft':
      return '__draft'
    case 'active':
      return '__active'
    case 'deactivated':
      return '__deactivated'
    case 'pending':
      return '__pending'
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
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }

  &.__on-schedule {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__draft {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }

  &.__active {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__deactivated {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }

  &.__pending {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa9535f;
  }

  .dark &.__pending {
    color: #9ca3af;
    border: 1px solid #4b5563;
    background-color: #1f2937;
  }
}
</style>
