<template>
  <div class="p-4">
    <div class="container" v-if="session">
      <div class="text-lg font-semibold mb-5">Meeting Agenda</div>

      <div v-if="!isLoading">
        <Draggable
          class="relative"
          :list="agendaItems"
          @sorted="handleSorted"
          :group="'agenda_items'"
          handleButtonTop="5px"
          identifier-field="okrx_id"
        >
          <template v-slot:body="{ item }">
            <VAgendaItem :agendaItem="item" />
          </template>
        </Draggable>
        <CreateAgendaItem
          ref="vCreate"
          :agendable-id="session.session_id"
          agendable-type="session"
          :order="agendaItems.length + 1"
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
        <div class="text-lg">Meeting Agendas</div>
        <div class="text-sm mb-3">
          The agenda helps ensure that your meeting stays focused and on track.
        </div>
        <CreateSession label="Write meeting agenda" :one-on-one="oneOnOne" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, onMounted, ref } from 'vue'

// stores
import { agendaItemStore } from '@/stores/macro/agenda_item'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { AgendaItem } from '@/types/Macro/AgendaItem'
import type { Session } from '@/types/Session/Session'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import CreateSession from '../../components/CreateSession.vue'
import CreateAgendaItem from './components/Create.vue'
import VAgendaItem from './components/AgendaItem/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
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
        item.agenda_itemable_type === 'session'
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

onMounted(() => {})

watch(
  () => props.session?.session_id,
  () => {
    if (props.session) {
      agendaItemStore().listen(props.session?.session_id || 0, 'session')
      isLoading.value = true

      agendaItemStore().get({
        params: {
          agenda_itemable_id: props.session?.session_id,
          agenda_itemable_type: 'session'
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
