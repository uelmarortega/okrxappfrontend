<template>
  <div class="flex items-center dark:text-white">
    <div class="pl-1">
      <XFactorIcon v-tippy="'XFactor'" />
    </div>
    <div v-html="statement" class="line-clamp-1 p-1">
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