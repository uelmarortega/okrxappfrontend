<template>
   <div class="relative">
      <div class="flex">
          <div class="mr-3 expand-btn-container">
              <button class="border py-[-2px] px-1 rounded text-sm dark:border-gray-600 dark:text-white">
                  -
              </button>
          </div>
          <div class="flex ml-2">
              <Checkbox
                  v-model="checked"
                  :value="true"
                  :label="''"
                  />
              <span class="ml-3 text-[14px] dark:text-black-400">{{ position.title }}</span>
          </div>
      </div>    
  </div>
</template>
<script setup lang="ts">
//npm
import { Checkbox } from 'flowbite-vue'
import { ref, type PropType, watch} from 'vue';
//type
import type { Position } from '@/types/Position/Position';
//store
import { okrxTemplateStore } from '@/stores/okrx/okrx_template';

const props = defineProps({
  position: {
    type: Object as PropType<Position>,
    required: true
  }

})

const checked = ref(false)

watch(() => checked.value, (newValue) => {
  if(newValue){
      okrxTemplateStore().positionIds.push(props.position.position_id)
  }else{
      okrxTemplateStore().positionIds = okrxTemplateStore().jobFamilyIds.filter((id) => id !== props.position.position_id)
  }
})



</script>
<style lang="scss" scoped>
.expand-btn-container {
    position: relative;
    .btn {
        position: relative;
        line-height: 0px;
        width: 18px;
        height: 18px;
        background: white;
    }

    &::before {
        content: "";
        position: absolute;
        border-bottom: 1px dashed #cdcdcd;
        width: 20px;
        left: 15px;
        top: 11px;
    }
}
</style>