<template>
  <div>
    <div class="mb-2">
      <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Purpose</label>
    </div>
    <Select @update:model-value="handleChange" :disabled="form.busy || isAcknowledged" v-model="form.purpose" :options="options" size="sm"
      class="text-black" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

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
  session: {
    type: Object,
  },
  isAcknowledged: {
    type: Boolean,
    required: true
  }
})

const emits = defineEmits(['storeSession', 'updateSession'])
const options = computed(() => [
  { value: null, label: '-Please Select-' },
  { value: 'performance', label: 'Performance' },
  { value: 'policy', label: 'Policy' },
  { value: 'values_and_culture', label: 'Values & Culture' },
  { value: 'performance_improvement_plan', label: 'Performance Improvement Plan' }
])


function handleChange() {
  if (!props.session) {
    emits('storeSession')
  } else {
    setTimeout(() => {
      emits('updateSession')
    }, 100)
  }
}

</script>