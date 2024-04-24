<template>
  <div class="w-full h-full bg-white rounded border flex flex-col" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">OKRx and Scoreboards</div>
    </div>
    <div class="relative flex-1 flex">
      <div class="flex-1 border-r flex flex-col">
        <div class="border-b p-3 font-semibold">
          {{ user?.profile?.first_name }}'s Scoreboards
        </div>
        <div class="grow relative">
          <PerfectScrollbar class="w-full h-full p-4" :class="{ '!absolute': !isExport }">
            <Brainstorm ref="brainstorm" :query="okrxQuery" :okrxable-id="winWinReport.user_id" okrxable-type="user"
              isIncludeRetired />
          </PerfectScrollbar>
        </div>
      </div>
      <div class="flex-1 border-r flex flex-col">
        <div class="border-b p-3 font-semibold">
          Team Scoreboards
        </div>
        <div class="grow relative">
          <InfiniteScroll :query="huddleQuery" :store="huddleStore()" identifierField="huddle_id" class="w-full h-full"
            :class="{ '!absolute': !isExport }">
            <template v-slot:body="item">
              <!-- item -->
              <Huddle class="mb-4" :huddle="item" :win-win-report="winWinReport" />
            </template>
          </InfiniteScroll>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { format, parseISO } from 'date-fns';
import { computed, type PropType } from 'vue';

// stores
import { userStore } from '@/stores/user';
import { huddleStore } from '@/stores/huddle/huddle';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'

// relative components
import Huddle from './components/Huddle.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.winWinReport.user_id))
const okrxQuery = computed(() => ({ include_retired: true, date_range: { from: format(parseISO(props.winWinReport.period_start_date), 'yyyy-MM-dd'), to: format(parseISO(props.winWinReport.period_end_date), 'yyyy-MM-dd') } }))
const huddleQuery = computed(() => ({ member_user_id: props.winWinReport.user_id, eager_loads: ['limitedHuddleUsers.user.profile'], per_page: 2 }))
</script>
