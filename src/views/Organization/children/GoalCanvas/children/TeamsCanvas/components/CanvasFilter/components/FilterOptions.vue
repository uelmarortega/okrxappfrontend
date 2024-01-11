<template>
    <Dropdown align="right" width="[180px]">
        <template #trigger>
          <button
              type="button"
              class="py-1 px-3"
            >  <Fa :icon="['fas', 'ellipsis-v']" class="text-gray-500"/></button>
        </template>

        <template #content>
          <div class="p-2 flex items-center hover:bg-gray-300 text-[14px] ontop">
            <div>
                <Fa :icon="['fas', 'check']" class="mr-2"/>
                Select All
            </div>
           
          </div>
          <div class="p-2 hover:bg-gray-300 text-[14px]">
            <Fa :icon="['fal', 'times']" class="mr-2"/>
            Deselect All
          </div>
        </template>
      </Dropdown>
</template>
<script setup lang="ts">

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

</script>
<style scoped>
.ontop{
  z-index: 6;
}

</style>