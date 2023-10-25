<template>
  <div v-permission="'WIN:WIN Reports.view-all|WIN:WIN Reports.view-own'">
    <div
      class="px-3 mt-[0.6rem] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'win_win_reports.list'"
    >
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">WIN:WIN Agreements</h6>
      </div>

      <!-- Filters -->
      <Filters @filterQuery="filterQuery" />

      <div v-permission="'WIN:WIN Reports.create'" class="ml-3">
        <Button @click="create" class="rounded-md py-[0.5rem]" size="xs"> + Add </Button>
      </div>
    </div>
    <router-view :filterQuery="query" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// relative components
import Filters from './children/Filters/index.vue'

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

function create() {
  setTimeout(() => {
    router.push({
      name: 'win_win_reports.create',
      query: route.query
    })
  }, 200)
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
