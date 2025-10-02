<template>
  <div>
    <button 
      type="button"
      @click="showModal"
      class="py-1.5 px-2 font-normal text-gray-700 bg-gray-100 border-2 border-gray-200 shadow-sm rounded-md text-center hover:bg-gray-200 hover:border-gray-300 transition-colors">
      <Fa :icon="['fal', 'memo-pad']" class="mr-2" />
      Ground Rules
    </button>
    
    <GroundRulesList ref="groundRulesModal" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import GroundRulesList from './List.vue'

// Modal ref
const groundRulesModal = ref<typeof GroundRulesList>()

// Methods
const showModal = () => {
  groundRulesModal.value?.show()
}
</script>