<template>
  <div v-permission="'WIN:WIN Reports.view-all|WIN:WIN Reports.view-own'">
    <div
      class="px-3 mt-[1rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'win_wins.list'"
    >
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">WIN:WIN Agreements</h6>
      </div>
    </div>

    <router-view />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

//computed
const currentRoute: any = computed(() => {
  return route.name
})
</script>
