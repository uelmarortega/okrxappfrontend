<template>
  <div>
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
        <div class="grow text-center py-2 bg-white">
          <DateNavigation :view="view" />
          <CalendarDay v-if="view == 'day'" />
        </div>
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
import Filters from './children/Filters/index.vue'
import CalendarPreview from './children/CalendarPreview.vue'
import ActivityFilters from './children/ActivityFilters.vue'
import CalendarDay from './children/CalendarDay/index.vue'

import DateNavigation from './children/DateNavigation.vue'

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
