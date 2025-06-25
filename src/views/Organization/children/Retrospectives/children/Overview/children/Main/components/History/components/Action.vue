<template>
  <div>
    <router-link :to="sessionRedirect" target="_blank"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { useRoute } from 'vue-router';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})

const route = useRoute()

const sessionRedirect = computed(() => {
  return { name: 'retrospective', params: { retrospective_id: props.retrospective.retrospective_id }, ...(route.query.trashed ? { query: { trashed: `${route.query.trashed}` } } : {}) }
})

</script>