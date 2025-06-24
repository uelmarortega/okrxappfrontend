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
          {{ retrospectiveEntries.length }}
        </div>
      </div>

      <div class="grow relative">
        <CustomScrollbar
          ref="customScrollbar"
          autoBorderTop
          autoBorderBottom
          class="!absolute h-full w-full px-4 pb-4 border-gray-300 dark:border-gray-600"
        >
          <Draggable
            class="relative h-full"
            :list="retrospectiveEntries"
            @sorted="handleSorted"
            :group="'retrospective_entries'"
            handleButtonTop="5px"
            identifier-field="retrospective_entry_id"
          >
            <template v-slot:body="{ item }">
              <RetrospectiveEntry :retrospective-entry="item" :retrospective="retrospective" />
            </template>
          </Draggable>
        </CustomScrollbar>
      </div>
    </div>

    <Create
      @created="handleCreated"
      class="mt-4"
      :retrospectiveTab="retrospectiveTab"
      :retrospectiveEntries="retrospectiveEntries"
      :retrospective="retrospective"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// Types
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import RetrospectiveEntry from './components/RetrospectiveEntry/index.vue'
import Create from './components/Create.vue'
import { authStore } from '@/stores/auth'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  retrospectiveTab: {
    type: Object as PropType<RetrospectiveTab>,
    required: true
  }
})

const customScrollbar = ref<InstanceType<typeof CustomScrollbar>>()

// computed
const retrospectiveEntries = computed(() =>
  retrospectiveEntryStore()
    .entries.filter((i) => {
      var is_match = i.retrospective_tab_id === props.retrospectiveTab.retrospective_tab_id

      if (is_match && props.retrospective.is_entries_hidden) {
        is_match = i.user_id === authStore().user?.user_id
      } else if (is_match && sessionStore().meta?.current_user_id) {
        is_match = i.user_id === sessionStore().meta?.current_user_id
      }

      return is_match
    })
    .sort((a, b) => a.order - b.order)
)

// methods
function handleSorted(data: Array<any>) {
  retrospectiveEntryStore().sort({
    sort_data: data.map((i: any, index: number) => ({
      retrospective_entry_id: i.retrospective_entry_id,
      retrospective_tab_id: props.retrospectiveTab.retrospective_tab_id,
      order: index + 1
    }))
  })
}
function handleCreated() {
  customScrollbar.value?.scrollToBottomMost()
}
</script>
