<template>
  <div class="flex flex-col">
    <div class="grow flex flex-col rounded bg-gray-200 dark:bg-black-700">
      <div class="p-4 flex items-center">
        <div v-if="retrospectiveTab.img" class="ml-3">
          <img class="w-[50px]" :src="retrospectiveTab.img" />
        </div>
        <div class="flex-1">
          <div class="text-lg dark:text-white">
            {{ retrospectiveTab.name }}
          </div>
          <div v-tippy="retrospectiveTab.description" class="text-gray-500 text-sm line-clamp-1 dark:text-black-400">
            {{ retrospectiveTab.description }}
          </div>
        </div>
        <div class="dark:text-black-400">
          {{ filterRetrospectiveEntries.length }}
        </div>
      </div>
      <div class="grow relative">
        <CustomScrollbar
          ref="customScrollbar"
          autoBorderTop
          autoBorderBottom
          class="!absolute h-full w-full px-4 pb-4 border-gray-300 dark:border-gray-600"
        >
          <VRetrospectiveEntry
            :retrospective="retrospective"
            :retrospective-entry="retrospective_entry"
            :isVoteAllocationReached="isVoteAllocationReached"
            v-for="retrospective_entry in filterRetrospectiveEntries"
            :key="retrospective_entry.retrospective_entry_id"
          />
        </CustomScrollbar>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// Types
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'

// relative components
import VRetrospectiveEntry from './components/RetrospectiveEntry/index.vue'

const props = defineProps({
  retrospectiveTab: {
    type: Object as PropType<RetrospectiveTab>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  retrospectiveEntries: {
    type: Array as PropType<RetrospectiveEntry[]>,
    required: true
  },
  isVoteAllocationReached: {
    type: Boolean,
  },
})

const customScrollbar = ref<InstanceType<typeof CustomScrollbar>>()

// computed
const filterRetrospectiveEntries = computed(() =>
  props.retrospectiveEntries.filter(
    (i) => i.retrospective_tab_id === props.retrospectiveTab.retrospective_tab_id
  )
)
</script>
