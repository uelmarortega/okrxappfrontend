<template>
  <Popper ref="popper" @hide="handleHide" @show="isTeleportDisabled = false" :popper-props="{ class: 'bg-white shadow-lg rounded z-20' }" :trigger="trigger"
    :placement="placement"
    :teleport-props="{ to: 'body', disabled: isTeleportDisabled }" :transition-props="{ name: 'fade' }" :referenceProps="referenceProps">
    <template #reference>
      <slot name="trigger" />
    </template>
    <div @click="update">
      <slot v-if="!isTeleportDisabled" v-bind="{ close }" />
    </div>
    <div id="arrow" data-popper-arrow></div>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import type { Placement } from "@popperjs/core";
import { ref, type PropType } from "vue";
import { Popper } from "@/lib/vue-use-popperjs/index";

defineProps({
  trigger: {
    type: String as PropType<"click-to-open" | "hover" | "focus" | "click-to-toggle" | undefined>,
    default: 'hover'
  },
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  placement: {
    type: String as PropType<Placement>,
    default: 'bottom'
  },
})

// state
const popper = ref<InstanceType<typeof Popper>>()
const isTeleportDisabled = ref(true)

// methods
function close() {
  if (popper.value) {
    popper.value.visible = false
  }
}
function handleHide() {
  setTimeout(() => {
    if (!popper.value?.visible) {
      isTeleportDisabled.value = true
    }
  }, 500)
}
function update() {
  console.log(popper.value)
  popper.value?.instance?.update()
}

defineExpose({
  close,
  update
})
</script>