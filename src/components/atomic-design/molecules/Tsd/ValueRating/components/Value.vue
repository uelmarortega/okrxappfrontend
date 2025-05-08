<template>
  <tr class="border-b hover:bg-gray-100 dark:border-b-gray-700 dark:hover:bg-black-800" :class="validate && !selected ? 'has-error' : ''">
    <td v-tippy="{ content: coreValue.description }" class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400"
      :id="'core-value-description-' + coreValue.core_value_id + '-' + raterId">
      {{ coreValue.title }}
    </td>
    <td v-tippy="option.value + ''" v-for="option in options" :key="option.value" class="border-r border-b py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
      <div class="flex justify-center">
        <Radio :name="'core-value-' + coreValue.core_value_id + '-' + raterId" :disabled="disabled"
          v-model="selected" :value="option.value" />
      </div>
    </td>
  </tr>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { CoreValue } from '@/types/CoreValue/CoreValue';

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  coreValue: {
    type: Object as PropType<CoreValue>,
    required: true
  },
  validate: {
    type: Boolean,
  },
  userResponses: {
    type: Array as PropType<any[]>,
    required: true
  },
  disabled: {
    type: Boolean,
  },
  raterId: {
    type: Number,
    required: true
  },
  raterType: {
    type: String,
    required: true
  },
})

const emits = defineEmits(['updated'])

// refs
const selected = ref(null)

// computed
const options = computed(() => {
  var options = []
  for (var i = 1; i <= 10; i++) {
    options.push({
      text: i,
      value: i
    })
  }

  return options
})
const currentValue = computed(() => {
  return props.userResponses.find(i => i.core_value_id == props.coreValue.core_value_id)
})

// functions
function getValue() {
  return {
    core_value_id: props.coreValue.core_value_id,
    value: selected.value,
  }
}

onMounted(() => {
  emits('updated', getValue())
  selected.value = currentValue.value?.value
})

watch(() => selected.value, () => {
  emits('updated', getValue())
})
</script>
<style lang="scss" scoped>
.has-error {
  background: #ff4e661c !important;
}
</style>