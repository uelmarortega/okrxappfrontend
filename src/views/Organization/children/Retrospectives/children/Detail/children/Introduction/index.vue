<template>
  <PerfectScrollbar class="absolute w-full h-full flex flex-col justify-center">
    <div class="bg-white rounded shadow border w-[530px] mx-auto p-5">
      <div class="mb-5 text-center text-5xl text-primary">
        <Fa :icon="['fad', 'comments-question']" />
      </div>
      <div class="mb-3 text-center text-lg text-gray-700">
        What is one of your greatest achievements?
      </div>

      <div class="text-center mb-3">
        <Button size="md" outlined> Generate Question </Button>
      </div>

      <div>
        <div class="mb-1 text-gray-500">
          Your Answer
        </div>
        <div>
          <textarea class="w-full h-[100px] border rounded p-2"></textarea>
        </div>
        <div class="text-sm text-gray-500">
          You can keep it short/brief. The facilitator will initiate the discussion.
        </div>

        <div class="text-right mt-4">
          <Button> Submit </Button>
        </div>
      </div>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from "vue3-perfect-scrollbar";

// common components
import Button from "@/components/atomic-design/atoms/Button.vue";
</script>