<template>
  <Draggable class="relative" :list="coreValues" @sorted="handleSorted" :group="'core_values'" handleButtonTop="40px"
    identifier-field="core_value_id">
    <template v-slot:body="{ item }">
      <div class="group relative min-h-[100px] rounded border border-gray-300 px-3 py-2 dark:bg-black-600 dark:border-gray-600 dark:text-white">
        <div
          class="absolute top-4 right-4 opacity-0 transform translate-x-[20px] transition duration-200 ease-in-out group-hover:opacity-100 group-hover:translate-x-0">
          <div class="flex gap-x-1">
            <button type="button" @click="$emit('selectCoreValue', item)"
              class="border border-gray-300 bg-white rounded-full flex items-center justify-center p-1.5 dark:text-white dark:bg-black-600 dark:border-gray-600">
              <Fa :icon="['fal', 'pen']" />
            </button>
            <button type="button" @click="$emit('deleteCoreValue', item)"
              class="border border-gray-300 bg-white rounded-full flex items-center justify-center p-1.5 dark:text-white dark:bg-black-600 dark:border-gray-600">
              <Fa :icon="['fal', 'trash-alt']" />
            </button>
          </div>
        </div>
        <h6>{{ item.title }}</h6>
        <div class="px-3 py-3" v-html="item.description"></div>
      </div>
    </template>
  </Draggable>
</template>

<script setup lang="ts">
//components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

//utils
import type { PropType } from 'vue'

//types
import type { CoreValue } from '@/types/CoreValue/CoreValue'

defineProps({
  coreValues: {
    type: Array as PropType<Array<CoreValue>>,
    required: true,
  }
})

const emit = defineEmits(['selectCoreValue', 'deleteCoreValue', 'sorted'])

function handleSorted(coreValues: Array<CoreValue>) {
  let re_sorted = coreValues.map((i: any, index: number) => ({
    core_value_id: i.core_value_id,
    sort: index + 1,
  }))

  emit('sorted', re_sorted)
}
</script>