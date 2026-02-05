<template>
  <div class="p-4 bg-gray-50 dark:bg-black-900 min-h-full">
    <Header />

    <StatsBar :level="store.level" />

    <SessionFilters
      @filter-session-type="handleSessionTypeFilter"
      @filter-date="handleDateFilter"
    />

    <SessionsTable :sessions="filtered_sessions" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, type PropType } from 'vue'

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
import SessionsTable from './components/SessionsTable.vue'

// types
import type { DeepWorkZoneSessionHistoryData } from '@/types/DeepWorkZone/DeepWorkZone'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const store = deepWorkZoneStore()

const session_type_filter = ref('')
const date_filter = ref('')

const oneOnOneUserMember = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Member))
const member = computed(() => userStore().entries.find(i => i.user_id == oneOnOneUserMember.value?.user_id))

const filtered_sessions = computed<DeepWorkZoneSessionHistoryData[]>(() => {
  let result = store.sessionHistory

  if (session_type_filter.value) {
    result = result.filter(session =>
      session.type.toLowerCase() === session_type_filter.value.toLowerCase()
    )
  }

  return result
})

function handleSessionTypeFilter(type: string) {
  session_type_filter.value = type
}

function handleDateFilter(date: string) {
  date_filter.value = date
}

function fetchDeepWorkZoneData() {
  const go_team_id = member.value?.go_team_id

  if (!go_team_id) {
    return
  }

  store.fetchDeepWorkZone({
    go_team_id: go_team_id,
    reference: 'current',
    range: 'week'
  })
}

onMounted(() => {
  fetchDeepWorkZoneData()
})
</script>
