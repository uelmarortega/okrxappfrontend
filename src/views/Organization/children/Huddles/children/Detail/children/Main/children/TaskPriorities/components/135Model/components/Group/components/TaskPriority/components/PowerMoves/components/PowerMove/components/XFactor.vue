<template>
  <div class="flex items-center">
    <div class="pl-1">
      <XFactorIcon v-tippy="'XFactor'" />
    </div>
    <div class="truncate p-1">
      {{ statement }}
    </div>
  </div>
</template>


<script setup lang="ts">
// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'


defineProps({
  statement: {
    type: String,
    required: true
  }
})

</script>