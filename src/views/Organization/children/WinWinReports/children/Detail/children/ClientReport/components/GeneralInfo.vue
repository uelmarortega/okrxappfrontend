<template>
  <div class="w-full h-full bg-white rounded flex flex-col dark:bg-black-700" :class="{ 'absolute': !isExport }">
    <div class="flex flex-col items-center p-3 space-y-3">
      <div v-if="user" class="flex items-center">
        <UserAvatar :user="user" :size="120" />
      </div>
      <div class="flex flex-col justify-center w-3/4">
        <div>
          <h1 class="text-xl font-bold text-center dark:text-white">{{ props.winWinReport.review_type }}</h1>
        </div>

        <div class="flex flex-col border-2 w-full mt-2 dark:border-gray-600">
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Team Member</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              {{ member?.profile?.full_name }}
            </div>
          </div>
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Position</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              {{ member?.profile?.role }}
            </div>
          </div>
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Client Name</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              {{ client?.name || 'GoTeam Inc.' }}
            </div>
          </div>
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Reviewer Name</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              {{ facilitator }}
            </div>
          </div>
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Start date with the client</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              {{ useDateFormatter().formatDate(winWinReport.employment_date) }}
            </div>
          </div>
          <div class="flex border dark:border-gray-600">
            <div class="p-1 text-center bg-blue-500 text-white border-r basis-1/4">
              <p class="capitalize">Period Covered</p>
            </div>
            <div class="grow p-1 text-center text-gray-800 dark:text-white">
              <span>
                {{ useDateFormatter().formatDate(winWinReport.period_start_date) }} -
                {{ useDateFormatter().formatDate(winWinReport.period_end_date) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// store
import { userStore } from '@/stores/user'
import { organizationStore } from '@/stores/organization/organization'
import { clientableStore } from '@/stores/clientable/clientable'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model'

// components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import type { User } from '@/types/User/User'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === props.winWinReport?.win_win_report_id))
const client = computed(() => organizationStore().entries.find(i => i.organization_id === (clientable.value?.organization_id || props.winWinReport?.organization_id)))
const facilitator = computed(() => props.winWinReport.facilitator?.profile?.full_name)
const member = computed(() => {
  return userStore().entries.find((i) => i.user_id === (props.winWinReport ? props.winWinReport.user_id : null));
});

const user = computed(() => userStore().entries.find((i: User) => i.user_id == props.winWinReport.user_id))
</script>