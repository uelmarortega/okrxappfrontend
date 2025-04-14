<template>
    <div class="h-full flex relative">
      <div class="h-full okrx-template-panel " :class="[{ 'dismiss': !treeView }, { 'selected': treeView }]" >
        <div class="tree-filter" :class="{ 'expanded': treeView }">
              <div class="tree-filter-container">
                  <TreeView @close-tree-view="treeView = false" :tree-view="treeView"/>
              </div>
          </div>
      </div>
      <div class="w-full h-full overflow-y-hidden bg-white dark:bg-black-700">
        <div class="border-b flex p-3 dark:border-b-gray-600 items-center">
          <Templates class="white mr-2" :width="15" />
          <span class="dark:text-white">OKRX Templates</span>
        </div>
        <div class="p-3 border-b flex items-center dark:border-b-gray-600">
            <Fa :icon="['fal', 'filter']" class="text-[11px] px-3 py-[0.6rem]  bg-white border rounded mr-2 dark:bg-black-600 dark:border-gray-600 dark:text-white" @click="treeView = !treeView" />
            <div class="relative flex w-full">
            <Input v-model="search"
                class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7 dark:border-gray-600"
                placeholder="Search OKRx Template" :debounce="500" style="width: 100%" />
            <div class="absolute inset-y-0 right-2 flex items-center">
                <Fa :icon="['fal', 'search']" class="text-gray-600" />
            </div>
            </div>
        </div>
        <div class="text-[11px] mt-3 px-3 text-slate-400 dark:text-black-400">
                Expand items and select OKRX to the left.
        </div>
        <div class="modal-content pt-3">
          <OkrxTemplate :search="search" :okrxableId="okrxableId" :okrxableType="okrxableType" />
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
  import TreeView from './components/TreeView/index.vue'
  import OkrxTemplate from './components/OkrxTemplate/index.vue'
  import Templates from '@/components/atomic-design/atoms/icons/macro/Templates.vue'

  defineProps({
    okrxableId: {
    type: [String, Number],
    required: true
    },
    okrxableType: {
      type: String,
      required: true
    },
  })
  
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
      height:calc(77vh - 30px);
  }
.selected {
  animation: slide-in 0.3s forwards;
  -webkit-animation: slide-in 0.3s forwards;
}

.dismiss {
  animation: slide-out 0.3s forwards;
  -webkit-animation: slide-out 0.3s forwards;
}

@keyframes slide-in {
  0% {
    -webkit-transform: translateX(100%);
  }

  100% {
    -webkit-transform: translateX(0%);
  }
}

@-webkit-keyframes slide-in {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(0%);
  }
}

@keyframes slide-out {
  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(100%);
  }
}

@-webkit-keyframes slide-out {
  0% {
    -webkit-transform: translateX(0%);
  }

  100% {
    -webkit-transform: translateX(100%);
  }
}
  </style>