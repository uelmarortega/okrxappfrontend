<template>
  <div class="p-4 bg-gray-50 dark:bg-black-900 min-h-full">
    <Header />

    <StatsBar :user_stat="store.user_stat" />

    <SessionFilters @search="handleSearch" @filter-session-type="handleSessionTypeFilter"
      @filter-date="handleDateFilter" />

    <SessionsTable 
      :session_history="store.session_history" 
      :is_loading_more="store.isLoadingMore"
      @load-more="handleLoadMore" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, type PropType } from 'vue'

// store
import { deepWorkZoneStore } from '@/stores/deepworkzone/deepworkzone'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// relative components
import Header from './components/Header.vue'
import StatsBar from './components/StatsBar.vue'
import SessionFilters from './components/SessionFilters.vue'
import type { DateRangePayload } from './components/SessionFilters.vue'
import SessionsTable from './components/SessionsTable.vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const store = deepWorkZoneStore()

const search_query = ref('')
const session_type_filter = ref('')
const date_filter = ref<DateRangePayload>(null)

const oneOnOneUserMember = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Member))
const member = computed(() => userStore().entries.find(i => i.user_id == oneOnOneUserMember.value?.user_id))

function handleSearch(search: string) {
  search_query.value = search
}

function handleSessionTypeFilter(type: string) {
  session_type_filter.value = type
}

function handleDateFilter(payload: DateRangePayload) {
  date_filter.value = payload
}

function fetchUserStat() {
  const go_team_id = member.value?.go_team_id

  if (!go_team_id) {
    return
  }

  store.fetchUserStat({
    go_team_id: go_team_id,
    reference: 'current',
    range: 'year'
  })
}

function fetchSessionHistory() {
  const go_team_id = member.value?.go_team_id

  if (!go_team_id) {
    return
  }

  store.fetchSessionHistory({
    go_team_id: go_team_id,
    keyword: search_query.value || undefined,
    type: session_type_filter.value || undefined,
    date_start: date_filter.value?.date_start,
    date_end: date_filter.value?.date_end
  })
}

function handleLoadMore(page: number) {
  const go_team_id = member.value?.go_team_id

  if (!go_team_id) {
    return
  }

  store.fetchMoreSessions({
    go_team_id: go_team_id,
    keyword: search_query.value || undefined,
    type: session_type_filter.value || undefined,
    date_start: date_filter.value?.date_start,
    date_end: date_filter.value?.date_end,
    page: page
  })
}

watch([search_query, session_type_filter, date_filter], () => {
  fetchSessionHistory()
})

onMounted(() => {
  fetchUserStat()
  fetchSessionHistory()
})
</script>
