<template>
  <div>
    <div class="mb-2">
      <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Purpose</label>
    </div>
    <Select @update:model-value="handleChange" :disabled="form.busy" v-model="form.purpose" :options="options" size="sm"
      class="text-black" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
})

const options = computed(() => [
  { value: null, label: '-Please Select-' },
  { value: 'performance', label: 'Performance' },
  { value: 'policy', label: 'Policy' },
  { value: 'values_and_culture', label: 'Values & Culture' },
  { value: 'performance_improvement_plan', label: 'Performance Improvement Plan' }
])


function handleChange() {

}


</script>