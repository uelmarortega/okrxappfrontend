<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <!-- search -->
    <div class="filter mr-3">
      <FilterSearch :query="query" :filterHeader="'Huddle Name'" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Leadership Coaches'" :filterDefault="'All Leadership Coaches'"
        :filterCode="'coaches'" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Clients'" :filterDefault="'All Clients'" :filterCode="'clients'" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Departments'" :filterDefault="'All Departments'" :filterCode="'departments'" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Frequencies'" :filterDefault="'All Frequencies'" :filterCode="'frequencies'"
        staticWidth staticData />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Status'" :filterDefault="'All Statuses'" :filterCode="'statuses'" staticWidth
        staticData />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies

// relative components
import FilterSearch from './components/FilterSearch.vue'
import FilterHolder from './components/FilterHolder.vue'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

</script>