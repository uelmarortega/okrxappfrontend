<template>
  <div class="p-4">
    <div class="container">
      <div v-if="!isLoading">
        <div v-if="type == ActionItemType.checklist">
          <Draggable class="relative" :list="actionItems" @sorted="handleSorted" :group="'xfactors'" handleButtonTop="5px"
            identifier-field="okrx_id">
            <template v-slot:body="{ item }">
              <VActionItem :actionItem="item" />
            </template>
          </Draggable>
          <CreateActionItem ref="vCreate" :actionable-id="actionableId" :actionable-type="actionableType"
            :order="actionItems.length + 1" />
        </div>
        <div v-else-if="type == ActionItemType.textarea">
          <Textarea :actionableId="actionableId" :actionableType="actionableType"/>
        </div>
      </div>
      <div v-else>
        <LoaderPlaceholder />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, ref, type PropType } from 'vue'

// stores
import { actionItemStore } from '@/stores/macro/action_item'

// types
import type { ActionItem } from '@/types/Macro/ActionItem'
import ActionItemType from '@/enum/modules/macro/ActionItemType'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import CreateActionItem from './components/Create.vue'
import VActionItem from './components/ActionItem/index.vue'
import Textarea from './components/Textarea.vue'

const props = defineProps({
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  type: {
    type: String as PropType<ActionItemType>,
    default: 'checklist'
  }
})

// state
const isLoading = ref(false)

// computed
const actionItems = computed(() =>
  actionItemStore()
    .entries.filter(
      (item) =>
        item.actionable_id === props.actionableId &&
        item.actionable_type === props.actionableType
    )
    .sort((a, b) => a.order - b.order)
)

// methods
function handleSorted(data: ActionItem[]) {
  actionItemStore().sort({
    sort_data: data.map((i, index: number) => ({
      action_item_id: i.action_item_id,
      order: index + 1
    }))
  })
}

watch(
  () => props.actionableId,
  () => {
    actionItemStore().listen(props.actionableId, props.actionableType)

    isLoading.value = true

    actionItemStore().get({
      params: {
        actionable_id: props.actionableId,
        actionable_type: props.actionableType
      },
      use_fetch_history: true
    })
      .then(() => {
        isLoading.value = false
      })
  },
  { immediate: true }
)
</script>
