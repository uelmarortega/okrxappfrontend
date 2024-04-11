<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" id="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="bottom-start"
      disableArrow>
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <!-- @vue-ignore -->
        <div class="w-[300px]" v-if="oneOnOneStore().isExportPdfExpanded">
          <div class="flex items-center p-2">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap">
              1:1 Meetings
            </h6>
            <div class="ml-auto flex">
              <button @click="close" class="p-2">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>
          <SessionDate :one-on-one="oneOnOne" :isLoaded="isLoaded" />
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'
// @ts-ignore
import SessionDate from './Popover/components/SessionDate.vue'

const props = defineProps({
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  date: {
    type: String,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  isLoaded: Boolean,
})


// state
const popper = ref<InstanceType<typeof Popper>>()

// methods
function handleLoaded() {
  popper.value?.update()
}



</script>