<template>
  <div class="p-4">
    <div class="container" v-if="session">
      <div class="mb-5">
        <div class="text-lg font-semibold">Action Items</div>
        <Timer macro="action_items"/>
      </div>

      <div v-if="!isLoading">
        <Draggable class="relative" :list="actionItems" @sorted="handleSorted" :group="'xfactors'" handleButtonTop="5px"
          identifier-field="okrx_id">
          <template v-slot:body="{ item }">
            <VActionItem :actionItem="item" />
          </template>
        </Draggable>
        <CreateActionItem ref="vCreate" :actionable-id="session.session_id" actionable-type="session"
          :order="actionItems.length + 1" />
      </div>
      <div v-else>
        <LoaderPlaceholder />
      </div>
    </div>
    <div v-else class="text-center" :class="{ 'absolute-center': !isExport }">
      <div class="text-primary mb-3">
        <Fa :icon="['fal', 'circle-o']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg">Action Items</div>
        <div class="text-sm mb-3">
          The agenda helps ensure that your meeting stays focused and on track.
        </div>
        <CreateSession label="Write Action Items" :one-on-one="oneOnOne" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref } from 'vue'

// stores
import { actionItemStore } from '@/stores/macro/action_item'

// types
import type { ActionItem } from '@/types/Macro/ActionItem'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import CreateSession from '../../components/CreateSession.vue'
import CreateActionItem from './components/Create.vue'
import VActionItem from './components/ActionItem/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Timer from '../../components/Timer.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
  isExport: {
    type: Boolean
  },
})

// state
const isLoading = ref(false)

// computed
const actionItems = computed(() =>
  actionItemStore()
    .entries.filter(
      (item) =>
        item.actionable_id === props.session?.session_id &&
        item.actionable_type === 'session'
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
  () => props.session?.session_id,
  () => {
    if (props.session) {
      actionItemStore().listen(props.session?.session_id, 'session')

      isLoading.value = true

      actionItemStore().get({
        params: {
          actionable_id: props.session?.session_id,
          actionable_type: 'session'
        },
        use_fetch_history: true
      })
        .then(() => {
          isLoading.value = false
        })
    }
  },
  { immediate: true }
)
</script>
