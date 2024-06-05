<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="right-start">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <div class="w-full">
          <div class="flex items-center p-2" @hidePopover="close">
            <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

defineProps({
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  dateOptions: {
    type: Array,
    required: true
  }
})

const emits = defineEmits(['selectedView'])
// state
const popper = ref<InstanceType<typeof Popper>>()
const view = ref('all-time')

watch(() => view.value, (val) => {
  emits('selectedView', val)
}, { deep: true, immediate: true })
</script>