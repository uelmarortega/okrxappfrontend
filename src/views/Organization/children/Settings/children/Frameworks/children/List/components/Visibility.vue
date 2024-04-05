<template>
  <div>
    {{ storedFramework?.visibility }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';
import { frameworkStore } from '@/stores/framework/framework';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  },
})

// computed
const storedFramework = computed(() => frameworkStore().entries.find(i => i.framework_id == props.framework.framework_id))
</script>