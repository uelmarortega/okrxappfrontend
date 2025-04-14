<template>
  <Popper ref="popper" @hide="handleHide" @show="isTeleportDisabled = false"
    :popper-props="popperProps || { class: 'bg-white shadow-lg rounded z-[1001] border dark:bg-black-600 dark:border-gray-600' }" :trigger="trigger" :placement="placement"
    :teleport-props="{ to: 'body', disabled: isTeleportDisabled || disableTeleport }" :transition-props="{ name: 'fade' }"
    :referenceProps="referenceProps">
    <template #reference>
      <slot name="trigger" />
    </template>
    <div @click="update" v-if="!isTeleportDisabled">
      <slot v-bind="{ close }" />
    </div>
    <div id="arrow" data-popper-arrow v-if="!disableArrow"></div>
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
  popperProps: {
    type: Object
  },
  disableTeleport: {
    type: Boolean,
  },
  disableArrow: {
    type: Boolean,
  }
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
  popper.value?.instance?.update()
}

defineExpose({
  close,
  update
})
</script>
