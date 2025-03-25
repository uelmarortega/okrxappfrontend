<template>
  <div class="flex">
    <AddNode isRecipient ref="add-node" :okrx="okrx"/>
    <div class="pl-[120px]">
      <div class="main-line">
          <div class="receiver"></div>
          <div class="contributor"></div>
      </div>
      <Node :okrx="okrx" />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//related components
import Node from '../Node/index.vue'
import AddNode from '../AddNode/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },

})

</script>
<style scoped>
        .main-line {
            position: relative;
           
        }
        .main-line::before {
                content: "";
                position: absolute;
                left: -120px;
                height: 2px;
                background: #b7b7b7;
                width: 120px;
                top: 40px;
            }

            .receiver {
                position: absolute;
                height: 25px;
                width: 5px;
                left: -120px;
                top: 40px;
                transform: translateY(-50%);
                background: #b7b7b7;
            }

            .contributor {
                position: absolute;
                top: 40px;
                width: 0;
                height: 0;
                border-top: 10px solid transparent;
                border-bottom: 10px solid transparent;
                border-right: 10px solid #4D11F6;
                left: -10px;
                transform: translateY(-50%);
                z-index: 1;
            }
</style>
