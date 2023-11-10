<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2">
      <Draggable
        hideHandle
        :list="retrospectiveUsers"
        @sorted="handleSorted"
        :group="'participants'"
        handleButtonTop="5px"
        identifier-field="retrospective_id"
      >
        <template v-slot:body="{ item }">
          <Participant class="mb-3 handle cursor-grab" :retrospective-user="item" />
        </template>
      </Draggable>
      <Create :retrospective="retrospective" :retrospective-users="retrospectiveUsers" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import Participant from './components/Participant.vue'
import Create from './components/Create.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const retrospectiveUsers = computed<RetrospectiveUser[]>(() =>
  retrospectiveUserStore()
    .entries.filter(
      (i: RetrospectiveUser) => i.retrospective_id == props.retrospective.retrospective_id
    )
    .sort((a, b) => a.order - b.order)
)

// function
function handleSorted(data: RetrospectiveUser[]) {
  console.log(data)
  retrospectiveUserStore().sort({
    sort_data: data.map((i, index) => ({
      retrospective_user_id: i.retrospective_user_id,
      order: index + 1
    }))
  })
}
</script>
