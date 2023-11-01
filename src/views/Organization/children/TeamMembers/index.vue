<template>
  <div v-permission="'Team Members.view-all'">
    <div
      class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'members.list'"
    >
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Team Members</h6>
      </div>

      <!-- Filters -->
      <Filters @filterQuery="filterQuery" />

      <div><AddTeamMember @reloadData="filterQuery"/></div>
    </div>

    <router-view :filterQuery="query" />

  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, watch } from 'vue'

import { useRoute, useRouter } from 'vue-router'

// relative components
import Filters from './children/Filters/index.vue'
import AddTeamMember from './components/AddTeamMember/index'


const route = useRoute()
const router = useRouter()

const query = ref({})



//computed
const currentRoute: any = computed(() => {
  return route.name
})

function filterQuery(filtered: any) {
  query.value = filtered.value
}


watch(
  query,
  () => {
    // set filter variables from $route.query
    router.replace({ query: { ...query.value } })
  },
  { immediate: false }
)
</script>
