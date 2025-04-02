
<template>
  <div class="p-4">
    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Title
      </div>
      <FormInput :form="form" field="title" />
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Caption
      </div>
      <FormTextarea :form="form" field="caption" />
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Duration
      </div>
      <div class="bg-primary inline-block px-2 py-1 text-white rounded dark:bg-black-800">
        {{ useFile().getHumanReadableDuration(file.duration) }}
      </div>
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Size
      </div>
      <div class="bg-gray-300 inline-block px-2 py-1 rounded text-gray-600 dark:text-white dark:bg-black-800">
        {{ useFile().getHumanReadableFileSize(file.size) }}
      </div>
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Format
      </div>
      <div class="bg-gray-300 inline-block px-2 py-1 rounded text-gray-600 dark:text-white dark:bg-black-800">
        mp4
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

// types
import type { Reel } from '@/types/Reel/Reel';
import useFile from '@/composables/utils/File/useFile';

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
  form: {
    type: Form,
    required: true
  },
})

// computed
const file = computed(() => props.reel.files[0])
</script>
