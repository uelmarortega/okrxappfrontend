<template>
  <div>
    <Create v-if="isCreating" :form-data="formData" @selectExisting="isCreating = false" @created="$evt => $emit('selected', $evt)" @cancel="$emit('cancel')" />
    <SearchSelect v-else @selected="$evt => $emit('selected', $evt)" @cancel="isCreating = true" />
  </div>
</template>
<script setup lang="ts">
// relative components
import { ref } from 'vue';
import Create from './components/Create.vue'
import SearchSelect from './components/SearchSelect/index.vue'

defineProps({
  query: {
    type: Object,
    default: () => ({})
  },
  formData: {
    type: Object,
    default: () => ({})
  },
})

// state
const isCreating = ref(true)
</script>