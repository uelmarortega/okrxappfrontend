<template>
  <div class="flex items-center">
    <div class="pl-1">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <div class="truncate p-1">
      {{ statement }}
    </div>
  </div>
</template>


<script setup lang="ts">
// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'

defineProps({
  statement: {
    type: String,
    required: true
  }
})

</script>