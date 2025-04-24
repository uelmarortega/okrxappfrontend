<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="right-start">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <div class="w-[300px]">
          <div class="flex items-center p-2">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-white">
              {{ schedule.title }}
            </h6>
            <div class="ml-auto flex dark:text-black-400 dark:hover:text-white">
              <router-link :to="link"
                class="p-2 dark:text-black-400 dark:hover:text-white">
                <Fa :icon="['fal', 'pen']" />
              </router-link>
              <button @click="close" class="p-2 dark:text-black-400 dark:hover:text-white">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>
          <Details @loaded="handleLoaded" @hidePopover="close" :schedule="schedule" :date="date" />
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// composables
import useModule from '@/composables/utils/useModule';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import Details from './components/Details/index.vue';

const props = defineProps({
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

// computed
const link = computed(() => useModule().getModuleEditLink(props.schedule.scheduleable_id, props.schedule.scheduleable_type))

// methods
function handleLoaded() {
  popper.value?.update()
}
</script>