<template>
  <div class="flex items-center">
    <div class="mr-2">
      <UserAvatar :user="causer" v-tippy="causer?.profile?.full_name" />
    </div>

    <CreatedScoreboard :activity="activity" v-if="activity.description == 'okrx:created'" />
    <UpdatedScoreboard :activity="activity" v-else-if="activity.description == 'okrx:updated'"
      :moduleType="moduleType" />
    <DuplicateSource :activity="activity" v-else-if="activity.description == 'okrx:duplicate_okrx'"
      :moduleType="moduleType" />
    <DuplicateNew :activity="activity" v-else-if="activity.description == 'okrx:new_duplicated_okrx'"
      :moduleType="moduleType" />

    <UpdatedStatusScoreboard :activity="activity" v-else-if="activity.description == 'okrx:status_update'" />
    <UpdatedProgressType :activity="activity" v-else-if="activity.description == 'okrx:progress_type_update'" />

    <TotalValueScoreboard :activity="activity" v-else-if="activity.description == 'okrx:total_value'" />
    <CumulativeCompute :activity="activity" v-else-if="activity.description == 'okrx:cumulative_compute'" />

    <CreatedRecipient :activity="activity" v-else-if="activity.description == 'okrx:recipient_added'"
      :actionableData="currentOkrx" />
    <DeletedRecipient :activity="activity" v-else-if="activity.description == 'okrx:recipient_removed'"
      :actionableData="currentOkrx" />

    <RecipientConnected :activity="activity" v-else-if="activity.description == 'okrx:recipient_connected'"
      :actionableData="currentOkrx" />
    <RecipientDisconnected :activity="activity" v-else-if="activity.description == 'okrx:recipient_disconnected'"
      :actionableData="currentOkrx" />

    <CreatedWaypoint :activity="activity" v-else-if="activity.description == 'okrx_waypoint:created'" />
    <UpdatedWaypoint :activity="activity" v-else-if="activity.description == 'okrx_waypoint:updated'" />
    <DeletedWaypoint :activity="activity" v-else-if="activity.description == 'okrx_waypoint:deleted'" />

    <CreatedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:created'" />
    <UpdatedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:updated'" />
    <DeletedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:deleted'" />

    <!-- this component cater's updated and deleted contribution too with the value changes  -->
    <CreatedContribution :activity="activity" v-else-if="activity.description == 'okrx_contribution:created'" />

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Activity } from '@/types/Activity/Activity'
import type { Okrx } from '@/types/Okrx/Okrx'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

// relative components
import CreatedScoreboard from './components/CreatedScoreboard.vue'
import UpdatedScoreboard from './components/UpdatedScoreboard.vue'
import CreatedEntry from './components/CreatedEntry.vue'
import UpdatedEntry from './components/UpdatedEntry.vue'
import TotalValueScoreboard from './components/TotalValueScoreboard.vue'
import DeletedEntry from './components/DeletedEntry.vue'
import CreatedContribution from './components/CreatedContribution.vue'
import UpdatedProgressType from './components/UpdatedProgressType.vue'
import UpdatedStatusScoreboard from './components/UpdatedStatusScoreboard.vue'
import CreatedRecipient from './components/CreatedRecipient.vue'
import DeletedRecipient from './components/DeletedRecipient.vue'
import RecipientConnected from './components/RecipientConnected.vue'
import RecipientDisconnected from './components/RecipientDisconnected.vue'
import CumulativeCompute from './components/CumulativeCompute.vue'
import CreatedWaypoint from './components/CreatedWaypoint.vue'
import UpdatedWaypoint from './components/UpdatedWaypoint.vue'
import DeletedWaypoint from './components/DeletedWaypoint.vue'
import DuplicateSource from './components/DuplicateSource.vue';
import DuplicateNew from './components/DuplicateNew.vue';

const props = defineProps({
  activity: {
    type: Object as PropType<Activity>,
    required: true
  },
  subjectId: {
    type: Number,
    required: true,
  },
  isLatestOnlyDisplay: Boolean,
  moduleType: {
    type: String,
    default: 'okrx'
  }
})

const causer = computed(() => props.activity?.causer)

const currentOkrx = computed(() => {
  return okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === props.subjectId)
})

</script>

<style lang="scss" scoped>
.timestamp {
  min-width: 55px;
}
</style>