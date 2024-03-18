<template>
  <div class="h-full flex relative z-0">
    <div v-if="treeView" class="h-full okrx-template-panel ">
      <div class="tree-filter" :class="{ 'expanded': treeView }">
            <div class="tree-filter-container">
                <TreeView/>
            </div>
        </div>
    </div>
    <div class="w-full h-full">
      <div class="border-b flex p-3">
      <img class="mr-2" src="@/assets/images/goal_canvas/dark.svg"/>
      <span>OKRX Templates</span>
      </div>
      <div class="p-3 border-b flex items-center">
          <Fa :icon="['fal', 'filter']" class="text-[11px] px-3 py-2  bg-white border rounded mr-2" @click="treeView = !treeView" />
          <div class="relative flex w-full">
          <Input v-model="search"
              class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
              placeholder="Search OKRx Template" :debounce="500" style="width: 100%" />
          <div class="absolute inset-y-0 right-2 flex items-center">
              <Fa :icon="['fal', 'search']" class="text-gray-600" />
          </div>
          </div>
      </div>
      <div class="text-[11px] mt-3 px-3 text-slate-400">
              Expand items and drag OKRX to the left.
      </div>
      <div class="modal-content">
        <OkrxTemplate :search="search"/>
      </div>
    </div>
    
  </div>


</template>
<script setup lang="ts">
// npm dependencies
import { ref} from 'vue';

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
//relative components
import TreeView from './components/Treeview/index.vue'
import OkrxTemplate from './components/OkrxTemplate/index.vue'

const search = ref('')



const treeView = ref(false)

</script>
<style lang="scss" scoped>
.okrx-template-panel {
    .tree-filter {
        position: absolute;
        height: 100%;
        right: 100%;
        width: 0px;
        z-index: 1;
        overflow: hidden;
        transition: 200ms ease all;

        .tree-filter-container {
            position: absolute;
            height: 100%;
            width: 350px;
            left: 0px;
        }

        &.expanded {
            width: 350px;
        }
    }
}
.modal-content{
    height:calc(65.5vh - 30px);
}
</style>