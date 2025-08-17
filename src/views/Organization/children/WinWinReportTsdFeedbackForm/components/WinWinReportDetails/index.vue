<template>
  <div class="bg-white rounded border shadow-sm flex dark:border-gray-600 dark:bg-black-700" v-if="user">
    <div class="border-r p-4 dark:border-r-gray-600">
      <UserAvatar :user="user" :size="120" />
      <div class="mt-3 flex justify-center">
        <BirdProfileIcon class="opacity-40 hover:opacity-100" height="h-4" :user="user" />
        <LoveLanguageIcon height="h-4" v-if="user.love_language" :user="user" />
      </div>
    </div>
    <div class="grow">
      <div class="grow p-3 border-b flex dark:border-b-gray-600">
        <div class="text-lg font-semibold dark:text-white">
          {{ user.profile?.full_name }}
        </div>
      </div>
      <div class="flex border-b dark:border-b-gray-600">
        <div class="flex-1 p-3 border-r dark:border-r-gray-600">
          <div class="text-gray-500 mb-1 dark:text-black-400">Position:</div>
          <div class="font-semibold dark:text-black-400">
            {{ user.profile?.role }}
          </div>
        </div>
        <div class="flex-1 p-3 border-r dark:border-r-gray-600">
          <div class="text-gray-500 mb-1 dark:text-black-400">Client:</div>
          <div class="font-semibold dark:text-black-400">{{client?.name || 'GoTeam Inc.'}}</div>
        </div>
        <div class="flex-1 p-3">
          <div class="text-gray-500 mb-1 dark:text-black-400">Employment Start Date:</div>
          <div class="font-semibold dark:text-black-400">
            {{ useDateFormatter().formatDate(winWinReport.employment_date) }}
          </div>
        </div>
      </div>
      <div class="flex">
        <div class="flex-1 p-3 border-r dark:border-r-gray-600">
          <div class="text-gray-500 mb-1 dark:text-black-400">Employment Category:</div>
          <div class="font-semibold dark:text-black-400">
            {{ user.employment_profile?.employment_category || '--' }}
          </div>
        </div>
        <div class="flex-1 p-3 border-r dark:border-r-gray-600">
          <div class="text-gray-500 mb-1 dark:text-black-400">Reviewer / Facilitator:</div>
          <Facilitator :winWinReport="winWinReport" />
        </div>
        <div class="flex-1 p-3">
          <div class="text-gray-500 mb-1 dark:text-black-400">Period Covered (for this report):</div>
          <div class="font-semibold dark:text-black-400">
            {{ useDateFormatter().formatDate(winWinReport.period_start_date) }} -
            {{ useDateFormatter().formatDate(winWinReport.period_end_date) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import BirdProfileIcon from '@/components/atomic-design/molecules/User/BirdProfileIcon.vue'
import LoveLanguageIcon from '@/components/atomic-design/molecules/User/LoveLanguageIcon.vue'

// relative components
import Facilitator from './components/Facilitator.vue'
import { clientableStore } from '@/stores/clientable/clientable'
import { organizationStore } from '@/stores/organization/organization'
import Model from '@/enum/modules/Model'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.winWinReport.user_id)
)
const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === props.winWinReport.win_win_report_id))
const client = computed(() => organizationStore().entries.find(i => i.organization_id === (clientable.value?.organization_id || props.winWinReport.organization_id)))
</script>
