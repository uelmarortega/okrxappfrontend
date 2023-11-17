<template>
  <div class="h-full flex gap-4 px-4 pb-4">
    <RetrospectiveTab
      class="flex-1 h-full min-w-[400px]"
      :retrospective="retrospective"
      :retrospective-tab="retrospective_tab"
      v-for="retrospective_tab in retrospectiveTabs"
      :key="retrospective_tab.retrospective_tab_id"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { retrospectiveTabStore } from '@/stores/retrospective/retrospective_tab'

// relative components
import RetrospectiveTab from './components/RetrospectiveTab/index.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const retrospectiveFormat = computed(() =>
  retrospectiveFormatStore().entries.find(
    (i) => i.retrospective_id === props.retrospective.retrospective_id
  )
)
const retrospectiveTabs = computed(() =>
  retrospectiveTabStore().entries.filter(
    (i) => i.retrospective_format_id === retrospectiveFormat.value?.retrospective_format_id
  )
)
</script>
