<template>
  <div class="flex items-center">
    <div class="text-sm text-muted timestamp">{{ time }}</div>

    <div>
      <div v-if="activityType == ActivityLogType.Okrx">

        <div class="flex items-center">
          <div class="mr-2"
            v-if="activity.description !== 'okrx:cumulative_compute' && activity.description !== 'okrx:total_value'">
            <UserAvatar :user="causer" v-tippy="causer?.profile?.full_name" />
          </div>

          <CreatedScoreboard :activity="activity" v-if="activity.description == 'okrx:created'" />
          <UpdatedScoreboard :activity="activity" v-else-if="activity.description == 'okrx:updated'" />

          <UpdatedStatusScoreboard :activity="activity" v-else-if="activity.description == 'okrx:status_update'" />
          <UpdatedProgressType :activity="activity" v-else-if="activity.description == 'okrx:progress_type_update'" />

          <TotalValueScoreboard :activity="activity" v-else-if="activity.description == 'okrx:total_value'" />
          <CumulativeCompute :activity="activity" v-else-if="activity.description == 'okrx:cumulative_compute'" />

          <CreatedRecipient :activity="activity" v-else-if="activity.description == 'okrx:recipient_added'"
            :actionable-data="actionableData" />
          <DeletedRecipient :activity="activity" v-else-if="activity.description == 'okrx:recipient_removed'"
            :actionable-data="actionableData" />

          <RecipientConnected :activity="activity" v-else-if="activity.description == 'okrx:recipient_connected'"
            :actionable-data="actionableData" />
          <RecipientDisconnected :activity="activity" v-else-if="activity.description == 'okrx:recipient_disconnected'"
            :actionable-data="actionableData" />


          <CreatedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:created'" />
          <UpdatedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:updated'" />
          <DeletedEntry :activity="activity" v-else-if="activity.description == 'okrx_entry:deleted'" />

          <!-- this component cater's updated and deleted contribution too with the value changes  -->
          <CreatedContribution :activity="activity" v-else-if="activity.description == 'okrx_contribution:created'" />

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { format, parseISO } from 'date-fns';

// enums
import ActivityLogType from '@/enum/modules/activity/ActivityType';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

// relative components
import CreatedScoreboard from './components/CreatedContribution.vue'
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

type ActionableData = Okrx

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
    required: true
  },
  activity: {
    type: Object,
    required: true
  },
  activityType: {
    type: String,
    required: true
  }
})

const causer = computed(() => props.activity?.causer)

const time = computed(() => {
  var dateTime = parseISO(props.activity.created_at);
  return format(dateTime, 'h:mma');
})
</script>

<style lang="scss" scoped>
.timestamp {
  min-width: 55px;
}
</style>