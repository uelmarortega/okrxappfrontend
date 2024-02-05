<template>
  <div class="flex h-full flex-col">
    <div class="bg-white">
      <div class="panel-nav border-b flex px-2">
        <div class="flex">
          <RouterLink :to="{ name: 'huddle.index' }" class="nav-item block px-3">
            Huddles
          </RouterLink>
        </div>
        <div>
          <RouterLink :to="{ name: 'reporting' }" class="nav-item block px-3">
            1:1 Meetings
          </RouterLink>
        </div>
        <div>
          <RouterLink :to="{ name: 'reporting' }" class="nav-item block px-3">
            WIN:WIN Agreements
          </RouterLink>
        </div>
      </div>
    </div>

    <div class="grow relative">
      <CustomScrollbar class="!absolute h-full w-full pb-4 px-4 border-gray-300">
        <router-view />
      </CustomScrollbar>
    </div>
  </div>
</template>


<script setup lang="ts">

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'

</script>

<style lang="scss" scoped>
.panel-nav {
  .nav-item {
    color: inherit;
    padding-top: 16.5px;
    padding-bottom: 18px;

    &.router-link-active {
      border-b: 3px solid #1560f6;
      color: #1560f6;
    }
  }
}
</style>
