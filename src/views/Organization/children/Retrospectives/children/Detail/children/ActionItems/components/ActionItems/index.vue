<template>
  <div class="flex flex-col relative">
    <div class="grow flex flex-col rounded bg-gray-200 dark:bg-black-700">
      <div class="p-4">
        <div class="text-lg dark:text-white">Action Items</div>
        <div class="text-gray-500 dark:text-black-400">
          To-do things that addresses your team member's comments/cards.
        </div>
      </div>

      <div class="grow relative">
        <CustomScrollbar
          ref="customScrollbar"
          autoBorderTop
          autoBorderBottom
          class="!absolute h-full w-full px-4 border-gray-300 dark:border-gray-600"
        >
          <Draggable
            class="relative h-full"
            :list="retrospectiveActionItems"
            @sorted="handleSorted"
            group="action_items"
            handleButtonTop="5px"
            identifier-field="retrospective_action_item_id"
          >
            <template v-slot:body="{ item }">
              <RetrospectiveActionItem :retrospective-action-item="item" />
            </template>
          </Draggable>
        </CustomScrollbar>
      </div>
      <div class="px-4 pb-4">
        <Create
          @created="handleCreated"
          class="mt-4"
          :retrospective="retrospective"
          :retrospectiveActionItems="retrospectiveActionItems"
        />
      </div>
    </div>
    <!-- overlay if busy -->
    <div v-if="isBusy" class="w-full h-full absolute top-0 cursor-wait"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// Types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import RetrospectiveActionItem from './components/RetrospectiveActionItem/index.vue'
import Create from './components/Create.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const customScrollbar = ref<InstanceType<typeof CustomScrollbar>>()
const isBusy = ref(false)

// computed
const retrospectiveActionItems = computed(() =>
  retrospectiveActionItemStore()
    .entries.filter((i) => i.retrospective_id === props.retrospective.retrospective_id)
    .sort((a, b) => a.order - b.order)
)

// methods
function handleCreated() {
  customScrollbar.value?.scrollToBottomMost()
}
function handleSorted(data: Array<any>) {
  isBusy.value = true
  retrospectiveActionItemStore()
    .sort({
      sort_data: data.map((i: any, index: number) => {
        var item: any = {
          retrospective_action_item_id: i.retrospective_action_item_id,
          order: index + 1
        }

        if (i.retrospective_action_item_id == null) {
          item = {
            ...item,
            ...i,
            retrospective_action_item_id: new Date().getTime(),
            retrospective_id: props.retrospective.retrospective_id,
            create_new: true,
            order: index + 1
          }
        }

        return item
      })
    })
    .finally(() => {
      isBusy.value = false
    })
}
</script>
