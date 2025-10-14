<template>
  <div class="flex flex-col">
    <div class="grow flex items-stretch h-full">
      <div class="bg-white border-r w-[300px] dark:bg-black-900 dark:border-r-gray-600">
        <CalendarPreview :view="view" />
        <div class="border-t dark:border-t-gray-600">
          <ActivityFilters :filter="filter" />
        </div>
      </div>

      <div class="grow relative flex flex-col">
        <div class="flex bg-white border-b items-center px-3 dark:border-b-gray-600 dark:bg-black-900">
          <h6 class="text-gray-700 font-semibold mb-0 mr-2 dark:text-white">Calendar</h6>
          <div class="grow text-center py-2">
            <DateNavigation :view="view" />
          </div>
          <!-- Filters -->
          <Filters @filterQuery="filterQuery" :view="view" />

          <Button @click="createSchedule" class="rounded-md py-[0.5rem]" size="xs"> + Add </Button>
        </div>
        <CalendarDay v-if="view == 'day'" :view="view" :filter="filter" />
        <CalendarWeek v-else-if="view == 'week'" :view="view" :filter="filter" />
        <CalendarMonth v-else-if="view == 'month'" :view="view" :filter="filter" />
      </div>
    </div>

    <Create ref="create" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { onBeforeMount, onMounted, ref } from 'vue'
import { Button } from 'flowbite-vue'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'
import { macrosStore } from '@/stores/macro/macros'

// relative components
import Filters from './components/Filters/index.vue'
import CalendarPreview from './components/CalendarPreview.vue'
import ActivityFilters from './components/ActivityFilters.vue'
import CalendarDay from './components/CalendarDay/index.vue'
import CalendarWeek from './components/CalendarWeek/index.vue'
import CalendarMonth from './components/CalendarMonth/index.vue'
import Create from '@/views/Organization/children/Calendar/components/Create/index.vue'
import DateNavigation from './components/DateNavigation.vue'

const view = ref('week')
const create: any = ref(null)
const filter = ref({
  showHuddles: true,
  showOneOnOnes: true,
  showRetrospectives: true,
  showWinWinReports: true,
  showReportOuts: true
})

function filterQuery(filtered: any) {
  view.value = filtered.value
}

function createSchedule() {
  create.value.show()
}

function organizationMacros() {
  macrosStore().get({
    params: {
      macroable_id: '',
      macroable_type: '',
      not_paginated: true,
    },
    use_fetch_history: true,
  })
}

onBeforeMount(() => {
  scheduleStore().listen()
  scheduleStore().entries = []
  scheduleStore().fetch_histories = []
})

onMounted(() => {
  organizationMacros()
})
</script>
