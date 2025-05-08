<template>
  <div class="border-b pt-3 border-gray-300 dark:border-b-gray-600">
    <div class="mb-3 flex">
      <div class="dark:text-white">
        Top Level OKRs
      </div>
      <div class="ml-auto flex">
        <Create class="mr-2" :huddle="huddle" :order="okrxDisplays.length + 1" />
        <button v-if="okrxDisplays.length > 0" v-tippy="isExpanded ? 'Hide' : 'Expand'" @click="isExpanded = !isExpanded" class="bg-white px-2 rounded focus:ring-4 focus:ring-blue-200">
          <Fa v-if="isExpanded" :icon="['fal', 'chevron-up']"/>
          <Fa v-else :icon="['fal', 'chevron-down']"/>
        </button>
      </div>
    </div>
    <Draggable v-if="isExpanded" ref="draggable" class="relative grow" :list="okrxDisplays" @sorted="handleSorted"
      :group="`huddle-top-level-okr-${huddle.huddle_id}`" handleButtonTop="5px" identifier-field="okrx_id">
      <template v-slot:body="{ item }">
        <TopLevelOkr class="mb-3" :okrx-display="item" />
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';

// custom types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay';
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';

// enums
import Model from '@/enum/modules/Model';
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import TopLevelOkr from './components/TopLevelOkr/index.vue'
import Create from './components/Create.vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// state
const isExpanded = ref(true)

// computed
const okrxDisplays = computed(() => okrxDisplayStore().entries.filter(i => i.okrx_displayable_id === props.huddle.huddle_id &&
  i.okrx_displayable_type === Model.Huddle &&
  i.type === OkrxDisplayType.TopLevelOkr).sort((a, b) => a.order - b.order))

// functions
function handleSorted(data: OkrxDisplay[]) {
  useOkrxDisplaySort().sort(data, props.huddle.huddle_id, Model.Huddle, OkrxDisplayType.TopLevelOkr)
}

onMounted(() => {
  okrxDisplayStore().get({
    params: {
      okrx_displayable_id: props.huddle.huddle_id,
      okrx_displayable_type: Model.Huddle,
      type: OkrxDisplayType.TopLevelOkr,
      eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
    },
    use_fetch_history: true
  })
})
</script>