<template>
  <Popper ref="popper" trigger="click-to-toggle" placement="right-start"
    :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
    <template #trigger>
      <button class="border flex w-full dark:border-gray-600">
        <div class="mr-2 p-1 border-r dark:border-r-gray-600">
          <div class="rounded-full h-[20px] w-[20px] border dark:border-gray-600" :style="{ background: form.color }"></div>
        </div>
        <div class="flex-1 p-2 text-left">
          {{ form.color }}
        </div>
      </button>
    </template>
    <template #default="{ close }">
      <div @click.stop="() => { }" class="bg-white rounded">
        <ColorPicker v-model="color" class=" !shadow-none" />
        <div class="flex p-3 border-t dark:border-t-gray-600">
          <Button @click="submit(); close()" class="ml-auto" size="sm">
            Save
          </Button>
        </div>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, type PropType } from 'vue';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import ColorPicker from '@/components/atomic-design/atoms/ColorPicker.vue';
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
})

const emits = defineEmits(['submit'])

// refs
const color = ref('#fff');

// functions
function submit() {
  emits('submit', color.value)
}

watch(() => props.form.color, () => {
  color.value = props.form.color
})

</script>