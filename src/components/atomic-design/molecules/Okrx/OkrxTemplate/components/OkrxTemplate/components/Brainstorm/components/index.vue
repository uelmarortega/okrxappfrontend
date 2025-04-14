<template>
    <div class="relative px-2">
      <Draggable class="relative min-h-[20px]" :list="okrxs" identifier-field="okrx_id">
        <template v-slot:body="{ item }">
          <div class="bg-white border dark:border-gray-600">
            <Okrxs :okrx="item" />
            <div class="flex p-2">
              <div class="ml-auto">
                <Button :disabled="busy" color="default" outline size="xs" >
                  <Spinner color="purple" v-if="busy" />
                  <span  v-if="selected" class="text-xs">Selected</span>
                  <span v-else class="text-xs">Select</span>
                </Button>
              </div>
            </div>
          </div>
        </template>
      </Draggable>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { ref, type PropType } from 'vue'
  import { Button, Spinner } from 'flowbite-vue'
  
  // common components
  import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
  //types   
    import type { Okrx } from '@/types/Okrx/Okrx'
  
  // relative components
  import Okrxs from './Okrx/index.vue'
  
defineProps({
    okrxs: {
      type: Object as PropType<Okrx[]>,
      required: true
    },
  })

  const busy = ref(false)
  const selected = ref(false)
  
  </script>
  