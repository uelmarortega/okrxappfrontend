<template>
  <Popper :popper-props="{ class: 'bg-white shadow rounded' }" :trigger="trigger" :teleport-props="{ to: 'body' }"
    :transition-props="{ name: 'fade' }">
    <template #reference>
      <slot name="trigger" />
    </template>
    <slot />
    <div id="arrow" data-popper-arrow></div>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from "vue";
import { Popper, type Trigger } from "vue-use-popperjs";

defineProps({
  trigger: {
    type: String as PropType<"click-to-open" | "hover" | "focus" | "click-to-toggle" | undefined>,
    default: 'hover'
  },
})
</script>