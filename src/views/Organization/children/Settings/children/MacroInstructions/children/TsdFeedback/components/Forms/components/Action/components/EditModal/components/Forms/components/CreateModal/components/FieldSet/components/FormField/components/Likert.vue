<template>
  <div>
    <label class="block mb-2 dark:text-black-400" for="">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <div class="p-2 bg-gray-100 rounded border flex dark:bg-black-600 dark:border-gray-600">
      <div class="flex-1" v-for="(option, index) in options" :key="index">
        <div class="flex">
          <Radio class="mx-auto" disabled name="radio" :value="option.value"
            @change="$emit('update:modelValue', option.value)">
          </Radio>
        </div>
        <div class="text-center dark:text-black-400">
          {{ option.text }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  field: {
    type: Object,
    required: true
  }
})

const options = computed(() => props.field.meta_data.options.map((i: any) => {
  return {
    value: i.value,
    text: i.label
  }
}).sort((a: any, b: any) => a.value - b.value))
</script>
<style lang="scss">
.custom-radio-group {
  display: flex;
  flex-wrap: wrap !important;

  .custom-control {
    padding-left: 5px;
    padding-top: 20px;
    display: block;
    text-align: center;
    flex: 1 1 auto !important;
    max-width: 150px;
    font-size: 0.78rem !important;
  }

  .custom-control-label {
    &::before {
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
    }

    &::after {
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
</style>
