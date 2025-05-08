<template>
  <div class="flex items-center dark:text-white">
    <div class="pl-1">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <div v-html="statement" class="line-clamp-1 p-1">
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