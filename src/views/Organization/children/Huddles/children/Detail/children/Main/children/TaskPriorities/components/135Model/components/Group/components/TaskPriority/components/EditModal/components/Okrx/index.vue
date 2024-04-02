<template>
  <div class="p-5">
    <div class="flex items-center ">
      <img src="@/assets/images/icons/chart-colored.svg" class="w-4 h-4 mr-2" />
      <div class="text-[14px] font-bold">OKRx Scoreboards</div>
    </div>
    <div class="p-4">
      <Button  class=" text-primary" color="blue" outline><Fa :icon="['fal', 'plus']"/> Add</Button>
    </div>
  
  </div>

</template>
<script setup lang="ts">
import { Button } from 'flowbite-vue'
</script>