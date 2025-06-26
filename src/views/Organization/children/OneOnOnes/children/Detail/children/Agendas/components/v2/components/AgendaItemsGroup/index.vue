<template>
  <div v-if="!isLoading">
    <div class="text-lg font-semibold mb-3 dark:text-white">{{ title }}</div>

    <div class="relative agenda-item flex gap-3 mb-2 dark:text-white">
      <div class="flex-1">
        Items <span class="text-gray-500">({{ owner == 'leader' ? 'Leader' : 'Team Member' }} to complete)</span>
      </div>
      <div class="flex-1">
        Action steps <span class="text-gray-500">({{ owner == 'leader' ? 'Team Member' : 'Leader' }} to complete)</span>
      </div>
    </div>
    <Draggable class="relative" :list="agendaItems" @sorted="handleSorted" :group="'agenda_items'" handleButtonTop="5px"
      identifier-field="okrx_id">
      <template v-slot:body="{ item, index }">
        <VAgendaItem :key="item.agenda_item_id" :agendaItem="item" @updated="handleUpdated(item, index)" :oneOnOne="oneOnOne" />
      </template>
    </Draggable>
  </div>
  <div v-else>
    <LoaderPlaceholder />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref } from 'vue'

// stores
import { agendaItemStore } from '@/stores/macro/agenda_item'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { AgendaItem } from '@/types/Macro/AgendaItem'
import type { Session } from '@/types/Session/Session'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import VAgendaItem from './components/AgendaItem/index.vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  owner: {
    type: String,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

// state
const isLoading = ref(false)

// computed
const agendaItems = computed(() =>
  agendaItemStore()
    .entries.filter(
      (item) =>
        item.agenda_itemable_id === props.session?.session_id &&
        item.agenda_itemable_type === `session-${props.owner}`
    )
    .sort((a, b) => a.order - b.order)
)

// methods
function handleSorted(data: AgendaItem[]) {
  agendaItemStore().sort({
    sort_data: data.map((i, index: number) => ({
      agenda_item_id: i.agenda_item_id,
      order: index + 1
    }))
  })
}
async function createEmptyAgendaItem(order: number = 0) {
  const form = new Form({
    agenda_itemable_id: props.session?.session_id,
    agenda_itemable_type: `session-${props.owner}`,
    text: JSON.stringify({ item: null, action_step: null }),
    order,
  })

  await agendaItemStore().post(form)
}
async function createEmptyAgendaItems() {
  isLoading.value = true
  await createEmptyAgendaItem(1)
  await createEmptyAgendaItem(2)
  await createEmptyAgendaItem(3)
  isLoading.value = false
}
function handleUpdated(item: AgendaItem, index: number) {
  if (agendaItems.value.length == index + 1) {
    createEmptyAgendaItem(item.order + 1)
  }
}

watch(
  () => props.session?.session_id,
  () => {
    if (props.session) {
      agendaItemStore().listen(props.session?.session_id || 0, `session-${props.owner}`)
      isLoading.value = true

      agendaItemStore().get({
        params: {
          agenda_itemable_id: props.session?.session_id,
          agenda_itemable_type: `session-${props.owner}`,
          not_paginated: true,
        },
        use_fetch_history: true
      })
        .then(() => {
          isLoading.value = false

          if (agendaItems.value.length === 0) {
            createEmptyAgendaItems()
          }
        })
    }
  },
  { immediate: true }
)
watch(() => agendaItems.value, (value, old) => {
  if (value.length === 0 && old.length > 0) {
    createEmptyAgendaItems()
  }
})
</script>
