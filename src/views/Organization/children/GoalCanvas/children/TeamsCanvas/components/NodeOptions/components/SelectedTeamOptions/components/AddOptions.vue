<template>
    <Dropdown dontCloseOnContentClick align="bottom" width="[180px]">
      <template #trigger>
        <Button class="py-1 px-3 text-green-500  text-[12px] font-bold flex when-hover border border-green-500 p-1 rounded-md hover:bg-green-500">
          + Add   <Fa :icon="['fal', 'chevron-down']" class="text-[10px] mt-[3px] ml-1"/>
        </Button>
      </template>
  
      <template #content="{ }">
        <div class="w-[180px]">
          <div class="py-1 border-b " >
              <div class="hover:bg-slate-100 p-3">
                  <span class=" ml-3">Child Team</span>
              </div>
          </div>
          <div class="py-1 border-b " >
              <div class="hover:bg-slate-100 p-3">
                  <span class=" ml-3">  Team Member   </span>
              </div>
              <div class="hover:bg-slate-100 p-3">
                    <span class=" ml-3">  Observer   </span>
              </div>
          </div>
          <div class="py-1 " >
              <div class="hover:bg-slate-100 p-3">
                   <span class=" ml-3"> Add OKRX  </span>
              </div>
          </div>
        </div>
      </template>
    </Dropdown>
</template>
<script setup lang="ts">
  //common components
  import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
  
</script>
<style scoped>
.when-hover:hover{
      color:black
}
</style>