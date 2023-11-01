<template>
  <div class="absolute w-full h-full bg-white rounded border flex flex-col">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">
        OKRx and Scoreboards
      </div>
    </div>
    <div class="relative grow">
      <PerfectScrollbar class="!absolute w-full h-full p-3">
        Scoreboards Here
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";
</script>