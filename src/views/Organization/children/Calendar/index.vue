<template>
  <div class="flex flex-col">
    <div class="px-3 mt-[0.7rem] mb-[0.7rem] flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Calendar</h6>
      </div>

      <!-- Filters -->
      <Filters @filterQuery="filterQuery" :view="view" />

      <Button @click="create" class="rounded-md py-[0.5rem]" size="xs"> + Add </Button>
    </div>

    <div class="grow flex items-stretch border-t h-full">
      <div class="bg-white border-r w-[300px]">
        <CalendarPreview />
        <div class="border-t">
          <ActivityFilters />
        </div>
      </div>

      <div class="grow relative">
        <CalendarDay v-if="view == 'day'" :view="view" />
        <CalendarWeek v-else-if="view == 'week'" :view="view" />
        <CalendarMonth v-else-if="view == 'month'" :view="view" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// relative components
import Filters from './components/Filters/index.vue'
import CalendarPreview from './components/CalendarPreview.vue'
import ActivityFilters from './components/ActivityFilters.vue'
import CalendarDay from './components/CalendarDay/index.vue'
import CalendarWeek from './components/CalendarWeek/index.vue'
import CalendarMonth from './components/CalendarMonth/index.vue'

import DateNavigation from './components/DateNavigation.vue'

const route = useRoute()
const router = useRouter()

const query = ref({})
const view = ref('week')

//computed
const currentRoute: any = computed(() => {
  return route.name
})

function filterQuery(filtered: any) {
  view.value = filtered.value
}

function create() {
  setTimeout(() => {
    // router.push({
    //   name: 'one_on_ones.create',
    //   query: route.query
    // })

    console.log('create calendar')
  }, 200)
}
</script>
