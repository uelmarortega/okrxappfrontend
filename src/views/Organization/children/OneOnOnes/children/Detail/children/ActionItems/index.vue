<template>
  <div class="p-4">
    <div class="container" v-if="currentSession">
      <div class="text-lg font-semibold mb-5">Action Items</div>

      <div v-if="!isLoading">
        <Draggable
          class="relative"
          :list="actionItems"
          @sorted="handleSorted"
          :group="'xfactors'"
          handleButtonTop="5px"
          identifier-field="okrx_id"
        >
          <template v-slot:body="{ item }">
            <VActionItem :actionItem="item" />
          </template>
        </Draggable>
        <CreateActionItem
          ref="vCreate"
          :actionable-id="currentSession.session_id"
          actionable-type="session"
          :order="actionItems.length + 1"
        />
      </div>
      <div v-else>
        <LoaderPlaceholder />
      </div>
    </div>
    <div v-else class="absolute-center text-center">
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
import { format } from 'date-fns'

// stores
import { sessionStore } from '@/stores/session/session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { actionItemStore } from '@/stores/macro/action_item'

// types
import type { ActionItem } from '@/types/Macro/ActionItem'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import CreateSession from '../../components/CreateSession.vue'
import CreateActionItem from './components/Create.vue'
import VActionItem from './components/ActionItem/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// state
const isLoading = ref(false)

// computed
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)
const actionItems = computed(() =>
  actionItemStore()
    .entries.filter(
      (item) =>
        item.actionable_id === currentSession.value?.session_id &&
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
  () => currentSession.value?.session_id,
  () => {
    if (currentSession.value) {
      actionItemStore().listen(currentSession.value?.session_id, 'session')

      isLoading.value = true

      actionItemStore().get({
        params: {
          actionable_id: currentSession.value?.session_id,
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
