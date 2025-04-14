<template>
  <div class="mt-1">
    <Button class="!text-base !px-2 !py-1 !rounded mt-1" outlined variant="primary" @click="showAddScoreboard">
      <Fa :icon="['fa', 'plus']" class="fa-xs cursor-pointer" /> <span class=" text-[12px]">Add Scoreboard</span>
    </Button>
    <div v-if="selectedMultipleScoreboards.length == 0"
      class="border text-gray-600 p-2 text-base text-center rounded mt-4 dark:text-black-400 dark:border-gray-600">No scoreboard selected</div>

    <div class="py-4 mx-3" v-else>
      <div>
        <span class="text-sm dark:text-white"> Selected Scoreboards </span>
      </div>
      <Draggable ref="draggable" class="relative grow" :list="selectedMultipleScoreboards" @sorted="handleSorted"
        :group="`huddle-top-goals-okrs`" handleButtonTop="5px" identifier-field="okrx_id">
        <template v-slot:body="{ item }">
          <ScoreboardList :okrx-display="item" class="mt-3" />
        </template>
      </Draggable>
    </div>

    <ScoreboardSelectionModal :form="form" ref="scoreboardSelection" @submit-okrx-ids="submit" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// stores
import { authStore } from '@/stores/auth';
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'

// relative components
import ScoreboardSelectionModal from './components/ScoreboardSelectionModal.vue';
import ScoreboardList from './components/ScoreboardList/index.vue';

const emits = defineEmits(['addedMultipleOkrxs'])

const scoreboardSelection: any = ref(null)
const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)

const selectedMultipleScoreboards = computed(() => {
  return okrxDisplayStore().entries.filter(i =>
    i.owner_id === authStore().user_id &&
    i.okrx_displayable_type === 'organization' &&
    i.okrx_displayable_id === currentOrganizationId.value &&
    i.type === OkrxDisplayType.MultipleScoreboardReference).sort((a, b) => a.order - b.order)
})


const form = ref(
  new Form({
    okrx_ids: [],
    okrx_displayable_id: null,
    okrx_displayable_type: null,
    type: OkrxDisplayType.MultipleScoreboardReference,
    eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
  })
)

function showAddScoreboard() {
  scoreboardSelection.value.show()
}

function submit() {
  form.value.okrx_displayable_id = authStore().currentOrganization?.organization_id
  form.value.okrx_displayable_type = 'organization'
  form.value.owner_id = authStore().user?.user_id

  okrxDisplayStore().postMultipleDisplay(form.value)
    .then(() => {
      scoreboardSelection.value.hide()
      emits('addedMultipleOkrxs')
      nextTick(() => {
        form.value.reset()
      })
    })
}

function handleSorted(data: OkrxDisplay[]) {
  useOkrxDisplaySort().sort(data, currentOrganizationId.value, 'organization', OkrxDisplayType.MultipleScoreboardReference)
}

</script>