<template>
  <div v-permission="'1:1 Meetings.view-all|1:1 Meetings.view-own'">
    <div class="px-3 mt-[1rem] flex items-center whitespace-nowrap">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">1-on-1 Meetings</h6>
      </div>
    </div>

    <router-view />
  </div>
</template>
