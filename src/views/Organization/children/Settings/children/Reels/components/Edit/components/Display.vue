
<template>
  <div class="p-4">
    <div class="mb-3 flex">
      <div class="mb-2">
        <div class="dark:!text-white">Captions</div>
        <div class="text-sm text-gray-500 dark:!text-black-400"> Select whether to display or hide captions in the video. </div>
      </div>
      <div class="ml-auto">
        <Toggle v-model="form.enable_caption" />
      </div>
    </div>

    <div class="mb-3">
      <div class="mb-2">
        <div class="dark:text-white">Orientation</div>
        <div class="text-sm text-gray-500 dark:!text-black-400">
          Video reels are recommended to be in <u>portrait orientation</u>, otherwise, select how the video fits in the
          reels frame. Refer to the preview for reference.
        </div>
      </div>
      <div class="flex gap-4">
        <Radio v-model="form.object_fit" label="Zoom to fit" :value="ReelObjectFit.Cover" class="!w-auto" />
        <Radio v-model="form.object_fit" label="Contain in size" :value="ReelObjectFit.Contain" class="!w-auto" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';
import { Toggle, Radio } from 'flowbite-vue'

// types
import type { Reel } from '@/types/Reel/Reel';

// enums
import ReelObjectFit from '@/enum/modules/Reel/ReelObjectFit';

defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
  form: {
    type: Form,
    required: true
  },
})
</script>
