<template>
  <div class="border-r page-links">
    <RouterLink
      :to="{ name: 'dashboard' }"
      class="block w-full px-4 py-2 text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out"
    >
      Dashboard
    </RouterLink>
    <RouterLink
      :to="{ name: 'huddles' }"
      class="block w-full px-4 py-2 text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out"
    >
      Huddles
    </RouterLink>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onBeforeMount } from 'vue'
import { useRoute } from 'vue-router'

onBeforeMount(() => {
  const route = useRoute()
  console.log(route.params)
})
</script>
<style lang="scss" scoped>
.page-links {
  .router-link-active {
    background: #f4f4f4;
  }
}
</style>
