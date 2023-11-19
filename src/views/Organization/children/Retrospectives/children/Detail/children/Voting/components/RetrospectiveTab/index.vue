<template>
  <div class="flex flex-col">
    <div class="grow flex flex-col rounded bg-gray-200">
      <div class="p-4 flex items-center">
        <div v-if="retrospectiveTab.img" class="ml-3">
          <img class="w-[50px]" :src="retrospectiveTab.img" />
        </div>
        <div class="flex-1">
          <div class="text-lg">
            {{ retrospectiveTab.name }}
          </div>
          <div v-tippy="retrospectiveTab.description" class="text-gray-500 text-sm line-clamp-1">
            {{ retrospectiveTab.description }}
          </div>
        </div>
        <div>
          {{ retrospectiveEntries.length }}
        </div>
      </div>

      <div class="grow relative">
        <CustomScrollbar
          ref="customScrollbar"
          autoBorderTop
          autoBorderBottom
          class="!absolute h-full w-full px-4 pb-4 border-gray-300"
        >
          <RetrospectiveEntry
            :retrospective-entry="retrospective_entry"
            v-for="retrospective_entry in retrospectiveEntries"
            :key="retrospective_entry.retrospective_entry_id"
          />
        </CustomScrollbar>
      </div>
    </div>

    <Create
      @created="handleCreated"
      class="mt-4"
      :retrospectiveTab="retrospectiveTab"
      :retrospectiveEntries="retrospectiveEntries"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// Types
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'

// stores
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'

// relative components
import RetrospectiveEntry from './components/RetrospectiveEntry/index.vue'
import Create from './components/Create.vue'

const props = defineProps({
  retrospectiveTab: {
    type: Object as PropType<RetrospectiveTab>,
    required: true
  }
})

const customScrollbar = ref<InstanceType<typeof CustomScrollbar>>()

// computed
const retrospectiveEntries = computed(() =>
  retrospectiveEntryStore().entries.filter(
    (i) => i.retrospective_tab_id === props.retrospectiveTab.retrospective_tab_id
  )
)

// methods
function handleCreated() {
  customScrollbar.value?.scrollToBottomMost()
}
</script>
