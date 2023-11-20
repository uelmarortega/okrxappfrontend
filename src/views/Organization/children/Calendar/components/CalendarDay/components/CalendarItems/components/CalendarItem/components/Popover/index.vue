<template>
  <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="right-start">
    <template #trigger>
      <slot />
    </template>
    <template #default="{ close }">
      <div class="w-[300px]">
        <div class="flex items-center p-2">
          <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap">
            {{ schedule.title }}
          </h6>
          <div class="ml-auto flex">
            <button @click="$emit('edit')" class="hover:text-primary p-2">
              <Fa :icon="['fal', 'pen']" />
            </button>
            <button @click="close" class="p-2">
              <Fa :icon="['fal', 'close']" />
            </button>
          </div>
        </div>
        <Details @loaded="handleLoaded" @hidePopover="close" :schedule="schedule" :date="date"/>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import Details from './components/Details/index.vue';

defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  date: {
    type: Date,
    required: true
  },
})

// state
const popper = ref<InstanceType<typeof Popper>>()

// methods
function handleLoaded() {
  popper.value?.update()
}
</script>