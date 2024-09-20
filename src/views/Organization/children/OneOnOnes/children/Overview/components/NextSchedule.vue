<template>
  <!-- Still a static data - waiting for API update -->
  <div class="mx-4 mb-5">
    <div class="text-md mb-3">Next 1:1 Meeting Schedule</div>

    <div class="bg-blue-600 text-white rounded py-4 px-6">
      <div class="flex">
        <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
          <h1 class="font-weight-normal text-5xl">19</h1>
          <p class="text-[16px]">Sept 2024</p>
        </div>
        <div class="flex flex-col justify-center border-l px-4">
          <p class="text-md font-semibold">{{ oneOnOne.name }}</p>
          <p>8:00 AM</p>
        </div>

        <div class="flex flex-col justify-center ml-auto">
          <button type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center text-white 
    bg-blue border !border-white rounded-lg hover:bg-white hover:text-primary !hover:border-white-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
            Join
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})



</script>